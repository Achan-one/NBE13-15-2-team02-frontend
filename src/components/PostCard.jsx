import { Link } from 'react-router-dom'
import { CATEGORY_LABEL, CATEGORY_COLOR, formatDate } from '../utils/postCategory'

export default function PostCard({ post }) {
  return (
    <Link
      to={`/community/${post.postId}`}
      className="block bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-xl hover:-translate-y-1 transition"
    >
      <div className="flex items-center justify-between mb-3">
        <span className={`text-[11px] font-semibold rounded-full px-2 py-0.5 ${CATEGORY_COLOR[post.category] ?? 'bg-slate-100 text-slate-600'}`}>
          {CATEGORY_LABEL[post.category] ?? post.category}
        </span>
        <span className="text-xs text-slate-400">{formatDate(post.createdAt)}</span>
      </div>
      <h3 className="font-bold text-slate-900 mb-2 line-clamp-1">{post.title}</h3>
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>{post.nickname}</span>
        <span className="flex items-center gap-1">♥ {post.likeCount}</span>
      </div>
    </Link>
  )
}
