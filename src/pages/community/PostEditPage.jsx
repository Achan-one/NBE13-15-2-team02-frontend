import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getPost, updatePost } from '../../api/posts'
import { PageSpinner } from '../../components/Spinner'
import { CATEGORY_LABEL } from '../../utils/postCategory'

const CATEGORIES = Object.keys(CATEGORY_LABEL)
const CAT_REQUIRED_CATEGORIES = ['ADOPTION', 'LOST']

export default function PostEditPage() {
  const { postId } = useParams()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('DAILY')
  const [catId, setCatId] = useState(null)
  const [imageUrl, setImageUrl] = useState('')
  const [tagsText, setTagsText] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    getPost(postId)
      .then((post) => {
        setTitle(post.title)
        setContent(post.content)
        setCategory(post.category)
        setCatId(post.catId)
        setImageUrl(post.imageUrl ?? '')
        setTagsText((post.tags ?? []).join(', '))
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [postId])

  // 글 수정 API는 catId를 바꿀 수 없다. 원래 연결된 고양이가 없으면
  // 입양·분실 카테고리로는 저장할 수 없다 (백엔드가 카테고리마다 고양이 필수 여부를 검사함).
  const blockedByMissingCat = CAT_REQUIRED_CATEGORIES.includes(category) && !catId

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      const tags = tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
      await updatePost(postId, { title, content, category, imageUrl: imageUrl || null, tags })
      navigate(`/community/${postId}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <PageSpinner label="글을 불러오는 중이에요" />

  return (
    <section className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">글 수정</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">카테고리</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABEL[c]}
              </option>
            ))}
          </select>
          {blockedByMissingCat && (
            <p className="text-xs text-rose-500 mt-1">
              이 글은 연결된 고양이가 없어서 입양·분실 카테고리로 저장할 수 없어요. (고양이 연결은 작성할 때만 설정할 수 있어요)
            </p>
          )}
        </div>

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
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">태그 (쉼표로 구분)</label>
          <input
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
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
            disabled={submitting || blockedByMissingCat}
            className="flex-1 bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-semibold rounded-lg py-2.5 transition"
          >
            {submitting ? '저장 중...' : '저장'}
          </button>
        </div>
      </form>
    </section>
  )
}
