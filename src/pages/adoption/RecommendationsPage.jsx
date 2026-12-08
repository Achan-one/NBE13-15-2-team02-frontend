import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getRecommendations } from '../../api/adoptions'
import { PageSpinner } from '../../components/Spinner'
import EmptyState from '../../components/EmptyState'
import PreferredTagsPanel from '../../components/PreferredTagsPanel'
import { SparkleIcon, SearchIcon, UnknownIcon } from '../../components/icons'

export default function RecommendationsPage() {
  const [cats, setCats] = useState([])
  const [message, setMessage] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    getRecommendations(10)
      .then(({ data, message }) => {
        setCats(data)
        setMessage(message)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [reloadKey])

  // 선호 태그를 저장하면 추천을 다시 불러온다
  function reload() {
    setLoading(true)
    setError(null)
    setReloadKey((k) => k + 1)
  }

  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
        <SparkleIcon className="w-5 h-5 text-adopt-500" /> 맞춤 추천
      </h1>
      {message && <p className="text-slate-400 text-sm mb-6">{message}</p>}

      <PreferredTagsPanel onSaved={reload} />

      {error && <p className="text-rose-500 text-sm">{error}</p>}
      {loading && <PageSpinner label="취향에 맞는 고양이를 찾는 중이에요" />}

      {!loading && !error && (
        <div className="space-y-3">
          {cats.map((cat, i) => (
            <Link
              key={cat.catId}
              to={`/adoption/${cat.catId}`}
              className="flex items-center justify-between bg-white border border-adopt-100 rounded-2xl p-5 hover:border-adopt-300 hover:shadow-lg hover:shadow-adopt-100/60 transition"
            >
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-adopt-100 to-adopt-50 flex items-center justify-center text-adopt-300 shrink-0">
                  <UnknownIcon className="w-7 h-7" />
                  {i < 3 && (
                    <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-adopt-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                  )}
                </div>
                <div>
                  <div className="font-bold text-slate-900">{cat.name}</div>
                  {cat.matchedTags.length > 0 && (
                    <div className="flex gap-1 flex-wrap mt-1">
                      {cat.matchedTags.map((tag) => (
                        <span key={tag} className="text-[11px] bg-adopt-50 text-adopt-700 rounded-full px-2 py-0.5">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-xs text-slate-400">매칭 점수</div>
                <div className="text-lg font-bold text-adopt-600">{cat.score}</div>
              </div>
            </Link>
          ))}
          {cats.length === 0 && (
            <EmptyState icon={<SearchIcon className="w-9 h-9" />} title="추천할 고양이가 없어요" description="조건에 맞는 고양이가 등록되면 알려드릴게요." />
          )}
        </div>
      )}
    </section>
  )
}
