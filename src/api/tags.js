import { api } from './client'

export function getTags({ type, keyword, page = 0, size = 100 } = {}) {
  const params = new URLSearchParams({ page, size })
  if (type) params.set('type', type)
  if (keyword) params.set('keyword', keyword)
  return api.get(`/tags?${params.toString()}`)
}

export function getMyPreferredTags() {
  return api.get('/members/me/preferred-tags')
}

export function replacePreferredTags(tagIds) {
  return api.put('/members/me/preferred-tags', { tagIds })
}
