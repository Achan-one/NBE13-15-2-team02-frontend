import { useEffect, useState } from 'react'
import { getTags } from '../api/tags'

function PresetGroup({ title, tags, selected, onToggle }) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-slate-500 mb-2">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag.tagId}
            type="button"
            onClick={() => onToggle(tag.name)}
            className={`text-sm font-medium rounded-full px-3 py-1.5 transition ${
              selected.includes(tag.name)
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

// value: 선택된 태그 이름 배열 (서버에는 이름 그대로 보낸다)
// 외모·성격은 프리셋에서 고르고, 프리셋에 없는 이름은 기타(자유) 태그로 다룬다.
export default function CatTagPicker({ value, onChange }) {
  const [personalityTags, setPersonalityTags] = useState([])
  const [appearanceTags, setAppearanceTags] = useState([])
  const [loadError, setLoadError] = useState(null)
  const [freeInput, setFreeInput] = useState('')

  useEffect(() => {
    Promise.all([getTags({ type: 'PERSONALITY' }), getTags({ type: 'APPEARANCE' })])
      .then(([personality, appearance]) => {
        setPersonalityTags(personality.content)
        setAppearanceTags(appearance.content)
      })
      .catch((err) => setLoadError(err.message))
  }, [])

  const presetNames = new Set([...personalityTags, ...appearanceTags].map((t) => t.name))
  const freeTags = value.filter((name) => !presetNames.has(name))

  function toggle(name) {
    onChange(value.includes(name) ? value.filter((n) => n !== name) : [...value, name])
  }

  function addFree() {
    const names = freeInput
      .split(',')
      // 서버 정규화(TagService.normalize)와 같은 규칙: 공백·앞의 # 제거, 소문자
      .map((t) => t.replace(/\s+/g, '').replace(/^#+/, '').toLowerCase())
      .filter((name) => name && !value.includes(name))
    if (names.length) onChange([...value, ...new Set(names)])
    setFreeInput('')
  }

  function handleKeyDown(e) {
    // 한글 조합 중 Enter는 무시해야 마지막 글자가 중복 입력되지 않는다
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      e.preventDefault()
      addFree()
    }
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-slate-600">태그 (선택)</label>
      {loadError && <p className="text-sm text-rose-500">{loadError}</p>}

      <PresetGroup title="성격" tags={personalityTags} selected={value} onToggle={toggle} />
      <PresetGroup title="외모" tags={appearanceTags} selected={value} onToggle={toggle} />

      <div>
        <h3 className="text-xs font-semibold text-slate-500 mb-2">기타</h3>
        <div className="flex gap-2">
          <input
            value={freeInput}
            onChange={(e) => setFreeInput(e.target.value)}
            onKeyDown={handleKeyDown}
            // 추가를 누르지 않고 다른 곳(등록 버튼 등)을 눌러도 입력한 태그가 사라지지 않게 함
            onBlur={addFree}
            placeholder="직접 입력 (쉼표로 여러 개, Enter로 추가)"
            className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-adopt-500"
          />
          <button
            type="button"
            onClick={addFree}
            className="bg-white border border-slate-200 text-slate-600 font-semibold rounded-lg px-4 text-sm transition hover:border-slate-300"
          >
            추가
          </button>
        </div>
        {freeTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {freeTags.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => toggle(name)}
                title="클릭하면 삭제"
                className="text-sm font-medium rounded-full px-3 py-1.5 bg-adopt-50 text-adopt-700 hover:bg-adopt-100 transition"
              >
                #{name} ✕
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
