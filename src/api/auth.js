import { api, setTokens, clearTokens } from './client'

export function signup({ loginId, password, nickname }) {
  return api.post('/auth/signup', { loginId, password, nickname })
}

export async function login({ loginId, password }) {
  const tokens = await api.post('/auth/login', { loginId, password })
  setTokens(tokens)
  return tokens
}

export async function logout() {
  try {
    await api.post('/auth/logout')
  } finally {
    clearTokens()
  }
}
