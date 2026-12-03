import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPosts } from '../api/posts'
import PostCard from '../components/PostCard'

export default function HomePage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getPosts({ sort: 'latest', size: 6 })
      .then((data) => setPosts(data.content))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <span className="inline-block text-xs font-semibold text-brand-700 bg-brand-50 rounded-full px-3 py-1 mb-5">
          고양이 커뮤니티 · 입양 서비스
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-slate-900">
          고양이를 좋아하는 사람들의 <span className="text-brand-600">이야기</span>
        </h1>
        <p className="mt-5 text-slate-500 text-base leading-relaxed">
          일상, 정보, 길고양이 소식까지 — 집사들과 자유롭게 나눠보세요.
        </p>
        <div className="mt-8 flex gap-3 justify-center">
          <Link
            to="/community"
            className="bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl px-6 py-3.5 transition shadow-lg shadow-brand-600/20"
          >
            커뮤니티 둘러보기
          </Link>
          <Link
            to="/adoption"
            className="bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold rounded-xl px-6 py-3.5 transition"
          >
            입양 가능한 고양이 보기
          </Link>
        </div>
      </section>

      {/* Community preview (main feature) */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">최신 이야기</h2>
            <p className="text-slate-400 text-sm mt-1">커뮤니티에 새로 올라온 글이에요</p>
          </div>
          <Link to="/community" className="text-brand-600 text-sm font-semibold">
            전체 보기 →
          </Link>
        </div>

        {loading && <p className="text-slate-400 text-sm">불러오는 중...</p>}
        {error && <p className="text-rose-500 text-sm">{error}</p>}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {posts.map((post) => (
              <PostCard key={post.postId} post={post} />
            ))}
            {posts.length === 0 && (
              <p className="text-slate-400 text-sm col-span-full">아직 등록된 글이 없어요.</p>
            )}
          </div>
        )}
      </section>

      {/* Adoption teaser (secondary feature) */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="bg-white border border-slate-100 rounded-2xl p-8 flex items-center justify-between gap-6">
          <div>
            <h3 className="font-bold text-slate-900 mb-1">새 가족을 찾고 있는 고양이들도 있어요</h3>
            <p className="text-sm text-slate-500">취향에 맞는 고양이를 추천받아보세요.</p>
          </div>
          <Link
            to="/adoption"
            className="shrink-0 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold rounded-xl px-5 py-2.5 transition"
          >
            입양 보기
          </Link>
        </div>
      </section>
    </>
  )
}
