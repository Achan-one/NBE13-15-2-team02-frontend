import { useEffect, useState } from 'react'
import { getTags, getMyPreferredTags, replacePreferredTags } from '../api/tags'

function TagGroup({ title, tags, selected, onToggle }) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-slate-500 mb-2">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag.tagId}
            type="button"
            onClick={() => onToggle(tag.tagId)}
            className={`text-sm font-medium rounded-full px-3 py-1.5 transition ${
              selected.has(tag.tagId)
                ? 'bg-adopt-600 text-white'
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

// 추천 탭 안에서 선호 태그를 고르고 저장한다. 저장하면 onSaved로 추천을 다시 불러오게 알린다.
export default function PreferredTagsPanel({ onSaved }) {
  const [personalityTags, setPersonalityTags] = useState([])
  const [appearanceTags, setAppearanceTags] = useState([])
  const [selected, setSelected] = useState(new Set())
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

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
        // 아직 선호 태그가 없으면 바로 고를 수 있게 펼쳐 둔다
        setOpen(mine.length === 0)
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
      setOpen(false)
      onSaved()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return null

  const names = [...personalityTags, ...appearanceTags]
    .filter((t) => selected.has(t.tagId))
    .map((t) => t.name)

  return (
    <div className="bg-white border border-adopt-100 rounded-2xl p-5 mb-6">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-slate-700">선호 태그</div>
          {!open && (
            <p className="text-xs text-slate-400 mt-1 truncate">
              {names.length > 0 ? names.map((n) => `#${n}`).join(' ') : '아직 고른 태그가 없어요'}
            </p>
          )}
        </div>
        {!open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="shrink-0 text-sm text-adopt-600 font-semibold hover:text-adopt-700"
          >
            변경
          </button>
        )}
      </div>

      {open && (
        <div className="mt-4 space-y-4">
          <p className="text-xs text-slate-400">좋아하는 성격·외모 태그를 고르면 취향에 맞는 고양이를 먼저 보여드려요.</p>
          <TagGroup title="성격" tags={personalityTags} selected={selected} onToggle={toggle} />
          <TagGroup title="외모" tags={appearanceTags} selected={selected} onToggle={toggle} />
          {error && <p className="text-sm text-rose-500">{error}</p>}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-adopt-600 hover:bg-adopt-700 disabled:opacity-50 text-white font-semibold rounded-lg py-2.5 transition"
          >
            {saving ? '저장 중...' : '저장하고 추천 받기'}
          </button>
        </div>
      )}
      {!open && error && <p className="text-sm text-rose-500 mt-2">{error}</p>}
    </div>
  )
}
