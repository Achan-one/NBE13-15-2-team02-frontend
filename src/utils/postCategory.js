export const CATEGORY_LABEL = {
  DAILY: '일상',
  STRAY: '길고양이',
  INFO: '정보',
  ADOPTION: '입양',
  LOST: '분실',
}

export const CATEGORY_COLOR = {
  DAILY: 'bg-brand-50 text-brand-700',
  STRAY: 'bg-amber-50 text-amber-700',
  INFO: 'bg-emerald-50 text-emerald-700',
  ADOPTION: 'bg-rose-50 text-rose-700',
  LOST: 'bg-slate-100 text-slate-600',
}

export function formatDate(isoString) {
  if (!isoString) return ''
  const date = new Date(isoString)
  return date.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' })
}
