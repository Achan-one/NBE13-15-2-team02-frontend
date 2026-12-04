import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Avatar from './Avatar'
import { PawIcon } from './icons'

const navItems = [
  { to: '/', label: '홈', end: true },
  { to: '/community', label: '커뮤니티' },
  { to: '/adoption', label: '입양' },
]

export default function Navbar() {
  const { member, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  async function handleLogout() {
    await logout()
    setMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
          <div className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center">
            <PawIcon className="w-4 h-4" />
          </div>
          <span className="font-bold text-lg tracking-tight">네코리</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? 'text-brand-600 font-semibold' : 'hover:text-slate-900 transition'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {member ? (
            <>
              <Link to="/mypage" className="flex items-center gap-2 text-sm font-medium text-slate-600 px-2 py-1.5 hover:text-slate-900 transition">
                <Avatar name={member.nickname} size="sm" />
                {member.nickname}님
              </Link>
              <button
                onClick={handleLogout}
                className="text-sm font-semibold text-white bg-slate-700 hover:bg-slate-800 rounded-lg px-4 py-2 transition"
              >
                로그아웃
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-slate-600 px-3 py-2">
                로그인
              </Link>
              <Link
                to="/signup"
                className="text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg px-4 py-2 transition"
              >
                회원가입
              </Link>
            </>
          )}
        </div>

        {/* 모바일 햄버거 버튼 */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden w-9 h-9 flex items-center justify-center text-slate-600"
          aria-label="메뉴 열기"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* 모바일 메뉴 패널 */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-6 py-4 space-y-3 animate-fade-in-up">
          <nav className="flex flex-col gap-1 text-sm font-medium text-slate-600">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-2 py-2 rounded-lg ${isActive ? 'text-brand-600 font-semibold bg-brand-50' : 'hover:bg-slate-50'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="border-t border-slate-100 pt-3 flex flex-col gap-2">
            {member ? (
              <>
                <Link
                  to="/mypage"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 text-sm font-medium text-slate-600 px-2 py-2"
                >
                  <Avatar name={member.nickname} size="sm" />
                  {member.nickname}님
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-sm font-semibold text-white bg-slate-700 rounded-lg px-4 py-2.5"
                >
                  로그아웃
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-center"
                >
                  로그인
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 text-sm font-semibold text-white bg-brand-600 rounded-lg px-4 py-2.5 text-center"
                >
                  회원가입
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
