"""
Online translation fallback (free Google Translate through `deep-translator`).

Used when the heavy offline NLLB model is not installed:
  * English result text  -> Kannada / Tamil / Telugu   (translate_many)
  * native-script search -> English                    (translate_one)
Every sentence is cached in SQLite, so each phrase is fetched from the internet only
once; after that it works offline. If the network or package is missing, the functions
return None and the app simply keeps English text (the UI shows a notice).
"""
import sqlite3
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

_DB = str(Path(__file__).with_name("translations_online.db"))
_lock = threading.Lock()
CODES = {"kn": "kn", "ta": "ta", "te": "te", "hi": "hi", "en": "en"}


def _conn():
    c = sqlite3.connect(_DB, timeout=10)
    c.execute("CREATE TABLE IF NOT EXISTS tr (src TEXT, dst TEXT, text TEXT, out TEXT, PRIMARY KEY (src, dst, text))")
    return c


def _cached(src, dst, text):
    with _lock, _conn() as c:
        row = c.execute("SELECT out FROM tr WHERE src=? AND dst=? AND text=?", (src, dst, text)).fetchone()
    return row[0] if row else None


def _store(src, dst, text, out):
    with _lock, _conn() as c:
        c.execute("INSERT OR REPLACE INTO tr VALUES (?,?,?,?)", (src, dst, text, out))


def available():
    try:
        import deep_translator  # noqa: F401
        return True
    except ImportError:
        return False


def translate_one(text, src, dst):
    """Returns the translation, or None when it could not be produced."""
    text = (text or "").strip()
    if not text or src == dst:
        return text
    src, dst = CODES.get(src, src), CODES.get(dst, dst)
    hit = _cached(src, dst, text)
    if hit:
        return hit
    try:
        from deep_translator import GoogleTranslator
    except ImportError:
        return None
    out = None
    for attempt in range(2):                       # one quick retry for transient network / rate-limit errors
        try:
            out = GoogleTranslator(source=src, target=dst).translate(text[:4500])
            break
        except Exception as exc:                   # offline, rate-limited, package missing
            print("[AyurMitra] online translate failed (try %d): %s" % (attempt + 1, exc))
            time.sleep(0.4)
    if out is None:
        return None
    if out:
        _store(src, dst, text, out)
    return out or None


def translate_many(texts, src, dst):
    """Returns (translations, ok). Untranslatable items stay as the original text."""
    if not available():
        return list(texts), False
    uniq = list({t for t in texts if t and t.strip()})
    with ThreadPoolExecutor(max_workers=6) as ex:
        res = dict(zip(uniq, ex.map(lambda t: translate_one(t, src, dst), uniq)))
    ok = any(v for v in res.values())
    return [res.get(t) or t for t in texts], ok
