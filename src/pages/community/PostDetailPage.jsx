import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getPost } from '../../api/posts'
import { CATEGORY_LABEL, CATEGORY_COLOR, formatDate } from '../../utils/postCategory'

export default function PostDetailPage() {
  const { postId } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    getPost(postId)
      .then(setPost)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [postId])

  if (loading) {
    return <p className="max-w-3xl mx-auto px-6 py-16 text-slate-400 text-sm">불러오는 중...</p>
  }

  if (error) {
    return <p className="max-w-3xl mx-auto px-6 py-16 text-rose-500 text-sm">{error}</p>
  }

  if (!post) return null

  return (
    <article className="max-w-3xl mx-auto px-6 py-12">
      <Link to="/community" className="text-sm text-slate-400 hover:text-slate-600">
        ← 목록으로
      </Link>

      <div className="mt-6 mb-2 flex items-center gap-2">
        <span className={`text-[11px] font-semibold rounded-full px-2 py-0.5 ${CATEGORY_COLOR[post.category] ?? 'bg-slate-100 text-slate-600'}`}>
          {CATEGORY_LABEL[post.category] ?? post.category}
        </span>
        <span className="text-xs text-slate-400">{formatDate(post.createdAt)}</span>
      </div>

      <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4">{post.title}</h1>

      <div className="flex items-center justify-between text-sm text-slate-500 border-b border-slate-100 pb-5 mb-6">
        <span>{post.nickname}</span>
        <span className="flex items-center gap-1">♥ {post.likeCount}</span>
      </div>

      {post.imageUrl && (
        <img src={post.imageUrl} alt={post.title} className="w-full rounded-2xl mb-6 object-cover" />
      )}

      <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{post.content}</p>

      {post.tags?.length > 0 && (
        <div className="flex gap-1.5 flex-wrap mt-8">
          {post.tags.map((tag) => (
            <span key={tag} className="text-[11px] bg-slate-100 text-slate-600 rounded-full px-2 py-0.5">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  )
}
