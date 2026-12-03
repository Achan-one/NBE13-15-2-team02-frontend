import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: '홈', end: true },
  { to: '/community', label: '커뮤니티' },
  { to: '/adoption', label: '입양' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center text-lg">
            🐾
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

        <div className="flex items-center gap-3">
          <button className="text-sm font-medium text-slate-600 px-3 py-2">로그인</button>
          <button className="text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg px-4 py-2 transition">
            회원가입
          </button>
        </div>
      </div>
    </header>
  )
}
