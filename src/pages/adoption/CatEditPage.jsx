import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getCat, updateCat } from '../../api/cats'
import { PageSpinner } from '../../components/Spinner'
import { CAT_TYPE_LABEL, BREED_LABEL, GENDER_LABEL, NEUTERED_LABEL } from '../../utils/catLabels'

export default function CatEditPage() {
  const { catId } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(null)
  const [tagsText, setTagsText] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    getCat(catId)
      .then((cat) => {
        setForm({
          name: cat.name,
          type: cat.type,
          breed: cat.breed,
          gender: cat.gender,
          birthYear: cat.birthYear ?? '',
          neutered: cat.neutered,
          description: cat.description ?? '',
          imageUrl: cat.imageUrl ?? '',
        })
        setTagsText((cat.tags ?? []).map((t) => t.name).join(', '))
      })
      .catch((err) => setError(err.message))
  }, [catId])

  function update(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      const tags = tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
      await updateCat(catId, {
        name: form.name,
        type: form.type,
        breed: form.breed,
        gender: form.gender,
        birthYear: form.birthYear ? Number(form.birthYear) : null,
        neutered: form.neutered,
        description: form.description,
        imageUrl: form.imageUrl,
        tags,
      })
      navigate(`/adoption/${catId}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (!form) {
    return error
      ? <p className="max-w-2xl mx-auto px-6 py-16 text-rose-500 text-sm">{error}</p>
      : <PageSpinner label="고양이 정보를 불러오는 중이에요" />
  }

  return (
    <section className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">고양이 정보 수정</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">이름</label>
          <input
            value={form.name}
            onChange={update('name')}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-adopt-500"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">유형</label>
            <select
              value={form.type}
              onChange={update('type')}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-adopt-500"
            >
              {Object.entries(CAT_TYPE_LABEL).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">품종</label>
            <select
              value={form.breed}
              onChange={update('breed')}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-adopt-500"
            >
              {Object.entries(BREED_LABEL).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">성별</label>
            <select
              value={form.gender}
              onChange={update('gender')}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-adopt-500"
            >
              {Object.entries(GENDER_LABEL).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">출생연도</label>
            <input
              type="number"
              value={form.birthYear}
              onChange={update('birthYear')}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-adopt-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">중성화</label>
            <select
              value={form.neutered}
              onChange={update('neutered')}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-adopt-500"
            >
              {Object.entries(NEUTERED_LABEL).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">소개 글</label>
          <textarea
            value={form.description}
            onChange={update('description')}
            rows={4}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-adopt-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">사진 주소</label>
          <input
            value={form.imageUrl}
            onChange={update('imageUrl')}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-adopt-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">태그 (쉼표로 구분)</label>
          <input
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-adopt-500"
          />
        </div>

        {error && <p className="text-sm text-rose-500">{error}</p>}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex-1 bg-white border border-slate-200 text-slate-600 font-semibold rounded-lg py-2.5 transition"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 bg-adopt-600 hover:bg-adopt-700 disabled:opacity-50 text-white font-semibold rounded-lg py-2.5 transition"
          >
            {submitting ? '저장 중...' : '저장'}
          </button>
        </div>
      </form>
    </section>
  )
}
