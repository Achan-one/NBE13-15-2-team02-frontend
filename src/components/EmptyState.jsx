export default function EmptyState({ icon = '🐾', title, description, action }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center text-center py-20 px-6">
      <div className="text-4xl mb-4 opacity-70">{icon}</div>
      <p className="font-semibold text-slate-600 mb-1">{title}</p>
      {description && <p className="text-sm text-slate-400 max-w-sm">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
