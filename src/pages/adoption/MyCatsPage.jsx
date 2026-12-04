import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyCats } from '../../api/cats'
import CatCard from '../../components/CatCard'
import CardSkeleton from '../../components/CardSkeleton'
import EmptyState from '../../components/EmptyState'
import { PawIcon } from '../../components/icons'

export default function MyCatsPage() {
  const [pageData, setPageData] = useState(null)
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    getMyCats({ page })
      .then(setPageData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [page])

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">내 고양이</h1>

      {error && <p className="text-rose-500 text-sm">{error}</p>}

      {loading && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          <CardSkeleton count={4} />
        </div>
      )}

      {!loading && pageData && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {pageData.content.map((cat) => (
              <CatCard key={cat.catId} cat={cat} />
            ))}
            {pageData.content.length === 0 && (
              <EmptyState
                icon={<PawIcon className="w-9 h-9" />}
                title="아직 등록한 고양이가 없어요"
                description="새 가족을 찾아줄 고양이를 등록해보세요."
                action={
                  <Link
                    to="/adoption/new"
                    className="inline-block bg-adopt-600 hover:bg-adopt-700 text-white font-semibold rounded-lg px-5 py-2.5 text-sm transition"
                  >
                    고양이 등록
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
                      ? 'bg-adopt-600 text-white'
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
