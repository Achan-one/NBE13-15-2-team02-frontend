import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTags, getMyPreferredTags, replacePreferredTags } from '../../api/tags'
import { PageSpinner } from '../../components/Spinner'

export default function PreferredTagsPage() {
  const navigate = useNavigate()
  const [personalityTags, setPersonalityTags] = useState([])
  const [appearanceTags, setAppearanceTags] = useState([])
  const [selected, setSelected] = useState(new Set())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    Promise.all([
      getTags({ type: 'PERSONALITY' }),
      getTags({ type: 'APPEARANCE' }),
      getMyPreferredTags(),
    ])
      .then(([personality, appearance, mine]) => {
        setPersonalityTags(personality.content)
        setAppearanceTags(appearance.content)
        setSelected(new Set(mine.map((t) => t.tagId)))
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  function toggle(tagId) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(tagId)) next.delete(tagId)
      else next.add(tagId)
      return next
    })
  }

  async function handleSave() {
    setSaving(true)
    setError(null)
    try {
      await replacePreferredTags([...selected])
      navigate('/mypage')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  function TagGroup({ title, tags }) {
    return (
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-slate-500 mb-3">{title}</h2>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag.tagId}
              type="button"
              onClick={() => toggle(tag.tagId)}
              className={`text-sm font-medium rounded-full px-4 py-2 transition ${
                selected.has(tag.tagId)
                  ? 'bg-brand-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {tag.name}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <section className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">선호 태그 설정</h1>
      <p className="text-slate-400 text-sm mb-8">좋아하는 성격·외모 태그를 골라두면 추천 정확도가 올라가요.</p>

      {loading && <PageSpinner label="태그를 불러오는 중이에요" />}
      {error && <p className="text-rose-500 text-sm mb-4">{error}</p>}

      {!loading && (
        <>
          <TagGroup title="성격" tags={personalityTags} />
          <TagGroup title="외모" tags={appearanceTags} />

          <div className="flex gap-2 mt-8">
            <button
              onClick={() => navigate('/mypage')}
              className="flex-1 bg-white border border-slate-200 text-slate-600 font-semibold rounded-lg py-2.5 transition"
            >
              돌아가기
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-semibold rounded-lg py-2.5 transition"
            >
              {saving ? '저장 중...' : '저장'}
            </button>
          </div>
        </>
      )}
    </section>
  )
}
