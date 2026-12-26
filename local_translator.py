import hashlib
import os
import sqlite3
import threading

import torch
from transformers import AutoModelForSeq2SeqLM, AutoTokenizer

MODEL_NAME = "facebook/nllb-200-distilled-600M"  # ~2.4 GB, downloaded once
NLLB = {
    "en": "eng_Latn",
    "hi": "hin_Deva",
    "kn": "kan_Knda",
    "ta": "tam_Taml",
    "te": "tel_Telu",
}

_device = "cuda" if torch.cuda.is_available() else "cpu"
_tok = None
_model = None
_load_lock = threading.Lock()
_run_lock = threading.Lock()

# ---- persistent cache: each sentence is translated only once ----
_DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "translations_cache.db")
_db = sqlite3.connect(_DB_PATH, check_same_thread=False)
_db.execute("CREATE TABLE IF NOT EXISTS t (k TEXT PRIMARY KEY, v TEXT)")
_db_lock = threading.Lock()


def _code(lang):
    return (lang or "en").split("-")[0].strip().lower()


def _load():
    global _tok, _model
    if _model is None:
        with _load_lock:
            if _model is None:
                _tok = AutoTokenizer.from_pretrained(MODEL_NAME)
                m = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME)
                _model = m.to(_device).eval()


def warm_up():
    """Load the model in the background so the first search isn't slow."""
    threading.Thread(target=_load, daemon=True).start()


def _key(text, src, tgt):
    return hashlib.sha256(f"{src}>{tgt}:{text}".encode("utf-8")).hexdigest()


def _run(texts, src, tgt):
    _load()
    out = []
    for i in range(0, len(texts), 16):
        chunk = texts[i:i + 16]
        with _run_lock:
            _tok.src_lang = NLLB[src]
            enc = _tok(chunk, return_tensors="pt", padding=True,
                       truncation=True, max_length=256).to(_device)
            with torch.no_grad():
                gen = _model.generate(
                    **enc,
                    forced_bos_token_id=_tok.convert_tokens_to_ids(NLLB[tgt]),
                    max_new_tokens=256,
                    num_beams=2,
                )
            out.extend(_tok.batch_decode(gen, skip_special_tokens=True))
    return out


def _translate_many(texts, src, tgt):
    if src == tgt or src not in NLLB or tgt not in NLLB:
        return list(texts)

    results = {}
    missing = []
    for t in dict.fromkeys(x for x in texts if x and x.strip()):  # unique, in order
        with _db_lock:
            row = _db.execute("SELECT v FROM t WHERE k=?", (_key(t, src, tgt),)).fetchone()
        if row and "MYMEMORY" not in row[0].upper():
            results[t] = row[0]
        else:
            missing.append(t)

    if missing:
        translated = _run(missing, src, tgt)
        with _db_lock:
            for t, v in zip(missing, translated):
                results[t] = v
                _db.execute("INSERT OR REPLACE INTO t VALUES (?,?)", (_key(t, src, tgt), v))
            _db.commit()

    return [results.get(t, t) for t in texts]


def translate_texts(texts, lang_full):
    """English -> chosen language (used by the /api/translate route)."""
    return _translate_many(texts, "en", _code(lang_full))


def translate_query(query, lang_full):
    """Chosen language -> English, so find_best_match() can search the dataset."""
    src = _code(lang_full)
    if not query or src == "en" or src not in NLLB:
        return query
    if all(ord(c) < 128 for c in query):  # already English (e.g. typed "indigestion")
        return query
    return _translate_many([query], src, "en")[0]