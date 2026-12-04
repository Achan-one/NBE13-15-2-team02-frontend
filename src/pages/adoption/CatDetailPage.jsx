import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getCat, deleteCat, changeAdoptionStatus } from '../../api/cats'
import { PageSpinner } from '../../components/Spinner'
import { createAdoption } from '../../api/adoptions'
import { useAuth } from '../../context/AuthContext'
import {
  CAT_TYPE_LABEL,
  BREED_LABEL,
  GENDER_LABEL,
  NEUTERED_LABEL,
  ADOPTION_STATUS_LABEL,
  ADOPTION_STATUS_COLOR,
} from '../../utils/catLabels'
import { formatDate } from '../../utils/postCategory'
import { UnknownIcon } from '../../components/icons'

export default function CatDetailPage() {
  const { catId } = useParams()
  const navigate = useNavigate()
  const { member } = useAuth()
  const [cat, setCat] = useState(null)
  const [error, setError] = useState(null)
  const [applyMessage, setApplyMessage] = useState('')
  const [showApplyForm, setShowApplyForm] = useState(false)
  const [applyError, setApplyError] = useState(null)
  const [applySuccess, setApplySuccess] = useState(false)
  const [statusChanging, setStatusChanging] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)

  function load() {
    getCat(catId).then(setCat).catch((err) => setError(err.message))
  }

  useEffect(load, [catId])

  async function handleDelete() {
    if (!window.confirm('고양이 등록을 삭제할까요?')) return
    try {
      await deleteCat(catId)
      navigate('/adoption/my-cats')
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleToggleOpen() {
    setStatusChanging(true)
    setError(null)
    try {
      const next = cat.adoptionStatus === 'AVAILABLE' ? 'NONE' : 'AVAILABLE'
      const updated = await changeAdoptionStatus(catId, next)
      setCat(updated)
    } catch (err) {
      setError(err.message)
    } finally {
      setStatusChanging(false)
    }
  }

  async function handleApply(e) {
    e.preventDefault()
    setApplyError(null)
    try {
      await createAdoption({ catId: Number(catId), message: applyMessage })
      setApplySuccess(true)
      setShowApplyForm(false)
    } catch (err) {
      setApplyError(err.message)
    }
  }

  if (error) return <p className="max-w-3xl mx-auto px-6 py-16 text-rose-500 text-sm">{error}</p>
  if (!cat) return <PageSpinner label="고양이 정보를 불러오는 중이에요" />

  const isOwner = member?.id === cat.ownerId
  const canToggleOpen = cat.type !== 'STRAY' && (cat.adoptionStatus === 'NONE' || cat.adoptionStatus === 'AVAILABLE')
  const canApply = !isOwner && member && cat.adoptionStatus === 'AVAILABLE'

  return (
    <article className="max-w-3xl mx-auto px-6 py-12">
      <Link to="/adoption" className="text-sm text-slate-400 hover:text-slate-600">
        ← 목록으로
      </Link>

      <div className="mt-6 grid md:grid-cols-2 gap-8">
        <div className="aspect-square rounded-2xl bg-gradient-to-br from-adopt-100 to-adopt-50 flex items-center justify-center text-adopt-300 overflow-hidden">
          {cat.imageUrl && !imgFailed ? (
            <img
              src={cat.imageUrl}
              alt={cat.name}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <UnknownIcon className="w-24 h-24" />
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-semibold rounded-full px-2.5 py-1 ${ADOPTION_STATUS_COLOR[cat.adoptionStatus]}`}>
              {ADOPTION_STATUS_LABEL[cat.adoptionStatus]}
            </span>
            {isOwner && (
              <div className="flex gap-3 text-xs">
                <Link to={`/adoption/${catId}/edit`} className="text-slate-400 hover:text-slate-700">
                  수정
                </Link>
                <button onClick={handleDelete} className="text-slate-400 hover:text-rose-500">
                  삭제
                </button>
              </div>
            )}
          </div>

          <h1 className="text-2xl font-extrabold text-slate-900 mb-3">{cat.name}</h1>

          <dl className="text-sm text-slate-600 space-y-1 mb-4">
            <div className="flex gap-2">
              <dt className="text-slate-400 w-16">유형</dt>
              <dd>{CAT_TYPE_LABEL[cat.type]}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-slate-400 w-16">품종</dt>
              <dd>{BREED_LABEL[cat.breed]}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-slate-400 w-16">성별</dt>
              <dd>{GENDER_LABEL[cat.gender]}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-slate-400 w-16">나이</dt>
              <dd>{cat.age != null ? `${cat.age}살` : '모름'}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-slate-400 w-16">중성화</dt>
              <dd>{NEUTERED_LABEL[cat.neutered]}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-slate-400 w-16">보호자</dt>
              <dd>
                <Link to={`/members/${cat.ownerId}`} className="hover:text-adopt-700">
                  {cat.ownerNickname}
                </Link>
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-slate-400 w-16">등록일</dt>
              <dd>{formatDate(cat.createdAt)}</dd>
            </div>
          </dl>

          {cat.tags?.length > 0 && (
            <div className="flex gap-1.5 flex-wrap mb-5">
              {cat.tags.map((tag) => (
                <span key={tag.tagId} className="text-[11px] bg-adopt-50 text-adopt-700 rounded-full px-2 py-0.5">
                  #{tag.name}
                </span>
              ))}
            </div>
          )}

          {isOwner && canToggleOpen && (
            <button
              onClick={handleToggleOpen}
              disabled={statusChanging}
              className="w-full mb-3 bg-white border border-adopt-200 text-adopt-700 font-semibold rounded-lg py-2.5 text-sm transition disabled:opacity-50"
            >
              {cat.adoptionStatus === 'AVAILABLE' ? '입양 공고 닫기' : '입양 공고 열기'}
            </button>
          )}

          {applySuccess && (
            <p className="text-sm text-emerald-600 mb-3">입양 신청을 보냈습니다. 마이페이지에서 진행 상황을 확인하세요.</p>
          )}

          {canApply && !showApplyForm && !applySuccess && (
            <button
              onClick={() => setShowApplyForm(true)}
              className="w-full bg-adopt-600 hover:bg-adopt-700 text-white font-semibold rounded-lg py-2.5 text-sm transition"
            >
              입양 신청하기
            </button>
          )}

          {showApplyForm && (
            <form onSubmit={handleApply} className="space-y-2">
              <textarea
                value={applyMessage}
                onChange={(e) => setApplyMessage(e.target.value)}
                rows={3}
                placeholder="신청 사유를 적어주세요"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-adopt-500"
                required
              />
              {applyError && <p className="text-sm text-rose-500">{applyError}</p>}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowApplyForm(false)}
                  className="flex-1 bg-white border border-slate-200 text-slate-600 font-semibold rounded-lg py-2 text-sm"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-adopt-600 hover:bg-adopt-700 text-white font-semibold rounded-lg py-2 text-sm"
                >
                  신청 보내기
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {cat.description && (
        <p className="mt-8 text-slate-700 leading-relaxed whitespace-pre-wrap border-t border-slate-100 pt-6">
          {cat.description}
        </p>
      )}
    </article>
  )
}
