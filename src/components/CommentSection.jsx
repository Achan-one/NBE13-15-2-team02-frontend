import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getComments, createComment, updateComment, deleteComment, likeComment, unlikeComment } from '../api/comments'
import { formatRelativeTime } from '../utils/postCategory'
import Avatar from './Avatar'
import { ChatIcon } from './icons'

export default function CommentSection({ postId }) {
  const { member } = useAuth()
  const [comments, setComments] = useState([])
  const [content, setContent] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingContent, setEditingContent] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [likedIds, setLikedIds] = useState(new Set())
  const [justLikedId, setJustLikedId] = useState(null)

  function load() {
    getComments(postId, { size: 50 })
      .then((data) => setComments(data.content))
      .catch((err) => setError(err.message))
  }

  useEffect(() => {
    setLikedIds(new Set())
    load()
  }, [postId])

  async function handleToggleLike(comment) {
    const isLiked = likedIds.has(comment.commentId)
    try {
      const updated = isLiked ? await unlikeComment(comment.commentId) : await likeComment(comment.commentId)
      setComments((prev) => prev.map((c) => (c.commentId === comment.commentId ? updated : c)))
      setLikedIds((prev) => {
        const next = new Set(prev)
        isLiked ? next.delete(comment.commentId) : next.add(comment.commentId)
        return next
      })
      if (!isLiked) {
        setJustLikedId(comment.commentId)
        setTimeout(() => setJustLikedId(null), 400)
      }
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleCreate(e) {
    e.preventDefault()
    if (!content.trim()) return
    setSubmitting(true)
    setError(null)
    try {
      await createComment(postId, content)
      setContent('')
      load()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  function startEdit(comment) {
    setEditingId(comment.commentId)
    setEditingContent(comment.content)
  }

  async function handleUpdate(commentId) {
    try {
      await updateComment(commentId, editingContent)
      setEditingId(null)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(commentId) {
    if (!window.confirm('댓글을 삭제할까요?')) return
    try {
      await deleteComment(commentId)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="mt-10 border-t border-slate-100 pt-8">
      <h2 className="font-bold text-slate-900 mb-5 flex items-center gap-1.5">
        <ChatIcon className="w-4 h-4 text-slate-400" /> 댓글 {comments.length}개
      </h2>

      {error && <p className="text-sm text-rose-500 mb-3">{error}</p>}

      {member ? (
        <form onSubmit={handleCreate} className="flex items-start gap-2.5 mb-7">
          <Avatar name={member.nickname} />
          <div className="flex-1 flex gap-2">
            <input
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="따뜻한 댓글을 남겨보세요"
              className="flex-1 rounded-full bg-slate-50 border border-transparent px-4 py-2.5 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-100 focus:border-brand-300 transition"
            />
            <button
              type="submit"
              disabled={submitting || !content.trim()}
              className="bg-brand-600 hover:bg-brand-700 disabled:opacity-40 text-white font-semibold rounded-full px-5 py-2.5 text-sm transition shrink-0"
            >
              등록
            </button>
          </div>
        </form>
      ) : (
        <p className="text-sm text-slate-400 mb-7 bg-slate-50 rounded-xl px-4 py-3">
          댓글을 쓰려면 로그인하세요.
        </p>
      )}

      <div className="space-y-5">
        {comments.map((comment) => (
          <div key={comment.commentId} className="flex gap-2.5">
            <Avatar name={comment.nickname} size="sm" className="mt-1" />
            <div className="flex-1 min-w-0">
              <div className="bg-slate-50 rounded-2xl rounded-tl-sm px-4 py-2.5">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-sm font-semibold text-slate-700">{comment.nickname}</span>
                  <span className="text-[11px] text-slate-400">{formatRelativeTime(comment.createdAt)}</span>
                </div>

                {editingId === comment.commentId ? (
                  <div className="flex gap-2 mt-1">
                    <input
                      value={editingContent}
                      onChange={(e) => setEditingContent(e.target.value)}
                      className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                    <button onClick={() => handleUpdate(comment.commentId)} className="text-xs text-brand-600 font-semibold shrink-0">
                      저장
                    </button>
                    <button onClick={() => setEditingId(null)} className="text-xs text-slate-400 shrink-0">
                      취소
                    </button>
                  </div>
                ) : (
                  <p className="text-sm text-slate-600 break-words">{comment.content}</p>
                )}
              </div>

              {editingId !== comment.commentId && (
                <div className="flex items-center gap-3 mt-1 ml-1">
                  <button
                    onClick={() => handleToggleLike(comment)}
                    disabled={!member}
                    title={member ? undefined : '로그인하면 좋아요를 누를 수 있어요'}
                    className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-rose-500 disabled:hover:text-slate-400 transition"
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill={likedIds.has(comment.commentId) ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      strokeWidth="2"
                      className={`${likedIds.has(comment.commentId) ? 'text-rose-500' : ''} ${justLikedId === comment.commentId ? 'animate-like-pop' : ''}`}
                      aria-hidden="true"
                    >
                      <path d="M12 20.5C12 20.5 3 14 3 8.5 3 4.5 7 3 9.5 4.5 11 5.4 12 7 12 7.5 12 7 13 5.4 14.5 4.5 17 3 21 4.5 21 8.5 21 14 12 20.5 12 20.5Z" />
                    </svg>
                    {comment.likeCount > 0 && comment.likeCount}
                  </button>
                  {member?.id === comment.memberId && (
                    <>
                      <button onClick={() => startEdit(comment)} className="text-[11px] text-slate-400 hover:text-slate-600">
                        수정
                      </button>
                      <button onClick={() => handleDelete(comment.commentId)} className="text-[11px] text-slate-400 hover:text-rose-500">
                        삭제
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {comments.length === 0 && (
          <p className="text-sm text-slate-400 text-center py-6">아직 댓글이 없어요. 첫 댓글을 남겨보세요</p>
        )}
      </div>
    </div>
  )
}
