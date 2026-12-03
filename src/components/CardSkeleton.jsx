export default function CardSkeleton({ count = 6 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-slate-100 bg-white p-5 animate-pulse">
          <div className="flex items-center justify-between mb-4">
            <div className="h-5 w-14 rounded-full bg-slate-100" />
            <div className="h-3 w-10 rounded bg-slate-100" />
          </div>
          <div className="h-4 w-4/5 rounded bg-slate-100 mb-2" />
          <div className="h-4 w-3/5 rounded bg-slate-100 mb-4" />
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-slate-100" />
            <div className="h-3 w-16 rounded bg-slate-100" />
          </div>
        </div>
      ))}
    </>
  )
}
