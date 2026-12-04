import { PawIcon } from './icons'

export default function EmptyState({ icon = <PawIcon className="w-9 h-9" />, title, description, action }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center text-center py-20 px-6">
      <div className="mb-4 text-slate-300">{icon}</div>
      <p className="font-semibold text-slate-600 mb-1">{title}</p>
      {description && <p className="text-sm text-slate-400 max-w-sm">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
