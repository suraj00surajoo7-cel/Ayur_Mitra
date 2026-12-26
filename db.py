"""
Persistent storage for AyurMitra using SQLite.

Tables
  users           registered accounts (passwords are hashed)
  login_history   every successful login
  search_history  one row per condition match (powers every chart)
  feedback        ratings + comments left on recommendation pages
  articles        health articles (seeded once, editable in the Admin panel)

The database lives in ayurai.db next to app.py. Delete that file to reset.
"""

import sqlite3
from datetime import datetime
from pathlib import Path

from werkzeug.security import check_password_hash, generate_password_hash

from articles_seed import ARTICLES

DB_PATH = Path(__file__).parent / "ayurai.db"
NOW = lambda: datetime.now().strftime("%d-%b-%Y %I:%M %p")      # human-readable
ISO = lambda: datetime.now().strftime("%Y-%m-%d")                # sortable day


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def _add_column(conn, table, col, decl):
    cols = [r[1] for r in conn.execute(f"PRAGMA table_info({table})")]
    if col not in cols:
        conn.execute(f"ALTER TABLE {table} ADD COLUMN {col} {decl}")


def init_db():
    conn = get_connection()
    conn.execute("""CREATE TABLE IF NOT EXISTS users (
        email TEXT PRIMARY KEY, password TEXT NOT NULL, registered_at TEXT NOT NULL)""")
    conn.execute("""CREATE TABLE IF NOT EXISTS login_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL, login_at TEXT NOT NULL)""")
    conn.execute("""CREATE TABLE IF NOT EXISTS search_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT, condition TEXT NOT NULL, searched_at TEXT NOT NULL)""")
    conn.execute("""CREATE TABLE IF NOT EXISTS feedback (
        id INTEGER PRIMARY KEY AUTOINCREMENT, user TEXT, condition TEXT,
        rating INTEGER, comment TEXT, created_at TEXT NOT NULL)""")
    conn.execute("""CREATE TABLE IF NOT EXISTS articles (
        id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, category TEXT NOT NULL,
        summary TEXT, body TEXT NOT NULL, read_min INTEGER DEFAULT 4,
        published INTEGER DEFAULT 1, created_at TEXT NOT NULL)""")
    # columns added in later versions of the app
    _add_column(conn, "users", "name", "TEXT")
    _add_column(conn, "search_history", "user", "TEXT")
    _add_column(conn, "search_history", "query", "TEXT")
    _add_column(conn, "search_history", "day", "TEXT")       # YYYY-MM-DD for time-series charts
    _add_column(conn, "search_history", "condition_id", "INTEGER")
    # old rows have no `day`; derive it from the readable timestamp when possible
    for r in conn.execute("SELECT id, searched_at FROM search_history WHERE day IS NULL").fetchall():
        try:
            d = datetime.strptime(r["searched_at"], "%d-%b-%Y %I:%M %p").strftime("%Y-%m-%d")
        except ValueError:
            d = ISO()
        conn.execute("UPDATE search_history SET day=? WHERE id=?", (d, r["id"]))
    # seed starter articles once
    if conn.execute("SELECT COUNT(*) FROM articles").fetchone()[0] == 0:
        for title, cat, summary, body, mins in ARTICLES:
            conn.execute(
                "INSERT INTO articles (title, category, summary, body, read_min, created_at) VALUES (?,?,?,?,?,?)",
                (title, cat, summary, body, mins, NOW()))
    conn.commit()
    conn.close()


# ----------------------------------------------------------------- users
def create_user(email, password, name=None):
    """Returns False if the email is already registered."""
    conn = get_connection()
    try:
        conn.execute("INSERT INTO users (email, password, registered_at, name) VALUES (?,?,?,?)",
                     (email, generate_password_hash(password), NOW(), name))
        conn.commit()
        return True
    except sqlite3.IntegrityError:
        return False
    finally:
        conn.close()


def verify_user(email, password):
    """Checks a login. Accounts created by the old version stored plain-text
    passwords; those still work once and are upgraded to a hash automatically."""
    conn = get_connection()
    row = conn.execute("SELECT password FROM users WHERE email=?", (email,)).fetchone()
    ok = False
    if row:
        stored = row["password"]
        if stored.startswith(("pbkdf2:", "scrypt:")):
            ok = check_password_hash(stored, password)
        elif stored == password:
            ok = True
            conn.execute("UPDATE users SET password=? WHERE email=?",
                         (generate_password_hash(password), email))
            conn.commit()
    conn.close()
    return ok


def get_user(email):
    conn = get_connection()
    row = conn.execute("SELECT email, name, registered_at FROM users WHERE email=?", (email,)).fetchone()
    conn.close()
    return dict(row) if row else None


def record_login(email):
    conn = get_connection()
    conn.execute("INSERT INTO login_history (email, login_at) VALUES (?,?)", (email, NOW()))
    conn.commit()
    conn.close()


def get_all_users():
    conn = get_connection()
    rows = conn.execute("SELECT email, name, registered_at FROM users ORDER BY rowid DESC").fetchall()
    conn.close()
    return [dict(r) for r in rows]


def delete_user(email):
    conn = get_connection()
    conn.execute("DELETE FROM users WHERE email=?", (email,))
    conn.commit()
    conn.close()


def get_login_history(limit=500):
    conn = get_connection()
    rows = conn.execute("SELECT email, login_at FROM login_history ORDER BY id DESC LIMIT ?", (limit,)).fetchall()
    conn.close()
    return [dict(r) for r in rows]


# -------------------------------------------------------------- searches
def log_search(condition, user=None, query=None, condition_id=None):
    conn = get_connection()
    conn.execute(
        "INSERT INTO search_history (condition, searched_at, user, query, day, condition_id) VALUES (?,?,?,?,?,?)",
        (condition, NOW(), user, query, ISO(), condition_id))
    conn.commit()
    conn.close()


def all_searches(limit=5000):
    """Raw search rows (newest first). Category / dosha grouping is done in app.py
    because those come from the dataset, not the database."""
    conn = get_connection()
    rows = conn.execute(
        "SELECT condition, condition_id, user, query, searched_at, day FROM search_history ORDER BY id DESC LIMIT ?",
        (limit,)).fetchall()
    conn.close()
    return [dict(r) for r in rows]


def get_total_searches():
    conn = get_connection()
    n = conn.execute("SELECT COUNT(*) FROM search_history").fetchone()[0]
    conn.close()
    return n


# -------------------------------------------------------------- feedback
def add_feedback(user, condition, rating, comment):
    conn = get_connection()
    conn.execute("INSERT INTO feedback (user, condition, rating, comment, created_at) VALUES (?,?,?,?,?)",
                 (user, condition, rating, comment, NOW()))
    conn.commit()
    conn.close()


def list_feedback(limit=200):
    conn = get_connection()
    rows = conn.execute("SELECT * FROM feedback ORDER BY id DESC LIMIT ?", (limit,)).fetchall()
    conn.close()
    return [dict(r) for r in rows]


def delete_feedback(fid):
    conn = get_connection()
    conn.execute("DELETE FROM feedback WHERE id=?", (fid,))
    conn.commit()
    conn.close()


# -------------------------------------------------------------- articles
def list_articles(category=None, include_unpublished=False):
    conn = get_connection()
    sql, args = "SELECT * FROM articles", []
    where = []
    if not include_unpublished:
        where.append("published=1")
    if category:
        where.append("(category=? OR category='general')")
        args.append(category)
    if where:
        sql += " WHERE " + " AND ".join(where)
    # category-specific articles first, general ones after
    sql += " ORDER BY (category='general'), id"
    rows = conn.execute(sql, args).fetchall()
    conn.close()
    return [dict(r) for r in rows]


def save_article(data, aid=None):
    conn = get_connection()
    vals = (data["title"], data["category"], data.get("summary", ""), data["body"],
            int(data.get("read_min") or 4), 1 if data.get("published", True) else 0)
    if aid:
        conn.execute("UPDATE articles SET title=?, category=?, summary=?, body=?, read_min=?, published=? WHERE id=?",
                     vals + (aid,))
    else:
        cur = conn.execute(
            "INSERT INTO articles (title, category, summary, body, read_min, published, created_at) VALUES (?,?,?,?,?,?,?)",
            vals + (NOW(),))
        aid = cur.lastrowid
    conn.commit()
    conn.close()
    return aid


def delete_article(aid):
    conn = get_connection()
    conn.execute("DELETE FROM articles WHERE id=?", (aid,))
    conn.commit()
    conn.close()
