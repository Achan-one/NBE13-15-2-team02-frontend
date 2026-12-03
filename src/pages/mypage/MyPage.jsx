import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { withdraw } from '../../api/members'

export default function MyPage() {
  const { member, refresh, logout } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState(null)

  async function handleWithdraw() {
    if (!window.confirm('정말 탈퇴하시겠어요? 되돌릴 수 없습니다.')) return
    try {
      await withdraw()
      await logout()
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  if (!member) return null

  return (
    <section className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">마이페이지</h1>

      <div className="bg-white border border-slate-100 rounded-2xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-lg font-bold text-slate-900">{member.nickname}</div>
            <div className="text-sm text-slate-400">{member.loginId}</div>
          </div>
          <Link
            to="/mypage/edit"
            className="text-sm font-semibold text-brand-600 bg-brand-50 rounded-lg px-4 py-2"
          >
            정보 수정
          </Link>
        </div>
        <Link to="/mypage/preferred-tags" className="text-sm text-slate-500 hover:text-brand-600">
          선호 태그 설정하기 →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <Link to="/community/my" className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md transition">
          <div className="font-semibold text-slate-900 mb-1">내가 쓴 글</div>
          <div className="text-xs text-slate-400">커뮤니티에 쓴 글 보기</div>
        </Link>
        <Link to="/adoption/my-cats" className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md transition">
          <div className="font-semibold text-slate-900 mb-1">내 고양이</div>
          <div className="text-xs text-slate-400">내가 등록한 고양이 관리</div>
        </Link>
        <Link to="/adoption/my-requests" className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md transition">
          <div className="font-semibold text-slate-900 mb-1">보낸 입양 신청</div>
          <div className="text-xs text-slate-400">내가 신청한 입양 현황</div>
        </Link>
        <Link to="/adoption/received-requests" className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md transition">
          <div className="font-semibold text-slate-900 mb-1">받은 입양 신청</div>
          <div className="text-xs text-slate-400">내 고양이에 온 신청 관리</div>
        </Link>
      </div>

      {error && <p className="text-sm text-rose-500 mb-4">{error}</p>}

      <button onClick={handleWithdraw} className="text-sm text-slate-400 hover:text-rose-500">
        회원 탈퇴
      </button>
    </section>
  )
}
