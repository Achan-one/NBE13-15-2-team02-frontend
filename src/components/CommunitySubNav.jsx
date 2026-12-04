import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function CommunitySubNav() {
  const { member } = useAuth()
  const location = useLocation()

  // 게시판에서 카테고리를 걸러 보고 있었다면, 글쓰기도 그 카테고리를 이어받는다.
  const currentCategory = new URLSearchParams(location.search).get('category')
  const writeTo = currentCategory ? `/community/new?category=${currentCategory}` : '/community/new'

  return (
    <div className="border-b border-slate-100 bg-white">
      <div className="max-w-6xl mx-auto px-6 h-12 flex items-center justify-between text-sm">
        <div className="flex items-center gap-6 text-slate-500">
          <Link to="/community" className="hover:text-brand-600 font-medium">
            게시판
          </Link>
          {member && (
            <Link to="/community/my" className="hover:text-brand-600 font-medium">
              내가 쓴 글
            </Link>
          )}
        </div>
        {member && (
          <Link
            to={writeTo}
            className="bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-lg px-3 py-1.5 text-xs transition"
          >
            글쓰기
          </Link>
        )}
      </div>
    </div>
  )
}
