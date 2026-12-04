import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPosts } from '../api/posts'
import PostCard from '../components/PostCard'
import CardSkeleton from '../components/CardSkeleton'
import EmptyState from '../components/EmptyState'
import { CATEGORY_LABEL, CATEGORY_ICON } from '../utils/postCategory'
import { HeartIcon } from '../components/icons'

const CATEGORY_KEYS = Object.keys(CATEGORY_LABEL)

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
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[640px] h-[640px] rounded-full bg-gradient-to-br from-brand-100 via-brand-50 to-transparent opacity-70 blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-14 text-center">
          <span className="inline-block text-xs font-semibold text-brand-700 bg-brand-50 rounded-full px-3 py-1 mb-5">
            고양이 커뮤니티 · 입양 서비스
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-slate-900 break-keep">
            고양이를 좋아하는 사람들의 <span className="text-brand-600">이야기</span>
          </h1>
          <p className="mt-5 text-slate-500 text-base leading-relaxed">
            일상, 정보, 길고양이 소식까지 — 집사들과 자유롭게 나눠보세요.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link
              to="/community"
              className="w-full sm:w-auto text-center bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl px-6 py-3.5 transition shadow-lg shadow-brand-600/20"
            >
              커뮤니티 둘러보기
            </Link>
            <Link
              to="/adoption"
              className="w-full sm:w-auto text-center bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold rounded-xl px-6 py-3.5 transition"
            >
              입양 가능한 고양이 보기
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-2 justify-center">
            {CATEGORY_KEYS.map((c) => {
              const CategoryIcon = CATEGORY_ICON[c]
              return (
                <Link
                  key={c}
                  to={`/community?category=${c}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-white border border-slate-100 rounded-full px-3 py-1.5 hover:border-brand-200 hover:text-brand-700 transition"
                >
                  <CategoryIcon className="w-3 h-3" />
                  {CATEGORY_LABEL[c]}
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Community preview (main feature) */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">최신 이야기</h2>
            <p className="text-slate-400 text-sm mt-1">커뮤니티에 새로 올라온 글이에요</p>
          </div>
          <Link to="/community" className="text-brand-600 text-sm font-semibold hover:text-brand-700 transition">
            전체 보기 →
          </Link>
        </div>

        {error && <p className="text-rose-500 text-sm">{error}</p>}

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <CardSkeleton count={3} />
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {posts.map((post) => (
              <PostCard key={post.postId} post={post} />
            ))}
            {posts.length === 0 && (
              <EmptyState
                title="아직 올라온 글이 없어요"
                description="첫 번째 이야기를 남겨보는 건 어떨까요?"
                action={
                  <Link
                    to="/community/new"
                    className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-lg px-5 py-2.5 text-sm transition"
                  >
                    글쓰기
                  </Link>
                }
              />
            )}
          </div>
        )}
      </section>

      {/* Adoption teaser (secondary feature) */}
      <section className="max-w-6xl mx-auto px-6 py-10 mb-10">
        <div className="bg-gradient-to-r from-adopt-50 to-white border border-adopt-100 rounded-2xl p-8 flex items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-white items-center justify-center text-adopt-400 shadow-sm">
              <HeartIcon className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">새 가족을 찾고 있는 고양이들도 있어요</h3>
              <p className="text-sm text-slate-500">취향에 맞는 고양이를 추천받아보세요.</p>
            </div>
          </div>
          <Link
            to="/adoption"
            className="shrink-0 bg-white border border-adopt-200 hover:border-adopt-300 hover:text-adopt-700 text-slate-700 font-semibold rounded-xl px-5 py-2.5 transition"
          >
            입양 보기
          </Link>
        </div>
      </section>
    </>
  )
}
