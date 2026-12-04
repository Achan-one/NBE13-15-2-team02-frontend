import { useEffect, useState } from 'react'
import { getCats } from '../../api/cats'
import CatCard from '../../components/CatCard'
import CardSkeleton from '../../components/CardSkeleton'
import EmptyState from '../../components/EmptyState'
import { SearchIcon } from '../../components/icons'
import { CAT_TYPE_LABEL, GENDER_LABEL, BREED_LABEL } from '../../utils/catLabels'

export default function AdoptionListPage() {
  const [type, setType] = useState('')
  const [breed, setBreed] = useState('')
  const [gender, setGender] = useState('')
  const [tag, setTag] = useState('')
  const [statusFilter, setStatusFilter] = useState('AVAILABLE')
  const [page, setPage] = useState(0)
  const [pageData, setPageData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    getCats(
      { type, breed, gender, tag, adoptionStatus: statusFilter || undefined },
      { page, size: 12 },
    )
      .then(setPageData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [type, breed, gender, tag, statusFilter, page])

  function resetAndSet(setter) {
    return (value) => {
      setter(value)
      setPage(0)
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">입양 가능한 고양이</h1>
        <p className="text-slate-400 text-sm mt-1">새로운 가족을 기다리는 친구들이에요</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <select
          value={statusFilter}
          onChange={(e) => resetAndSet(setStatusFilter)(e.target.value)}
          className="rounded-full border border-slate-200 px-4 py-2 text-sm"
        >
          <option value="AVAILABLE">입양 가능만</option>
          <option value="">전체 상태</option>
        </select>
        <select
          value={type}
          onChange={(e) => resetAndSet(setType)(e.target.value)}
          className="rounded-full border border-slate-200 px-4 py-2 text-sm"
        >
          <option value="">모든 유형</option>
          {Object.entries(CAT_TYPE_LABEL).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <select
          value={gender}
          onChange={(e) => resetAndSet(setGender)(e.target.value)}
          className="rounded-full border border-slate-200 px-4 py-2 text-sm"
        >
          <option value="">성별 무관</option>
          {Object.entries(GENDER_LABEL).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <select
          value={breed}
          onChange={(e) => resetAndSet(setBreed)(e.target.value)}
          className="rounded-full border border-slate-200 px-4 py-2 text-sm"
        >
          <option value="">모든 품종</option>
          {Object.entries(BREED_LABEL).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <input
          value={tag}
          onChange={(e) => resetAndSet(setTag)(e.target.value)}
          placeholder="태그로 검색 (예: 개냥이)"
          className="rounded-full border border-slate-200 px-4 py-2 text-sm"
        />
      </div>

      {error && <p className="text-rose-500 text-sm">{error}</p>}

      {loading && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          <CardSkeleton count={8} />
        </div>
      )}

      {!loading && !error && pageData && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {pageData.content.map((cat) => (
              <CatCard key={cat.catId} cat={cat} />
            ))}
            {pageData.content.length === 0 && (
              <EmptyState icon={<SearchIcon className="w-9 h-9" />} title="조건에 맞는 고양이가 없어요" description="필터를 조금 바꿔서 다시 찾아보세요." />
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
