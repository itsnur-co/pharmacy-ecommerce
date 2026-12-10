import { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)

function load() {
  try { return JSON.parse(localStorage.getItem('ms_user')) } catch { return null }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(load)

  const save = (u) => {
    setUser(u)
    if (u) localStorage.setItem('ms_user', JSON.stringify(u))
    else localStorage.removeItem('ms_user')
  }
  const login = (identifier) => save(identifier.includes('@')
    ? { name: identifier.split('@')[0].replace(/^\w/, (c) => c.toUpperCase()), email: identifier }
    : { name: 'Customer', phone: identifier })
  const register = (name, email, phone) => save({ name, email, phone })
  const logout = () => save(null)

  const value = useMemo(() => ({ user, login, register, logout }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
