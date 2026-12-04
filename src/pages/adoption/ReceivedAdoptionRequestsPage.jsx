import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getReceivedAdoptions, approveAdoption, rejectAdoption, completeAdoption } from '../../api/adoptions'
import { REQUEST_STATUS_LABEL, REQUEST_STATUS_COLOR } from '../../utils/catLabels'
import { formatRelativeTime } from '../../utils/postCategory'
import { PageSpinner } from '../../components/Spinner'
import EmptyState from '../../components/EmptyState'
import Avatar from '../../components/Avatar'
import { InboxIcon } from '../../components/icons'

export default function ReceivedAdoptionRequestsPage() {
  const [pageData, setPageData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [error, setError] = useState(null)

  function load() {
    setLoading(true)
    getReceivedAdoptions({ page })
      .then(setPageData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(load, [page])

  async function handleAction(action, adoptionId) {
    try {
      await action(adoptionId)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">받은 입양 신청</h1>

      {error && <p className="text-rose-500 text-sm mb-4">{error}</p>}
      {loading && <PageSpinner label="받은 신청을 불러오는 중이에요" />}

      {!loading && pageData && (
        <div className="space-y-3">
          {pageData.content.map((req) => (
            <div
              key={req.adoptionId}
              className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center justify-between gap-4 transition hover:border-adopt-200 hover:shadow-md hover:shadow-adopt-100/40"
            >
              <div className="flex items-start gap-3 min-w-0">
                <Avatar name={req.applicantNickname} className="mt-0.5" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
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
                  <p className="text-sm text-slate-500">
                    <span className="font-medium text-slate-600">{req.applicantNickname}</span> · {req.message}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{formatRelativeTime(req.createdAt)}</p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                {req.status === 'REQUESTED' && (
                  <>
                    <button
                      onClick={() => handleAction(approveAdoption, req.adoptionId)}
                      className="text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-full px-3 py-1.5 transition"
                    >
                      승인
                    </button>
                    <button
                      onClick={() => handleAction(rejectAdoption, req.adoptionId)}
                      className="text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-full px-3 py-1.5 transition"
                    >
                      거절
                    </button>
                  </>
                )}
                {req.status === 'APPROVED' && (
                  <>
                    <button
                      onClick={() => handleAction(completeAdoption, req.adoptionId)}
                      className="text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-full px-3 py-1.5 transition"
                    >
                      입양 완료
                    </button>
                    <button
                      onClick={() => handleAction(rejectAdoption, req.adoptionId)}
                      className="text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-full px-3 py-1.5 transition"
                    >
                      거절
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
          {pageData.content.length === 0 && (
            <EmptyState icon={<InboxIcon className="w-9 h-9" />} title="받은 신청이 없어요" description="고양이를 등록하고 공고를 열면 신청을 받을 수 있어요." />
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
