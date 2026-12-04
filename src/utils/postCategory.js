import { SunIcon, PawIcon, LightbulbIcon, HomeIcon, PinIcon } from '../components/icons'

export const CATEGORY_LABEL = {
  DAILY: '일상',
  STRAY: '길고양이',
  INFO: '정보',
  ADOPTION: '입양',
  LOST: '분실',
}

// 컴포넌트 참조를 담아 둔다. 쓸 때 <Icon className="..." />처럼 태그로 렌더링한다.
export const CATEGORY_ICON = {
  DAILY: SunIcon,
  STRAY: PawIcon,
  INFO: LightbulbIcon,
  ADOPTION: HomeIcon,
  LOST: PinIcon,
}

export const CATEGORY_COLOR = {
  DAILY: 'bg-brand-50 text-brand-700',
  STRAY: 'bg-amber-50 text-amber-700',
  INFO: 'bg-emerald-50 text-emerald-700',
  ADOPTION: 'bg-rose-50 text-rose-700',
  LOST: 'bg-slate-100 text-slate-600',
}

export const CATEGORY_RING = {
  DAILY: 'ring-brand-100',
  STRAY: 'ring-amber-100',
  INFO: 'ring-emerald-100',
  ADOPTION: 'ring-rose-100',
  LOST: 'ring-slate-200',
}

export function formatDate(isoString) {
  if (!isoString) return ''
  const date = new Date(isoString)
  return date.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' })
}

// 커뮤니티다운 "3시간 전" 표시. 일주일이 넘으면 그냥 날짜로 보여준다.
export function formatRelativeTime(isoString) {
  if (!isoString) return ''
  const date = new Date(isoString)
  const diffMs = Date.now() - date.getTime()
  const diffSec = Math.floor(diffMs / 1000)

  if (diffSec < 60) return '방금 전'
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin}분 전`
  const diffHour = Math.floor(diffMin / 60)
  if (diffHour < 24) return `${diffHour}시간 전`
  const diffDay = Math.floor(diffHour / 24)
  if (diffDay < 7) return `${diffDay}일 전`
  return formatDate(isoString)
}
