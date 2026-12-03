import { api } from './client'

export function getMyInfo() {
  return api.get('/members/me')
}

export function getProfile(memberId) {
  return api.get(`/members/${memberId}`)
}

export function updateMyInfo(body) {
  return api.patch('/members/me', body)
}

export function withdraw() {
  return api.delete('/members/me')
}
