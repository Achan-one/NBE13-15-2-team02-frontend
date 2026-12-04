import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { createPost } from '../../api/posts'
import { getMyCats } from '../../api/cats'
import { CATEGORY_LABEL } from '../../utils/postCategory'

const CATEGORIES = Object.keys(CATEGORY_LABEL)
const CAT_REQUIRED_CATEGORIES = ['ADOPTION', 'LOST']

export default function PostWritePage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const categoryFromUrl = searchParams.get('category')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState(
    CATEGORIES.includes(categoryFromUrl) ? categoryFromUrl : 'DAILY',
  )
  const [catId, setCatId] = useState('')
  const [myCats, setMyCats] = useState(null)
  const [imageUrl, setImageUrl] = useState('')
  const [tagsText, setTagsText] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const needsCat = CAT_REQUIRED_CATEGORIES.includes(category)

  useEffect(() => {
    if (needsCat && myCats === null) {
      getMyCats({ size: 100 })
        .then((data) => setMyCats(data.content))
        .catch((err) => setError(err.message))
    }
  }, [needsCat, myCats])

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      const tags = tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
      const post = await createPost({
        title,
        content,
        category,
        imageUrl: imageUrl || undefined,
        catId: needsCat ? Number(catId) : undefined,
        tags: tags.length ? tags : undefined,
      })
      navigate(`/community/${post.postId}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">글쓰기</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">카테고리</label>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value)
              setCatId('')
            }}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABEL[c]}
              </option>
            ))}
          </select>
        </div>

        {needsCat && (
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">연결할 고양이</label>
            {myCats === null ? (
              <p className="text-sm text-slate-400">불러오는 중...</p>
            ) : myCats.length === 0 ? (
              <p className="text-sm text-rose-500">
                등록된 고양이가 없어요.{' '}
                <Link to="/adoption/new" className="font-semibold underline">
                  먼저 고양이를 등록해주세요.
                </Link>
              </p>
            ) : (
              <select
                value={catId}
                onChange={(e) => setCatId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                required
              >
                <option value="" disabled>
                  고양이를 선택하세요
                </option>
                {myCats.map((cat) => (
                  <option key={cat.catId} value={cat.catId}>
                    {cat.name}
                  </option>
                ))}
              </select>
            )}
            <p className="text-xs text-slate-400 mt-1">입양·분실 글은 고양이를 연결해야 합니다.</p>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">제목</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">내용</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={10}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">이미지 주소 (선택)</label>
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://..."
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">태그 (쉼표로 구분, 선택)</label>
          <input
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
            placeholder="예: 개냥이, 장모"
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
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
            disabled={submitting || (needsCat && (myCats === null || myCats.length === 0))}
            className="flex-1 bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-semibold rounded-lg py-2.5 transition"
          >
            {submitting ? '작성 중...' : '작성하기'}
          </button>
        </div>
      </form>
    </section>
  )
}
