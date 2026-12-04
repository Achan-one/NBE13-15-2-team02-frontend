import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getPost, deletePost, likePost, unlikePost } from '../../api/posts'
import { useAuth } from '../../context/AuthContext'
import { CATEGORY_LABEL, CATEGORY_COLOR, CATEGORY_ICON, formatRelativeTime } from '../../utils/postCategory'
import CommentSection from '../../components/CommentSection'
import Avatar from '../../components/Avatar'
import { PageSpinner } from '../../components/Spinner'
import { DocumentIcon } from '../../components/icons'

export default function PostDetailPage() {
  const { postId } = useParams()
  const navigate = useNavigate()
  const { member } = useAuth()
  const [post, setPost] = useState(null)
  const [liked, setLiked] = useState(false)
  const [justLiked, setJustLiked] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    setLiked(false)
    getPost(postId)
      .then(setPost)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [postId])

  async function handleToggleLike() {
    try {
      const updated = liked ? await unlikePost(postId) : await likePost(postId)
      setPost(updated)
      setLiked(!liked)
      if (!liked) {
        setJustLiked(true)
        setTimeout(() => setJustLiked(false), 400)
      }
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete() {
    if (!window.confirm('게시글을 삭제할까요?')) return
    try {
      await deletePost(postId)
      navigate('/community')
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <PageSpinner label="글을 불러오는 중이에요" />

  if (error) {
    return <p className="max-w-3xl mx-auto px-6 py-16 text-rose-500 text-sm">{error}</p>
  }

  if (!post) return null

  const isOwner = member?.id === post.memberId
  const CategoryIcon = CATEGORY_ICON[post.category] ?? DocumentIcon

  return (
    <article className="max-w-3xl mx-auto px-6 py-12 animate-fade-in-up">
      <Link to="/community" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-slate-600 transition">
        <span aria-hidden="true">←</span> 목록으로
      </Link>

      <div className="mt-6 mb-3 flex items-center justify-between">
        <span
          className={`inline-flex items-center gap-1 text-xs font-semibold rounded-full px-3 py-1 ${CATEGORY_COLOR[post.category] ?? 'bg-slate-100 text-slate-600'}`}
        >
          <CategoryIcon className="w-3.5 h-3.5" />
          {CATEGORY_LABEL[post.category] ?? post.category}
        </span>
        {isOwner && (
          <div className="flex gap-3 text-xs">
            <Link to={`/community/${postId}/edit`} className="text-slate-400 hover:text-slate-700 transition">
              수정
            </Link>
            <button onClick={handleDelete} className="text-slate-400 hover:text-rose-500 transition">
              삭제
            </button>
          </div>
        )}
      </div>

      <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-5 leading-snug">{post.title}</h1>

      <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
        <Link to={`/members/${post.memberId}`} className="flex items-center gap-2.5 group">
          <Avatar name={post.nickname} />
          <div>
            <div className="text-sm font-semibold text-slate-700 group-hover:text-brand-600 transition">{post.nickname}</div>
            <div className="text-xs text-slate-400">{formatRelativeTime(post.createdAt)}</div>
          </div>
        </Link>
        <button
          onClick={handleToggleLike}
          disabled={!member}
          title={member ? undefined : '로그인하면 좋아요를 누를 수 있어요'}
          className="flex items-center gap-1.5 rounded-full border border-slate-100 px-3.5 py-2 text-sm font-semibold text-slate-500 hover:border-rose-200 hover:text-rose-500 disabled:hover:border-slate-100 disabled:hover:text-slate-400 transition"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill={liked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            className={`${liked ? 'text-rose-500' : ''} ${justLiked ? 'animate-like-pop' : ''}`}
            aria-hidden="true"
          >
            <path d="M12 20.5C12 20.5 3 14 3 8.5 3 4.5 7 3 9.5 4.5 11 5.4 12 7 12 7.5 12 7 13 5.4 14.5 4.5 17 3 21 4.5 21 8.5 21 14 12 20.5 12 20.5Z" />
          </svg>
          {post.likeCount}
        </button>
      </div>

      {post.imageUrl && (
        <img src={post.imageUrl} alt={post.title} className="w-full rounded-2xl mb-6 object-cover" />
      )}

      <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{post.content}</p>

      {post.tags?.length > 0 && (
        <div className="flex gap-1.5 flex-wrap mt-8">
          {post.tags.map((tag) => (
            <span key={tag} className="text-[11px] font-medium bg-slate-100 text-slate-600 rounded-full px-2.5 py-1">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <CommentSection postId={postId} />
    </article>
  )
}
