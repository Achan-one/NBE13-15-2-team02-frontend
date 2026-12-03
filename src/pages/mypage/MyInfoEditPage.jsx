import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { updateMyInfo } from '../../api/members'

export default function MyInfoEditPage() {
  const { member, refresh } = useAuth()
  const navigate = useNavigate()
  const [nickname, setNickname] = useState(member?.nickname ?? '')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [error, setError] = useState(null)
  const [message, setMessage] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setMessage(null)
    setSubmitting(true)
    try {
      const body = {}
      if (nickname !== member.nickname) body.nickname = nickname
      if (newPassword) {
        body.currentPassword = currentPassword
        body.newPassword = newPassword
      }
      await updateMyInfo(body)
      await refresh()
      setMessage('수정되었습니다.')
      setCurrentPassword('')
      setNewPassword('')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (!member) return null

  return (
    <section className="max-w-sm mx-auto px-6 py-16">
      <h1 className="text-2xl font-bold text-slate-900 mb-8 text-center">내 정보 수정</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">닉네임</label>
          <input
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <hr className="border-slate-100" />

        <p className="text-xs text-slate-400">비밀번호를 바꾸려면 아래 두 칸을 모두 입력하세요.</p>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">현재 비밀번호</label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">새 비밀번호</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        {error && <p className="text-sm text-rose-500">{error}</p>}
        {message && <p className="text-sm text-emerald-600">{message}</p>}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => navigate('/mypage')}
            className="flex-1 bg-white border border-slate-200 text-slate-600 font-semibold rounded-lg py-2.5 transition"
          >
            돌아가기
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-semibold rounded-lg py-2.5 transition"
          >
            {submitting ? '저장 중...' : '저장'}
          </button>
        </div>
      </form>
    </section>
  )
}
