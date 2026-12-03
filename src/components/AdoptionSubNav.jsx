import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AdoptionSubNav() {
  const { member } = useAuth()

  return (
    <div className="border-b border-adopt-100 bg-adopt-50/40">
      <div className="max-w-6xl mx-auto px-6 h-12 flex items-center justify-between text-sm">
        <div className="flex items-center gap-6 text-slate-500">
          <Link to="/adoption" className="hover:text-adopt-700 font-medium">
            고양이 목록
          </Link>
          <Link to="/adoption/recommendations" className="hover:text-adopt-700 font-medium">
            추천
          </Link>
          {member && (
            <>
              <Link to="/adoption/my-cats" className="hover:text-adopt-700 font-medium">
                내 고양이
              </Link>
              <Link to="/adoption/my-requests" className="hover:text-adopt-700 font-medium">
                보낸 신청
              </Link>
              <Link to="/adoption/received-requests" className="hover:text-adopt-700 font-medium">
                받은 신청
              </Link>
            </>
          )}
        </div>
        {member && (
          <Link
            to="/adoption/new"
            className="bg-adopt-600 hover:bg-adopt-700 text-white font-semibold rounded-lg px-3 py-1.5 text-xs transition"
          >
            고양이 등록
          </Link>
        )}
      </div>
    </div>
  )
}
