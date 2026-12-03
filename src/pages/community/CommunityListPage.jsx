import { useEffect, useState } from 'react'
import { getPosts } from '../../api/posts'
import PostCard from '../../components/PostCard'
import { CATEGORY_LABEL } from '../../utils/postCategory'

const CATEGORIES = [null, 'DAILY', 'STRAY', 'INFO', 'ADOPTION', 'LOST']

export default function CommunityListPage() {
  const [category, setCategory] = useState(null)
  const [page, setPage] = useState(0)
  const [pageData, setPageData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    getPosts({ category, page, size: 12 })
      .then(setPageData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [category, page])

  function handleCategoryChange(next) {
    setCategory(next)
    setPage(0)
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">커뮤니티</h1>
        <p className="text-slate-400 text-sm mt-1">집사들의 이야기를 자유롭게 나눠보세요</p>
      </div>

      <div className="flex gap-2 mb-8 flex-wrap">
        {CATEGORIES.map((c) => (
          <button
            key={c ?? 'ALL'}
            onClick={() => handleCategoryChange(c)}
            className={`text-sm font-semibold rounded-full px-4 py-2 transition ${
              category === c
                ? 'bg-brand-600 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            {c ? CATEGORY_LABEL[c] : '전체'}
          </button>
        ))}
      </div>

      {loading && <p className="text-slate-400 text-sm">불러오는 중...</p>}
      {error && <p className="text-rose-500 text-sm">{error}</p>}

      {!loading && !error && pageData && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pageData.content.map((post) => (
              <PostCard key={post.postId} post={post} />
            ))}
            {pageData.content.length === 0 && (
              <p className="text-slate-400 text-sm col-span-full">해당하는 글이 없어요.</p>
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
