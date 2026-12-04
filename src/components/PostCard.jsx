import { Link } from 'react-router-dom'
import Avatar from './Avatar'
import { CATEGORY_LABEL, CATEGORY_COLOR, CATEGORY_ICON, formatRelativeTime } from '../utils/postCategory'
import { DocumentIcon } from './icons'

export default function PostCard({ post }) {
  const CategoryIcon = CATEGORY_ICON[post.category] ?? DocumentIcon

  return (
    <Link
      to={`/community/${post.postId}`}
      className="group block bg-white rounded-2xl border border-slate-100 p-5 transition hover:border-brand-200 hover:shadow-lg hover:shadow-slate-200/60 hover:-translate-y-0.5"
    >
      <div className="flex items-center justify-between mb-3">
        <span
          className={`inline-flex items-center gap-1 text-[11px] font-semibold rounded-full px-2.5 py-1 ${CATEGORY_COLOR[post.category] ?? 'bg-slate-100 text-slate-600'}`}
        >
          <CategoryIcon className="w-3 h-3" />
          {CATEGORY_LABEL[post.category] ?? post.category}
        </span>
        <span className="text-xs text-slate-400">{formatRelativeTime(post.createdAt)}</span>
      </div>

      <h3 className="font-bold text-slate-900 mb-2 line-clamp-2 leading-snug group-hover:text-brand-700 transition-colors">
        {post.title}
      </h3>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2 min-w-0">
          <Avatar name={post.nickname} size="sm" />
          <span className="text-xs text-slate-500 truncate">{post.nickname}</span>
        </div>
        <span className="flex items-center gap-1 text-xs text-rose-400 shrink-0 ml-2">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 20.5C12 20.5 3 14 3 8.5 3 4.5 7 3 9.5 4.5 11 5.4 12 7 12 7.5 12 7 13 5.4 14.5 4.5 17 3 21 4.5 21 8.5 21 14 12 20.5 12 20.5Z" />
          </svg>
          {post.likeCount}
        </span>
      </div>
    </Link>
  )
}
