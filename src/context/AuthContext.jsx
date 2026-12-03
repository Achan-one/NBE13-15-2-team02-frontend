import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { getTokens, clearTokens } from '../api/client'
import { getMyInfo } from '../api/members'
import { login as loginApi, logout as logoutApi } from '../api/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [member, setMember] = useState(null)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    const { accessToken } = getTokens()
    if (!accessToken) {
      setMember(null)
      setLoading(false)
      return
    }
    try {
      const me = await getMyInfo()
      setMember(me)
    } catch {
      clearTokens()
      setMember(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  async function login(credentials) {
    await loginApi(credentials)
    await refresh()
  }

  async function logout() {
    await logoutApi()
    setMember(null)
  }

  return (
    <AuthContext.Provider value={{ member, loading, login, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth는 AuthProvider 안에서만 쓸 수 있습니다.')
  return ctx
}
