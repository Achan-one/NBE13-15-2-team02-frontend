import { api } from './client'

export function createAdoption(body) {
  return api.post('/adoptions', body)
}

export function getAdoption(adoptionId) {
  return api.get(`/adoptions/${adoptionId}`)
}

export function approveAdoption(adoptionId) {
  return api.patch(`/adoptions/${adoptionId}/approve`)
}

export function rejectAdoption(adoptionId) {
  return api.patch(`/adoptions/${adoptionId}/reject`)
}

export function completeAdoption(adoptionId) {
  return api.patch(`/adoptions/${adoptionId}/complete`)
}

export function cancelAdoption(adoptionId) {
  return api.patch(`/adoptions/${adoptionId}/cancel`)
}

export function getMyAdoptions({ page = 0, size = 10 } = {}) {
  const params = new URLSearchParams({ page, size })
  return api.get(`/members/me/adoptions?${params.toString()}`)
}

export function getReceivedAdoptions({ page = 0, size = 10 } = {}) {
  const params = new URLSearchParams({ page, size })
  return api.get(`/members/me/adoptions/received?${params.toString()}`)
}

export function getRecommendations(size = 10) {
  return api.getFull(`/adoptions/recommendations?size=${size}`)
}
