import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CAT_TYPE_LABEL, ADOPTION_STATUS_LABEL, ADOPTION_STATUS_COLOR } from '../utils/catLabels'
import { UnknownIcon } from './icons'

export default function CatCard({ cat }) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <Link
      to={`/adoption/${cat.catId}`}
      className="group block bg-white rounded-2xl border border-adopt-100 overflow-hidden transition hover:border-adopt-300 hover:shadow-lg hover:shadow-adopt-100/60 hover:-translate-y-0.5"
    >
      <div className="relative aspect-square bg-gradient-to-br from-adopt-100 to-adopt-50 flex items-center justify-center text-adopt-300 overflow-hidden">
        {cat.imageUrl && !imgFailed ? (
          <img
            src={cat.imageUrl}
            alt={cat.name}
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <UnknownIcon className="w-14 h-14 transition-transform duration-300 group-hover:scale-110" />
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <span className="font-bold text-slate-900 group-hover:text-adopt-700 transition-colors">{cat.name}</span>
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-semibold rounded-full px-2 py-0.5 ${ADOPTION_STATUS_COLOR[cat.adoptionStatus]}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
            {ADOPTION_STATUS_LABEL[cat.adoptionStatus]}
          </span>
        </div>
        <div className="text-xs text-slate-400 mb-2">
          {CAT_TYPE_LABEL[cat.type]} · {cat.age != null ? `${cat.age}살` : '나이 모름'}
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {(cat.tags ?? []).slice(0, 3).map((tag) => (
            <span key={tag.tagId} className="text-[11px] bg-adopt-50 text-adopt-700 rounded-full px-2 py-0.5">
              #{tag.name}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
