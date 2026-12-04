import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyPosts } from '../../api/posts'
import PostCard from '../../components/PostCard'
import CardSkeleton from '../../components/CardSkeleton'
import EmptyState from '../../components/EmptyState'
import { DocumentIcon } from '../../components/icons'

export default function MyPostsPage() {
  const [pageData, setPageData] = useState(null)
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    getMyPosts({ page })
      .then(setPageData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [page])

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">내가 쓴 글</h1>

      {error && <p className="text-rose-500 text-sm">{error}</p>}

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <CardSkeleton count={3} />
        </div>
      )}

      {!loading && pageData && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pageData.content.map((post) => (
              <PostCard key={post.postId} post={post} />
            ))}
            {pageData.content.length === 0 && (
              <EmptyState
                icon={<DocumentIcon className="w-9 h-9" />}
                title="아직 쓴 글이 없어요"
                description="첫 번째 이야기를 남겨보세요."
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
