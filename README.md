# AyurMitra — Ayurvedic Health Recommendation System

Serene, nature-themed web app: Flask JSON API + React (Vite) + Tailwind + Lucide + Recharts.

## Run (ONE terminal – backend and frontend together)
```bash
pip install flask edge-tts deep-translator
python app.py          # open http://localhost:5000
```
The built frontend is already in `frontend/dist`, so Flask serves everything. If `dist` is ever missing and Node.js is installed, `python app.py` builds it automatically.
Only if you edit the React code: `cd frontend && npm install && npm run build` (or `npm run dev` for live reload on :5173).

## Pages
| Route | Purpose |
|---|---|
| `/` | **Home** – hero with falling leaves, *Get started* → login, About the project, How it works, dosha cards |
| `/login`, `/signup`, `/admin/login` | Auth (leaf animation) – user login lands on `/landing` |
| `/landing` | **Landing** – centred search bar, language dropdown, voice assistant selector, voice search |
| `/results?q=` | Remedy, explainability, charts, diet, illustrated yoga, articles, feedback |
| `/yoga-planner` | **Personalised yoga plan** from goals (PCOS support, stress, sleep, digestion, flexibility, general) + optional dosha |
| `/dashboard`, `/admin` | User and admin dashboards |

The logged-in user's e-mail is shown in the navbar.

## Your own pictures (no rebuild needed)
Put files in the top-level **`images/`** folder (see `images/README.txt`):
`logo.png`, `home-bg.jpg`, `landing-bg.jpg`, `login-bg.jpg` (jpg/jpeg/png/webp). Refresh the browser (Ctrl+F5).
Without them the built-in artwork is used.

## Admin
Default `admin@ayurai.com` / `admin123` — change with env vars `AYURMITRA_ADMIN_EMAIL`, `AYURMITRA_ADMIN_PASSWORD`, `AYURMITRA_SECRET`.

## Voice & translation
- Voice input: on-device Web Speech (offline if the language pack is installed) → online Web Speech → `/api/transcribe` (Google Cloud, optional). Use Chrome/Edge.
- Voice output: neural voices via edge-tts (needs internet) → browser `speechSynthesis` fallback (offline if the OS has the voice).
- Result text in Kannada/Tamil/Telugu: offline NLLB model if installed (`pip install torch transformers sentencepiece`), otherwise **online translation with a permanent local cache** (`deep-translator`). If neither works, text stays English and is read with an English voice (with a notice).

## Safety
Yoga and Ayurveda content is traditional wellness guidance for education, not a diagnosis, treatment or cure; every plan shows safety notes and a disclaimer.

## Structure
`app.py, db.py, taxonomy.py, glossary.py, online_translate.py, articles_seed.py, dataset.py` · `frontend/src/{pages,components,data,i18n,lib,context}` · `images/` · `frontend/dist` (built app)
