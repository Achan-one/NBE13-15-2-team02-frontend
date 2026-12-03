import { api } from './client'

export function getCats(condition = {}, { page = 0, size = 12 } = {}) {
  const params = new URLSearchParams({ page, size })
  Object.entries(condition).forEach(([key, value]) => {
    if (value) params.set(key, value)
  })
  return api.get(`/cats?${params.toString()}`)
}

export function getCat(catId) {
  return api.get(`/cats/${catId}`)
}

export function createCat(body) {
  return api.post('/cats', body)
}

export function updateCat(catId, body) {
  return api.patch(`/cats/${catId}`, body)
}

export function deleteCat(catId) {
  return api.delete(`/cats/${catId}`)
}

export function changeAdoptionStatus(catId, adoptionStatus) {
  return api.patch(`/cats/${catId}/adoption-status`, { adoptionStatus })
}

export function getMyCats({ page = 0, size = 12 } = {}) {
  const params = new URLSearchParams({ page, size })
  return api.get(`/members/me/cats?${params.toString()}`)
}
