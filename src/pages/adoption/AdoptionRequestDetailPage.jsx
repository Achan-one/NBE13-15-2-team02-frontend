import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getAdoption, approveAdoption, rejectAdoption, completeAdoption, cancelAdoption } from '../../api/adoptions'
import { PageSpinner } from '../../components/Spinner'
import { useAuth } from '../../context/AuthContext'
import { REQUEST_STATUS_LABEL, REQUEST_STATUS_COLOR } from '../../utils/catLabels'
import { formatDate } from '../../utils/postCategory'

export default function AdoptionRequestDetailPage() {
  const { adoptionId } = useParams()
  const navigate = useNavigate()
  const { member } = useAuth()
  const [request, setRequest] = useState(null)
  const [error, setError] = useState(null)

  function load() {
    getAdoption(adoptionId).then(setRequest).catch((err) => setError(err.message))
  }

  useEffect(load, [adoptionId])

  async function handleAction(action) {
    try {
      await action(adoptionId)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  if (error) return <p className="max-w-xl mx-auto px-6 py-16 text-rose-500 text-sm">{error}</p>
  if (!request) return <PageSpinner label="신청 정보를 불러오는 중이에요" />

  const isApplicant = member?.id === request.applicantId

  return (
    <section className="max-w-xl mx-auto px-6 py-12">
      <button onClick={() => navigate(-1)} className="text-sm text-slate-400 hover:text-slate-600">
        ← 돌아가기
      </button>

      <div className="mt-6 bg-white border border-slate-100 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Link to={`/adoption/${request.catId}`} className="text-lg font-bold text-slate-900 hover:text-adopt-700">
            {request.catName}
          </Link>
          <span className={`text-[11px] font-semibold rounded-full px-2 py-0.5 ${REQUEST_STATUS_COLOR[request.status]}`}>
            {REQUEST_STATUS_LABEL[request.status]}
          </span>
        </div>

        <dl className="text-sm text-slate-600 space-y-2 mb-6">
          <div className="flex gap-2">
            <dt className="text-slate-400 w-16">신청자</dt>
            <dd>{request.applicantNickname}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-slate-400 w-16">사유</dt>
            <dd>{request.message}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-slate-400 w-16">신청일</dt>
            <dd>{formatDate(request.createdAt)}</dd>
          </div>
        </dl>

        {error && <p className="text-sm text-rose-500 mb-3">{error}</p>}

        <div className="flex gap-2">
          {isApplicant && (request.status === 'REQUESTED' || request.status === 'APPROVED') && (
            <button
              onClick={() => handleAction(cancelAdoption)}
              className="flex-1 bg-white border border-slate-200 text-slate-600 font-semibold rounded-lg py-2.5 text-sm"
            >
              신청 취소
            </button>
          )}
          {!isApplicant && request.status === 'REQUESTED' && (
            <>
              <button
                onClick={() => handleAction(approveAdoption)}
                className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg py-2.5 text-sm"
              >
                승인
              </button>
              <button
                onClick={() => handleAction(rejectAdoption)}
                className="flex-1 bg-white border border-slate-200 text-rose-500 font-semibold rounded-lg py-2.5 text-sm"
              >
                거절
              </button>
            </>
          )}
          {!isApplicant && request.status === 'APPROVED' && (
            <>
              <button
                onClick={() => handleAction(completeAdoption)}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg py-2.5 text-sm"
              >
                입양 완료
              </button>
              <button
                onClick={() => handleAction(rejectAdoption)}
                className="flex-1 bg-white border border-slate-200 text-rose-500 font-semibold rounded-lg py-2.5 text-sm"
              >
                거절
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
