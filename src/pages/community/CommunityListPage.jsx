import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getPosts } from '../../api/posts'
import PostCard from '../../components/PostCard'
import CardSkeleton from '../../components/CardSkeleton'
import EmptyState from '../../components/EmptyState'
import { CATEGORY_LABEL, CATEGORY_ICON } from '../../utils/postCategory'
import { SearchIcon } from '../../components/icons'

const CATEGORIES = [null, 'DAILY', 'STRAY', 'INFO', 'ADOPTION', 'LOST']

export default function CommunityListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category')
  const [category, setCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : null,
  )
  const [keyword, setKeyword] = useState('')
  const [sort, setSort] = useState('latest')
  const [page, setPage] = useState(0)
  const [pageData, setPageData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    getPosts({ category, keyword: keyword || undefined, sort, page, size: 12 })
      .then(setPageData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [category, keyword, sort, page])

  function handleCategoryChange(next) {
    setCategory(next)
    setPage(0)
    // 글쓰기 버튼이 지금 보고 있는 카테고리를 그대로 이어받을 수 있도록 URL에도 반영한다.
    setSearchParams(next ? { category: next } : {}, { replace: true })
  }

  const hasFilter = Boolean(category || keyword)

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">커뮤니티</h1>
        <p className="text-slate-400 text-sm mt-1">집사들의 이야기를 자유롭게 나눠보세요</p>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {CATEGORIES.map((c) => {
          const CategoryIcon = c ? CATEGORY_ICON[c] : null
          return (
            <button
              key={c ?? 'ALL'}
              onClick={() => handleCategoryChange(c)}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold rounded-full px-4 py-2 transition ${
                category === c
                  ? 'bg-brand-600 text-white shadow-sm shadow-brand-600/30'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-200 hover:text-brand-700'
              }`}
            >
              {CategoryIcon && <CategoryIcon className="w-3.5 h-3.5" />}
              {c ? CATEGORY_LABEL[c] : '전체'}
            </button>
          )
        })}
      </div>

      <div className="flex gap-2 mb-8">
        <div className="relative flex-1">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value)
              setPage(0)
            }}
            placeholder="제목·내용 검색"
            className="w-full rounded-full border border-slate-200 pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-100 focus:border-brand-300 transition"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value)
            setPage(0)
          }}
          className="rounded-full border border-slate-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-100"
        >
          <option value="latest">최신순</option>
          <option value="likes">좋아요순</option>
        </select>
      </div>

      {error && <p className="text-rose-500 text-sm">{error}</p>}

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <CardSkeleton count={6} />
        </div>
      )}

      {!loading && !error && pageData && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pageData.content.map((post) => (
              <PostCard key={post.postId} post={post} />
            ))}
            {pageData.content.length === 0 && hasFilter && (
              <EmptyState
                icon={<SearchIcon className="w-9 h-9" />}
                title="조건에 맞는 글이 없어요"
                description="다른 카테고리나 검색어로 다시 찾아보세요."
              />
            )}
            {pageData.content.length === 0 && !hasFilter && (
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

          {pageData.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-10">
              {Array.from({ length: pageData.totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className={`w-9 h-9 rounded-lg text-sm font-semibold transition ${
                    i === pageData.page
                      ? 'bg-brand-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}
