import { Link } from 'react-router-dom'
import { SearchIcon } from '../components/icons'

export default function NotFoundPage() {
  return (
    <section className="max-w-md mx-auto px-6 py-24 text-center">
      <div className="flex justify-center text-slate-300 mb-5">
        <SearchIcon className="w-16 h-16" />
      </div>
      <h1 className="text-xl font-bold text-slate-900 mb-2">페이지를 찾을 수 없어요</h1>
      <p className="text-sm text-slate-400 mb-8">주소가 바뀌었거나 삭제된 페이지인 것 같아요.</p>
      <Link
        to="/"
        className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl px-6 py-3 text-sm transition"
      >
        홈으로 돌아가기
      </Link>
    </section>
  )
}
