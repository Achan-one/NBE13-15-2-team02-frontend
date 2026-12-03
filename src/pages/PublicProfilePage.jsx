import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProfile } from '../api/members'
import { formatDate } from '../utils/postCategory'
import { PageSpinner } from '../components/Spinner'

export default function PublicProfilePage() {
  const { memberId } = useParams()
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    getProfile(memberId).then(setProfile).catch((err) => setError(err.message))
  }, [memberId])

  if (error) return <p className="max-w-md mx-auto px-6 py-16 text-rose-500 text-sm">{error}</p>
  if (!profile) return <PageSpinner label="프로필을 불러오는 중이에요" />

  const initial = profile.nickname?.trim()?.[0] ?? '?'

  return (
    <section className="max-w-md mx-auto px-6 py-16 text-center animate-fade-in-up">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-100 to-brand-50 flex items-center justify-center text-2xl font-bold text-brand-600 mx-auto mb-4">
        {initial}
      </div>
      <h1 className="text-xl font-bold text-slate-900">{profile.nickname}</h1>
      <p className="text-sm text-slate-400 mt-1">{formatDate(profile.createdAt)} 가입</p>
    </section>
  )
}
