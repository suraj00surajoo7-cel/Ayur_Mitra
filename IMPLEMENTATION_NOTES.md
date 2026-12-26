# AyurMitra implementation updates

This update preserves the existing Flask + React/Vite project and adds only the requested features.

## Changes
- Added Hindi (हिन्दी) to the language selector alongside English, Kannada, Tamil and Telugu.
- Added Hindi interface strings and Hindi speech-recognition locale (`hi-IN`).
- Added common Hindi symptom terms to the offline search glossary. The existing backend translation pipeline remains in place for other Hindi queries and result text.
- Expanded result translation inputs to include medicine and ingredient names.
- Added an animated, video-style medicine preparation preview to each results page. It uses the matched ingredients and four general safe-handling steps. The project dataset does not contain validated, medicine-specific preparation procedures, so the preview deliberately does not invent quantities, heating/mixing instructions or treatment advice.

## Run locally
1. Extract the ZIP.
2. Open a terminal in `AyurMitra/frontend` and run `npm install`, then `npm run build`.
3. From the `AyurMitra` root, activate your Python environment, install `requirements.txt` if needed, then run `python app.py`.
4. Open `http://127.0.0.1:5000`.

The backend now checks whether frontend source files are newer than the built distribution and attempts to rebuild when needed. If a build fails, it keeps the existing distribution available.

## Important health note
AyurMitra is an educational project, not a substitute for professional medical advice. Preparation, ingredients and doses should be confirmed with a qualified clinician/pharmacist; do not prepare or consume a remedy based only on the animation.

---

## Update: whole-page translation + whole-page voice

**Goal:** whatever is searched, the *entire* results page is in the selected language, and the
Listen button reads the *entire* page aloud in that language.

### How it works
* `frontend/src/lib/pageTranslate.js` (new) translates every visible text node and the
  `placeholder` / `title` / `aria-label` / `alt` attributes on **any** page - medicine, herb and
  compound names, table cells, dosha chips, articles, modals, charts' captions ... A MutationObserver
  handles content React renders later. Order of lookup: (1) curated UI strings in `src/i18n/*.js`
  (instant, offline) -> (2) `POST /api/translate` in batches of 40 (cached in SQLite on the server and in
  memory in the browser, so each sentence is fetched once). Switching back to English restores the originals.
  Add `data-no-translate` to anything that must stay as typed (brand name, the user's own search text).
* `frontend/src/components/PageTranslator.jsx` (new) mounts it once in `App.jsx` and shows a thin
  progress bar while translating.
* `frontend/src/lib/pageReader.js` (new) collects the text that is actually on screen, in reading order
  (after translation). Mark UI that must not be read with `data-no-read`.
* `frontend/src/lib/voice.js`: new `splitForSpeech()` and `speakSequence()` - plays the page piece by
  piece, prefetching the next two pieces so there are no gaps, falling back to the browser voice when the
  server voice is unavailable. The block being read is highlighted and scrolled into view; Stop works instantly.
* `frontend/src/pages/Results.jsx`: Listen now waits for the translation to finish, then reads the whole page
  with the correct Telugu/Hindi/Tamil/Kannada voice (male/female + tone from the voice settings).
* `app.py` `/api/translate`: long paragraphs are split into sentences (NLLB truncated them at 256 tokens),
  results are re-joined, failed items are retried once, limit raised to 400 strings. `/tts` accepts 1500 chars/piece.
* `online_translate.py`: one retry per sentence, fewer parallel workers (gentler on the free service).
* `frontend/src/i18n/hi.js`: fixed a missing comma (line 45) that made `npm run build` fail.
* `PreparationPreview.jsx`: unique React keys for ingredient chips (two names could translate identically).

### Run
```
cd frontend && npm install && npm run build      # dist/ is already built in this zip
cd .. && pip install -r requirements.txt && python app.py
```
Internet is needed once per new sentence (free Google Translate via `deep-translator`, and the Microsoft
neural voice via `edge-tts`); translated sentences are cached afterwards.

---

## Update: preparation-video button (only 4 conditions)

No video player is shown on the page. For these four conditions only, a green button
**"Watch the preparation video"** (translated into all 5 languages) opens the YouTube Short in a new tab:

| Disease searched | Dataset condition (id) | YouTube Short |
|---|---|---|
| Headache | Tension Headache (54) | https://www.youtube.com/shorts/xt8TBaDBul4 |
| Indigestion | Indigestion (Ajirna) (1) | https://www.youtube.com/shorts/uP9Sk0lKg6E |
| Fatty liver | Fatty Liver (12) | https://www.youtube.com/shorts/3IO-NdM7xFU |
| Acidity | Acidity/GERD (Amlapitta) (2) | https://www.youtube.com/shorts/3aoVmZRcSao |

* `app.py`: `VIDEOS = {condition id: youtube id}` - tied to the condition **id**, so Migraine, Sinus Headache,
  Gastritis and every other condition never get a button. `/api/search` and `/api/conditions/<id>` return `video` (null otherwise).
* A plain "headache / headaches / head ache / head pain / tension headache" search opens Tension Headache
  ("sinus headache" and "migraine" still open their own entries).
* `Results.jsx`: the button sits under the preparation preview (`id="video"`). i18n key: `video.watch`.
* Fixed: the `prep.*` strings (preparation preview) existed only in Hindi, so other languages showed raw keys
  like "prep.title". They are now in en / hi / te / ta / kn.
* To change a link later, edit the `VIDEOS` dictionary in `app.py`.

---

## Update: cold video thumbnail, logo / favicon, Buddha home picture
* Common Cold (id 16): `VIDEOS[16]` in `app.py` -> https://www.youtube.com/shorts/xt8TBaDBul4, shown on the results page as a
  clickable video thumbnail (YouTube thumbnail + play button) that opens the video in a new tab. Searches such as
  "cold", "common cold", "runny nose" open this entry. The other video conditions keep their green button.
* `images/logo.png` (navbar, footer, login pages) and `frontend/public/favicon.png` (browser tab) = AyurMitra logo.
* `images/home-bg.jpg` = Buddha picture used as the Home page hero. Replace the file to change it; no rebuild needed.

---

## Update: sign-up now leads to the login page
* `app.py` `/api/auth/register` no longer signs the new user in; `AuthContext.register` no longer sets the user.
* `AuthPage.jsx`: after "Create account" succeeds the app opens `/login` with the e-mail pre-filled and the message
  "Your account has been created. Please log in to continue." (`auth.created`, all 5 languages). The user then logs in normally.
