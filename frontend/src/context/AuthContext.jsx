import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { api } from '../lib/api'

/** Session state mirrored from the Flask cookie session (/api/auth/me). */
const Ctx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [ready, setReady] = useState(false)

  const refresh = useCallback(async () => {
    try {
      const r = await api('/api/auth/me')
      setUser(r.user); setIsAdmin(r.is_admin)
    } catch { /* server offline: stay logged out */ }
    setReady(true)
  }, [])
  useEffect(() => { refresh() }, [refresh])

  const login = async (email, password) => { const r = await api('/api/auth/login', { method: 'POST', body: { email, password } }); setUser(r.user) }
  const register = async (name, email, password) => { await api('/api/auth/register', { method: 'POST', body: { name, email, password } }) }   // no auto-login: the user signs in on the login page
  const logout = async () => { await api('/api/auth/logout', { method: 'POST' }); setUser(null) }
  const adminLogin = async (email, password) => { await api('/api/admin/login', { method: 'POST', body: { email, password } }); setIsAdmin(true) }
  const adminLogout = async () => { await api('/api/admin/logout', { method: 'POST' }); setIsAdmin(false) }

  return <Ctx.Provider value={{ user, isAdmin, ready, login, register, logout, adminLogin, adminLogout, refresh }}>{children}</Ctx.Provider>
}
export const useAuth = () => useContext(Ctx)
