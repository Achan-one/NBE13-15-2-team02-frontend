import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signup } from '../../api/auth'

export default function SignupPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ loginId: '', password: '', nickname: '' })
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  function update(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      await signup(form)
      navigate('/login', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="max-w-sm mx-auto px-6 py-16">
      <h1 className="text-2xl font-bold text-slate-900 mb-8 text-center">회원가입</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">아이디</label>
          <input
            value={form.loginId}
            onChange={update('loginId')}
            placeholder="영문 소문자, 숫자, _ 로 4~20자"
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">비밀번호</label>
          <input
            type="password"
            value={form.password}
            onChange={update('password')}
            placeholder="영문·숫자·특수문자, 8~72자"
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">닉네임</label>
          <input
            value={form.nickname}
            onChange={update('nickname')}
            placeholder="2~20자"
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            required
          />
        </div>

        {error && <p className="text-sm text-rose-500">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-semibold rounded-lg py-2.5 transition"
        >
          {submitting ? '가입하는 중...' : '회원가입'}
        </button>
      </form>

      <p className="text-sm text-slate-400 text-center mt-6">
        이미 계정이 있으신가요?{' '}
        <Link to="/login" className="text-brand-600 font-semibold">
          로그인
        </Link>
      </p>
    </section>
  )
}
