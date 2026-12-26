"""
AyurMitra backend  --  Flask JSON API + static host for the React frontend.

  * /api/...        JSON endpoints used by the React app (search, auth, dashboards, admin)
  * /tts            edge-tts neural voices (English, Kannada, Tamil, Telugu; male/female)
  * everything else the built React app in frontend/dist (single-page app)

Run:   python app.py      -> http://localhost:5000  (serves the API *and* the built frontend)
Dev:   optional, only if you edit React code:  cd frontend && npm run dev
"""
import asyncio
import os
import re
from collections import Counter, defaultdict
from datetime import datetime, timedelta
from functools import wraps

from flask import Flask, Response, jsonify, request, send_from_directory, session

import db
from dataset import DATASET
from glossary import glossary_to_english
import online_translate
from taxonomy import CATEGORIES, category_of, split_doshas

# The NLLB translation model needs torch + transformers (~2.4 GB). It is optional:
# without it the app still works (offline glossary for search, English result text).
try:
    from local_translator import translate_query as _nllb_query, translate_texts as _nllb_texts, warm_up
    TRANSLATOR = True
except Exception as exc:                                    # ImportError, CUDA problems, ...
    print("[AyurMitra] Neural translator unavailable (%s). Using offline glossary only." % exc)
    TRANSLATOR = False
    warm_up = lambda: None

BASE = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(BASE, "frontend", "dist")
IMAGES = os.path.join(BASE, "images")          # user-uploadable logo / background pictures

app = Flask(__name__, static_folder=None)
app.secret_key = os.environ.get("AYURMITRA_SECRET", "change-this-to-a-random-secret-key")
app.config.update(SESSION_COOKIE_SAMESITE="Lax", SESSION_COOKIE_HTTPONLY=True)

# Admin credentials: set AYURMITRA_ADMIN_EMAIL / AYURMITRA_ADMIN_PASSWORD in production.
ADMIN_EMAIL = os.environ.get("AYURMITRA_ADMIN_EMAIL", "admin@ayurai.com")
ADMIN_PASSWORD = os.environ.get("AYURMITRA_ADMIN_PASSWORD", "admin123")

db.init_db()
if os.environ.get("AYURMITRA_WARMUP", "1") == "1":
    warm_up()                                                # load NLLB in the background

BY_ID = {d["id"]: d for d in DATASET}
BY_NAME = {d["condition"]: d for d in DATASET}


# ------------------------------------------------------------------ helpers
# YouTube videos, attached to ONE dataset condition each (by id) - never to any other condition.
#   54 Tension Headache | 1 Indigestion (Ajirna) | 12 Fatty Liver | 2 Acidity/GERD (Amlapitta)
VIDEOS = {
    54: "xt8TBaDBul4",      # headache
    1:  "uP9Sk0lKg6E",      # indigestion
    12: "3IO-NdM7xFU",      # fatty liver
    2:  "3aoVmZRcSao",      # acidity
    16: "xt8TBaDBul4",      # common cold (Pratishyaya)  - shown as a clickable thumbnail
}
THUMBNAIL_VIDEOS = {16}   # conditions whose video is shown as a thumbnail card instead of a plain button


def video_for(entry):
    vid = VIDEOS.get(entry["id"])
    if not vid:
        return None
    return {"id": vid, "url": "https://www.youtube.com/shorts/" + vid, "thumb": entry["id"] in THUMBNAIL_VIDEOS}


def decorate(entry):
    """Dataset entry + the derived fields the frontend needs."""
    return {**entry, "category": category_of(entry), "category_name": CATEGORIES[category_of(entry)],
            "dosha_list": split_doshas(entry["dosha"]), "video": video_for(entry)}


STOP = {"i", "have", "has", "my", "me", "the", "a", "an", "and", "or", "of", "in", "on", "with", "for", "is", "am",
        "are", "feel", "feeling", "getting", "since", "from", "very", "much", "some", "to", "at", "it", "pain"}
# everyday words people actually type  ->  words that appear in the dataset
SYNONYMS = {
    "sugar": "diabetes", "bp": "hypertension", "blood pressure": "hypertension", "piles": "hemorrhoids arsha",
    "gas": "flatulence bloating", "loose motion": "diarrhea", "loose motions": "diarrhea", "weight": "obesity",
    "pcos": "polycystic ovary", "pcod": "polycystic ovary", "period": "menstrual", "periods": "menstrual",
    "cold": "common cold", "stress": "chronic stress", "sleep": "insomnia anidra", "trouble sleeping": "insomnia anidra", "weight gain": "obesity sthaulya", "sleeplessness": "insomnia",
    "kidney stone": "kidney stones", "tired": "fatigue", "tiredness": "fatigue", "hair loss": "hair fall",
    "pimples": "acne", "gastric": "gastritis acidity", "heartburn": "acidity burning", "stomach ache": "stomach pain",
    "stomach pain": "indigestion gastritis", "tummy": "stomach", "vomit": "vomiting", "throat pain": "sore throat",
    "knee pain": "osteoarthritis knee joint", "joint pain": "arthritis joint", "neck pain": "cervical spondylosis neck",
    "shoulder pain": "frozen shoulder", "back pain": "back pain sciatica", "cholestrol": "cholesterol",
    "thyroid": "hypothyroidism thyroid", "uti": "urinary tract infection", "allergy": "allergic rhinitis allergy",
    "dizzy": "vertigo dizziness", "sneezing": "allergic rhinitis", "itching": "eczema itching",
}


PINNED_QUERIES = {"headache": 54, "headaches": 54, "head ache": 54, "head pain": 54, "tension headache": 54}


def words_of(text):
    return "".join(c if c.isalnum() or c == " " else " " for c in text.lower()).split()


def find_matches(query, top=4):
    """
    Symptom -> condition search over the 100-condition dataset.

    Layer 1 (original scoring, kept): phrase overlap with each entry's keyword list
        exact keyword +100 | query inside keyword +len(query) | keyword inside query +len(keyword)
        condition name inside query +20
    Layer 2 (new): word-level hits, so plain phrases like "back pain" or "headache"
        still find the right entry even though the dataset keywords are sparse
        word in condition name +6 | word in a keyword +3 | word in symptom list +2
        full phrase inside the condition name +30
    Everyday synonyms ("sugar", "bp", "piles") are expanded first.
    Returns [(score, entry, matched_terms)] best first; ties go to the shorter name.
    """
    if not query:
        return []
    q = query.lower().strip()
    expanded = q
    for k, v in SYNONYMS.items():
        if k in q:
            expanded += " " + v
    words = [w for w in "".join(c if c.isalnum() or c == " " else " " for c in expanded).split()
             if w not in STOP and len(w) > 2]
    scored = []
    for entry in DATASET:
        score, matched = 0, []
        cond = entry["condition"].lower()
        kw_text = " ".join(entry["keywords"])
        sym_text = " ".join(entry["symptoms"]).lower()
        for kw in entry["keywords"]:
            if kw == expanded:
                score += 100; matched.append(kw)
            elif expanded in kw:
                score += len(expanded); matched.append(kw)
            elif kw in expanded:
                score += len(kw); matched.append(kw)
        if cond in expanded:
            score += 20
        elif len(q) > 3 and q in cond:
            score += 30
        for w in set(words):
            hit = 0
            if w in cond:
                hit += 6
            if w in kw_text:
                hit += 3
            if w in sym_text:
                hit += 2
            if hit:
                score += hit
                matched.append(w)
        if score > 0:
            scored.append((score, entry, matched))
    scored.sort(key=lambda s: (-s[0], len(s[1]["condition"])))
    # a plain "headache" means the generic headache entry (Tension Headache), not the sinus one that
    # merely owns the keyword "headache". Only the exact generic phrases are pinned.
    pinned = PINNED_QUERIES.get(" ".join(words_of(q)))
    if pinned and pinned in BY_ID:
        entry = BY_ID[pinned]
        scored = [x for x in scored if x[1]["id"] != pinned]
        scored.insert(0, (1000, entry, [" ".join(words_of(q))]))
    return scored[:top]


def to_english(query, lang):
    """Native-script query -> English: offline glossary first, NLLB for the rest."""
    code = (lang or "en").split("-")[0].lower()
    if code == "en" or all(ord(c) < 128 for c in query):
        return query
    g = glossary_to_english(query)
    if g:
        return g
    if TRANSLATOR:
        try:
            return _nllb_query(query, lang)
        except Exception as exc:
            print("[AyurMitra] translate_query failed:", exc)
    out = online_translate.translate_one(query, code, "en")     # internet fallback (cached)
    return out or query


def login_required(fn):
    @wraps(fn)
    def wrapper(*a, **k):
        if "user" not in session:
            return jsonify({"error": "Please log in first."}), 401
        return fn(*a, **k)
    return wrapper


def admin_required(fn):
    @wraps(fn)
    def wrapper(*a, **k):
        if not session.get("is_admin"):
            return jsonify({"error": "Admin login required."}), 401
        return fn(*a, **k)
    return wrapper


def entry_for_row(row):
    return BY_ID.get(row.get("condition_id")) or BY_NAME.get(row["condition"])


def tally(rows):
    """Aggregate raw search rows into the chart-ready groupings."""
    top, cats, doshas, days = Counter(), Counter(), Counter(), Counter()
    for r in rows:
        e = entry_for_row(r)
        top[r["condition"]] += 1
        days[r.get("day") or ""] += 1
        if e:
            cats[CATEGORIES[category_of(e)]] += 1
            for d in split_doshas(e["dosha"]):
                doshas[d] += 1
    return top, cats, doshas, days


def last_n_days(day_counts, n=14):
    out = []
    today = datetime.now().date()
    for i in range(n - 1, -1, -1):
        d = (today - timedelta(days=i))
        out.append({"day": d.strftime("%d %b"), "count": day_counts.get(d.strftime("%Y-%m-%d"), 0)})
    return out


def as_list(counter, key="name", limit=None):
    items = counter.most_common(limit)
    return [{key: k, "value": v} for k, v in items]


# --------------------------------------------------------------------- meta
@app.get("/api/health")
def health():
    return jsonify({"ok": True, "translator": TRANSLATOR, "conditions": len(DATASET)})


@app.get("/api/categories")
def categories():
    return jsonify({"categories": [{"slug": k, "name": v} for k, v in CATEGORIES.items()]})


@app.get("/api/conditions")
def conditions():
    """Light list used for suggestions and the 'Browse conditions' grid."""
    return jsonify({"conditions": [
        {"id": d["id"], "condition": d["condition"], "dosha": d["dosha"],
         "category": category_of(d), "category_name": CATEGORIES[category_of(d)],
         "medicine": ", ".join(d["medicines"]), "keywords": d["keywords"]}
        for d in DATASET]})


@app.get("/api/conditions/<int:cid>")
def condition_detail(cid):
    e = BY_ID.get(cid)
    if not e:
        return jsonify({"error": "Condition not found."}), 404
    return jsonify({"result": decorate(e)})


# ------------------------------------------------------------------- search
@app.post("/api/search")
def api_search():
    """
    Body: {query, lang}. Guests may search; if signed in, the match is saved to
    their history (and to the global popularity stats shown to admins).
    Returns the best match, its runners-up and which words triggered the match
    so the UI can show "why this was recommended".
    """
    data = request.get_json(silent=True) or {}
    query = (data.get("query") or "").strip()
    lang = data.get("lang", "en-US") or "en-US"
    if not query:
        return jsonify({"error": "No query provided.", "result": None, "query": ""}), 400

    english = to_english(query, lang)
    matches = find_matches(english)
    if not matches:
        return jsonify({"result": None, "query": query, "english_query": english, "alternatives": []})

    best_score, best, matched = matches[0]
    # crude 0-100 "strength": how much of the query text is covered by matched keywords
    covered = sum(len(m) for m in set(matched))
    strength = 99 if best_score >= 100 else min(97, max(40, round(100 * covered / max(len(english.strip()), 1))))
    db.log_search(best["condition"], session.get("user"), query, best["id"])

    return jsonify({
        "query": query, "english_query": english,
        "result": decorate(best),
        "matched_terms": sorted(set(matched)),
        "strength": strength,
        "alternatives": [{"id": e["id"], "condition": e["condition"], "dosha": e["dosha"],
                          "medicine": ", ".join(e["medicines"])} for _, e, _ in matches[1:4]],
    })


_SENT_SPLIT = re.compile(r"(?<=[.!?;\u0964])\s+")


def _pieces(text, limit=220):
    """Split a long paragraph into sentence-sized pieces so no engine truncates it
    (NLLB cuts at 256 tokens, free online engines reject very long strings)."""
    text = " ".join(text.split())
    if len(text) <= limit:
        return [text]
    out, cur = [], ""
    for sen in _SENT_SPLIT.split(text):
        while len(sen) > limit:                       # one huge sentence: cut at the last comma/space
            cut = max(sen.rfind(", ", 0, limit), sen.rfind(" ", 0, limit))
            cut = cut if cut > limit // 2 else limit
            out.append(sen[:cut + 1].strip()); sen = sen[cut + 1:].strip()
        if cur and len(cur) + 1 + len(sen) > limit:
            out.append(cur); cur = sen
        else:
            cur = (cur + " " + sen).strip()
    if cur:
        out.append(cur)
    return out


def _translate_pieces(pieces, lang, code):
    """Translate sentence pieces. Returns (translations, ok, engine). Tries the offline NLLB model
    first, then the online engine; pieces that still fail are retried once and otherwise stay English."""
    if TRANSLATOR:
        try:
            return _nllb_texts(pieces, lang), True, "nllb"
        except Exception as exc:
            print("[AyurMitra] NLLB translate failed:", exc)
    out, ok = online_translate.translate_many(pieces, "en", code)
    if ok:
        retry = [p for p, o in zip(pieces, out) if o == p and any(c.isalpha() for c in p)]
        if retry:                                      # one more attempt for the ones that failed
            again, _ = online_translate.translate_many(retry, "en", code)
            fixed = dict(zip(retry, again))
            out = [fixed.get(p, o) if o == p else o for p, o in zip(pieces, out)]
    return out, ok, "online" if ok else "none"


@app.post("/api/translate")
def api_translate():
    """English -> chosen language for ANY text on the page (the frontend sends every visible string).
    Long paragraphs are split into sentences, translated, and joined again.
    Always answers 200 with {translations, translated:false} when unavailable so
    the UI can fall back to English instead of breaking."""
    data = request.get_json(silent=True) or {}
    texts, lang = data.get("texts") or [], data.get("lang", "en")
    if not isinstance(texts, list) or len(texts) > 400:
        return jsonify({"error": "texts must be a list of up to 400 strings."}), 400
    texts = [t if isinstance(t, str) else "" for t in texts]
    code = (lang or "en").split("-")[0].lower()
    if code == "en":
        return jsonify({"translations": texts, "translated": False})

    plan = [(_pieces(t) if t.strip() else []) for t in texts]          # pieces per input text
    flat = list(dict.fromkeys(p for ps in plan for p in ps))           # unique, in order
    if not flat:
        return jsonify({"translations": texts, "translated": False})
    outs, ok, engine = _translate_pieces(flat, lang, code)
    done = dict(zip(flat, outs))
    result = [" ".join(done.get(p, p) for p in ps) if ps else t for ps, t in zip(plan, texts)]
    return jsonify({"translations": result, "translated": ok, "engine": engine})


# -------------------------------------------------------------- voice (TTS)
# (language, gender) -> Microsoft neural voice. Browsers rarely ship Kannada /
# Tamil / Telugu voices, so the server voices are the reliable path online.
TTS_VOICES = {
    ("en", "female"): "en-IN-NeerjaNeural", ("en", "male"): "en-IN-PrabhatNeural",
    ("hi", "female"): "hi-IN-SwaraNeural",  ("hi", "male"): "hi-IN-MadhurNeural",
    ("kn", "female"): "kn-IN-SapnaNeural",  ("kn", "male"): "kn-IN-GaganNeural",
    ("ta", "female"): "ta-IN-PallaviNeural", ("ta", "male"): "ta-IN-ValluvarNeural",
    ("te", "female"): "te-IN-ShrutiNeural", ("te", "male"): "te-IN-MohanNeural",
}
# tone presets -> edge-tts prosody
TTS_TONES = {"calm": ("-12%", "-2Hz"), "normal": ("+0%", "+0Hz"), "bright": ("+8%", "+3Hz")}


@app.post("/tts")
@app.post("/api/tts")
def tts():
    """Body: {text, lang, gender, tone}. Returns audio/mpeg. Needs internet + `pip install edge-tts`;
    on failure the frontend falls back to the browser's offline speechSynthesis."""
    try:
        import edge_tts
    except ImportError:
        return jsonify({"error": "edge-tts is not installed. Run: pip install edge-tts"}), 500

    data = request.get_json(silent=True) or {}
    text = (data.get("text") or "").strip()[:1500]
    lang = (data.get("lang") or "en").split("-")[0].lower()
    gender = (data.get("gender") or "female").lower()
    gender = gender if gender in ("male", "female") else "female"
    rate, pitch = TTS_TONES.get((data.get("tone") or "normal").lower(), TTS_TONES["normal"])
    if not text:
        return jsonify({"error": "No text provided."}), 400
    voice = TTS_VOICES.get((lang, gender)) or TTS_VOICES[("en", gender)]

    async def synth():
        chunks = bytearray()
        async for ch in edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).stream():
            if ch.get("type") == "audio":
                chunks.extend(ch["data"])
        return bytes(chunks)

    try:
        audio = asyncio.run(synth())
    except Exception as exc:
        return jsonify({"error": "TTS generation failed: " + str(exc)}), 502
    if not audio:
        return jsonify({"error": "TTS produced no audio."}), 502
    return Response(audio, mimetype="audio/mpeg")


@app.post("/api/transcribe")
def transcribe():
    """Optional server-side speech-to-text (Google Cloud) used when the browser
    cannot recognise Kannada/Tamil/Telugu itself. Needs google-cloud-speech and
    GOOGLE_APPLICATION_CREDENTIALS; otherwise returns a clear JSON error."""
    try:
        from google.cloud import speech
    except ImportError:
        return jsonify({"error": "Server speech-to-text is not installed (pip install google-cloud-speech)."}), 501
    if "audio" not in request.files:
        return jsonify({"error": "No audio file was received."}), 400
    audio_bytes = request.files["audio"].read()
    if not audio_bytes:
        return jsonify({"error": "Empty recording."}), 400
    try:
        client = speech.SpeechClient()
        resp = client.recognize(
            config=speech.RecognitionConfig(
                encoding=speech.RecognitionConfig.AudioEncoding.WEBM_OPUS, sample_rate_hertz=48000,
                language_code=request.form.get("lang", "en-IN")),
            audio=speech.RecognitionAudio(content=audio_bytes))
    except Exception as exc:
        return jsonify({"error": "Transcription failed: " + str(exc)}), 502
    if not resp.results:
        return jsonify({"transcript": "", "warning": "No speech detected."})
    return jsonify({"transcript": resp.results[0].alternatives[0].transcript})


# --------------------------------------------------------------------- auth
@app.get("/api/auth/me")
def me():
    u = db.get_user(session["user"]) if "user" in session else None
    return jsonify({"user": u, "is_admin": bool(session.get("is_admin"))})


@app.post("/api/auth/register")
def register():
    d = request.get_json(silent=True) or {}
    email, pw, name = (d.get("email") or "").strip().lower(), d.get("password") or "", (d.get("name") or "").strip()
    if "@" not in email or "." not in email.split("@")[-1]:
        return jsonify({"error": "Please enter a valid email address."}), 400
    if len(pw) < 6:
        return jsonify({"error": "Password must be at least 6 characters."}), 400
    if not db.create_user(email, pw, name or None):
        return jsonify({"error": "An account with this email already exists."}), 409
    # the new user is NOT signed in here: the app sends them to the login page to sign in with the new account
    return jsonify({"user": db.get_user(email), "created": True})


@app.post("/api/auth/login")
def login():
    d = request.get_json(silent=True) or {}
    email, pw = (d.get("email") or "").strip().lower(), d.get("password") or ""
    if not db.verify_user(email, pw):
        return jsonify({"error": "Invalid email or password."}), 401
    session["user"] = email
    db.record_login(email)
    return jsonify({"user": db.get_user(email)})


@app.post("/api/auth/logout")
def logout():
    session.pop("user", None)
    return jsonify({"ok": True})


@app.post("/api/admin/login")
def admin_login():
    d = request.get_json(silent=True) or {}
    if (d.get("email") or "").strip().lower() == ADMIN_EMAIL and d.get("password") == ADMIN_PASSWORD:
        session["is_admin"] = True
        return jsonify({"ok": True})
    return jsonify({"error": "Invalid admin credentials."}), 401


@app.post("/api/admin/logout")
def admin_logout():
    session.pop("is_admin", None)
    return jsonify({"ok": True})


# ------------------------------------------------------------ user dashboard
@app.get("/api/dashboard")
@login_required
def dashboard():
    email = session["user"]
    rows = [r for r in db.all_searches() if r["user"] == email]
    top, cats, doshas, days = tally(rows)
    logins = [h for h in db.get_login_history() if h["email"] == email]
    history = []
    for r in rows[:50]:
        e = entry_for_row(r)
        history.append({"id": e["id"] if e else None, "condition": r["condition"], "query": r["query"],
                        "at": r["searched_at"], "dosha": e["dosha"] if e else "",
                        "medicine": ", ".join(e["medicines"]) if e else "",
                        "category": CATEGORIES[category_of(e)] if e else ""})
    # medicine frequency across the user's history -> "recommended medicine breakdown"
    meds = Counter()
    for r in rows:
        e = entry_for_row(r)
        if e:
            for m in e["medicines"]:
                meds[m.split(" + ")[0].split(" / ")[0]] += 1
    return jsonify({
        "user": db.get_user(email), "total": len(rows), "logins": len(logins),
        "last_login": logins[1]["login_at"] if len(logins) > 1 else "First visit",
        "history": history, "top": as_list(top, "condition", 8),
        "categories": as_list(cats), "doshas": as_list(doshas), "medicines": as_list(meds, "name", 8),
        "timeline": last_n_days(days),
    })


@app.post("/api/feedback")
def feedback():
    d = request.get_json(silent=True) or {}
    try:
        rating = max(1, min(5, int(d.get("rating") or 0)))
    except (TypeError, ValueError):
        return jsonify({"error": "Rating must be 1-5."}), 400
    comment = (d.get("comment") or "").strip()[:1000]
    db.add_feedback(session.get("user") or "guest", (d.get("condition") or "")[:120], rating, comment)
    return jsonify({"ok": True})


# ------------------------------------------------------------------ articles
@app.get("/api/articles")
def articles():
    cat = request.args.get("category")
    return jsonify({"articles": db.list_articles(cat if cat in CATEGORIES else None)})


# --------------------------------------------------------------------- admin
@app.get("/api/admin/overview")
@admin_required
def admin_overview():
    users = db.get_all_users()
    history = db.get_login_history()
    counts, last = Counter(), {}
    for h in history:
        counts[h["email"]] += 1
        last.setdefault(h["email"], h["login_at"])
    rows = db.all_searches()
    per_user = Counter(r["user"] for r in rows if r["user"])
    top, cats, doshas, days = tally(rows)
    fb = db.list_feedback()
    ratings = [f["rating"] for f in fb if f["rating"]]
    return jsonify({
        "stats": {"users": len(users), "active_users": len(counts), "logins": len(history),
                  "searches": len(rows), "feedback": len(fb),
                  "avg_rating": round(sum(ratings) / len(ratings), 2) if ratings else None,
                  "articles": len(db.list_articles(include_unpublished=True))},
        "users": [{**u, "logins": counts.get(u["email"], 0), "last_login": last.get(u["email"], "Never"),
                   "searches": per_user.get(u["email"], 0)} for u in users],
        "top": as_list(top, "condition", 10), "categories": as_list(cats), "doshas": as_list(doshas),
        "timeline": last_n_days(days), "logins": history[:40],
        "feedback": fb, "articles": db.list_articles(include_unpublished=True),
        "translator": TRANSLATOR,
    })


@app.delete("/api/admin/users/<path:email>")
@admin_required
def admin_delete_user(email):
    db.delete_user(email.lower())
    return jsonify({"ok": True})


def _article_payload():
    d = request.get_json(silent=True) or {}
    title, body = (d.get("title") or "").strip(), (d.get("body") or "").strip()
    cat = d.get("category") if (d.get("category") in CATEGORIES or d.get("category") == "general") else None
    if not title or not body or not cat:
        return None
    return {"title": title[:160], "body": body, "category": cat, "summary": (d.get("summary") or "")[:300],
            "read_min": d.get("read_min") or 4, "published": bool(d.get("published", True))}


@app.post("/api/admin/articles")
@admin_required
def admin_article_create():
    p = _article_payload()
    if not p:
        return jsonify({"error": "Title, category and body are required."}), 400
    return jsonify({"id": db.save_article(p)})


@app.put("/api/admin/articles/<int:aid>")
@admin_required
def admin_article_update(aid):
    p = _article_payload()
    if not p:
        return jsonify({"error": "Title, category and body are required."}), 400
    db.save_article(p, aid)
    return jsonify({"ok": True})


@app.delete("/api/admin/articles/<int:aid>")
@admin_required
def admin_article_delete(aid):
    db.delete_article(aid)
    return jsonify({"ok": True})


@app.delete("/api/admin/feedback/<int:fid>")
@admin_required
def admin_feedback_delete(fid):
    db.delete_feedback(fid)
    return jsonify({"ok": True})


# ------------------------------------------------ user-uploaded pictures
@app.get("/images/<path:name>")
def user_images(name):
    """logo / home-bg / landing-bg ... from the top-level images/ folder (no rebuild needed)."""
    resp = send_from_directory(IMAGES, name)
    resp.headers["Cache-Control"] = "no-cache"
    return resp


# ----------------------------------------------------- React single-page app
@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def spa(path):
    """Serve built assets when they exist, otherwise index.html (client-side routing)."""
    if path.startswith("api/"):
        return jsonify({"error": "Not found"}), 404
    if not os.path.isdir(DIST):
        return ("Frontend not built yet. Run:  cd frontend && npm install && npm run build", 503)
    full = os.path.join(DIST, path)
    if path and os.path.isfile(full):
        return send_from_directory(DIST, path)
    return send_from_directory(DIST, "index.html")


def ensure_frontend():
    """One command is enough: if the React app was never built, build it now (needs Node.js)."""
    import shutil, subprocess
    fe = os.path.join(BASE, "frontend")
    if not shutil.which("npm"):
        return
    dist_index = os.path.join(DIST, "index.html")
    # Rebuild an existing distribution when the React source has changed. This lets
    # source-only UI updates ship without requiring users to delete dist manually.
    src_root = os.path.join(fe, "src")
    try:
        newest_source = max(os.path.getmtime(os.path.join(dp, fn))
                           for dp, _, files in os.walk(src_root) for fn in files
                           if fn.endswith((".jsx", ".js", ".css")))
        stale = not os.path.isfile(dist_index) or newest_source > os.path.getmtime(dist_index)
    except (ValueError, OSError):
        stale = not os.path.isfile(dist_index)
    if not stale:
        return
    print("[AyurMitra] Building the frontend because its source is newer (installing dependencies if needed)...")
    try:
        subprocess.run(["npm", "install", "--no-audit", "--no-fund"], cwd=fe, check=True, shell=os.name == "nt")
        subprocess.run(["npm", "run", "build"], cwd=fe, check=True, shell=os.name == "nt")
    except Exception as exc:
        print("[AyurMitra] Frontend build failed:", exc)


if __name__ == "__main__":
    ensure_frontend()
    print("\n  AyurMitra is running ->  http://localhost:5000   (backend + frontend, one terminal)\n")
    app.run(debug=True, port=5000, use_reloader=False)
