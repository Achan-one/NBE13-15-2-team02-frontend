import { api } from './client'

// GET /api/v1/posts — 게시글 목록 (카테고리·검색어·정렬 필터, 페이지네이션)
export function getPosts({ category, keyword, sort = 'latest', tag, page = 0, size = 12 } = {}) {
  const params = new URLSearchParams({ sort, page, size })
  if (category) params.set('category', category)
  if (keyword) params.set('keyword', keyword)
  if (tag) params.set('tag', tag)
  return api.get(`/posts?${params.toString()}`)
}

// GET /api/v1/posts/{postId} — 게시글 상세
export function getPost(postId) {
  return api.get(`/posts/${postId}`)
}
