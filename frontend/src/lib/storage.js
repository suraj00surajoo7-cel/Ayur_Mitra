// localStorage can throw (private mode, blocked cookies) – never let that break the UI.
export const store = {
  get(key, fallback = null) {
    try { const v = window.localStorage.getItem(key); return v === null ? fallback : JSON.parse(v) } catch { return fallback }
  },
  set(key, value) { try { window.localStorage.setItem(key, JSON.stringify(value)) } catch { /* ignore */ } },
}
