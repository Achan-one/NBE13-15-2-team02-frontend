import { api } from './client'

export function getComments(postId, { page = 0, size = 20 } = {}) {
  const params = new URLSearchParams({ page, size })
  return api.get(`/posts/${postId}/comments?${params.toString()}`)
}

export function createComment(postId, content) {
  return api.post(`/posts/${postId}/comments`, { content })
}

export function updateComment(commentId, content) {
  return api.patch(`/comments/${commentId}`, { content })
}

export function deleteComment(commentId) {
  return api.delete(`/comments/${commentId}`)
}

export function likeComment(commentId) {
  return api.post(`/comments/${commentId}/likes`)
}

export function unlikeComment(commentId) {
  return api.delete(`/comments/${commentId}/likes`)
}
