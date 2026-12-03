// 닉네임 이니셜 기반 원형 아바타. 이름마다 색이 고정되도록 해시로 팔레트를 고른다.
const PALETTE = [
  'bg-indigo-100 text-indigo-600',
  'bg-rose-100 text-rose-600',
  'bg-amber-100 text-amber-700',
  'bg-emerald-100 text-emerald-700',
  'bg-sky-100 text-sky-600',
  'bg-fuchsia-100 text-fuchsia-600',
  'bg-teal-100 text-teal-700',
]

function colorFor(name) {
  if (!name) return PALETTE[0]
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return PALETTE[Math.abs(hash) % PALETTE.length]
}

const SIZES = {
  sm: 'w-6 h-6 text-[11px]',
  md: 'w-8 h-8 text-xs',
  lg: 'w-11 h-11 text-sm',
}

export default function Avatar({ name, size = 'md', className = '' }) {
  const initial = name?.trim()?.[0] ?? '?'
  return (
    <div
      className={`shrink-0 rounded-full flex items-center justify-center font-bold ${colorFor(name)} ${SIZES[size]} ${className}`}
      aria-hidden="true"
    >
      {initial}
    </div>
  )
}
