import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyAdoptions, cancelAdoption } from '../../api/adoptions'
import { REQUEST_STATUS_LABEL, REQUEST_STATUS_COLOR } from '../../utils/catLabels'
import { formatRelativeTime } from '../../utils/postCategory'
import { PageSpinner } from '../../components/Spinner'
import EmptyState from '../../components/EmptyState'
import { OutboxIcon } from '../../components/icons'

export default function MyAdoptionRequestsPage() {
  const [pageData, setPageData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [error, setError] = useState(null)

  function load() {
    setLoading(true)
    getMyAdoptions({ page })
      .then(setPageData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(load, [page])

  async function handleCancel(adoptionId) {
    if (!window.confirm('신청을 취소할까요?')) return
    try {
      await cancelAdoption(adoptionId)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">보낸 입양 신청</h1>

      {error && <p className="text-rose-500 text-sm mb-4">{error}</p>}
      {loading && <PageSpinner label="보낸 신청을 불러오는 중이에요" />}

      {!loading && pageData && (
        <div className="space-y-3">
          {pageData.content.map((req) => (
            <div
              key={req.adoptionId}
              className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center justify-between transition hover:border-adopt-200 hover:shadow-md hover:shadow-adopt-100/40"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Link to={`/adoption/${req.catId}`} className="font-bold text-slate-900 hover:text-adopt-700 transition">
                    {req.catName}
                  </Link>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-semibold rounded-full px-2 py-0.5 ${REQUEST_STATUS_COLOR[req.status]}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
                    {REQUEST_STATUS_LABEL[req.status]}
                  </span>
                  <Link to={`/adoption/requests/${req.adoptionId}`} className="text-xs text-slate-300 hover:text-slate-500 transition">
                    상세
                  </Link>
                </div>
                <p className="text-sm text-slate-500">{req.message}</p>
                <p className="text-xs text-slate-400 mt-1">{formatRelativeTime(req.createdAt)}</p>
              </div>
              {(req.status === 'REQUESTED' || req.status === 'APPROVED') && (
                <button
                  onClick={() => handleCancel(req.adoptionId)}
                  className="shrink-0 text-sm text-slate-400 hover:text-rose-500 font-semibold transition"
                >
                  취소
                </button>
              )}
            </div>
          ))}
          {pageData.content.length === 0 && (
            <EmptyState icon={<OutboxIcon className="w-9 h-9" />} title="보낸 신청이 없어요" description="마음에 드는 고양이를 찾아 입양을 신청해보세요." />
          )}

          {pageData.totalPages > 1 && (
            <div className="flex justify-center gap-2 pt-6">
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
        </div>
      )}
    </section>
  )
}
