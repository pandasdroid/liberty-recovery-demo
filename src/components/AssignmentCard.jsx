import { StatusBadge, PriorityBadge } from './StatusBadge'
import { Clock, MapPin, User } from 'lucide-react'

export default function AssignmentCard({ assignment, onClick }) {
  const { asset, caseNumber, debtor, agent, status, priority, daysInStage } = assignment

  return (
    <div
      onClick={() => onClick?.(assignment)}
      className="bg-white rounded-lg border border-slate-200 p-4 hover:shadow-md hover:border-primary-300 transition-all duration-150 cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs font-mono text-slate-400">{caseNumber}</span>
        <PriorityBadge priority={priority} />
      </div>

      <h4 className="text-sm font-semibold text-slate-800 mb-1 group-hover:text-primary-600 transition-colors">
        {asset.year} {asset.make} {asset.model}
      </h4>

      <p className="text-xs text-slate-500 mb-3">{asset.type}</p>

      <div className="space-y-1.5 mb-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <MapPin size={12} />
          <span>{debtor.city}, TX</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <User size={12} />
          <span>{agent.name}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Clock size={12} />
          <span>{daysInStage}d in stage</span>
        </div>
      </div>

      <StatusBadge status={status} />
    </div>
  )
}
