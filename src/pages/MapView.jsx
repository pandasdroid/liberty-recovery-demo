import { useState, useMemo } from 'react'
import { StatusBadge } from '../components/StatusBadge'
import { MapPin, ChevronRight } from 'lucide-react'

export default function MapView({ assignments }) {
  const [hovered, setHovered] = useState(null)
  const [selectedCity, setSelectedCity] = useState(null)

  const activeAssignments = useMemo(() => assignments.filter((a) => a.status !== 'delivered'), [assignments])

  const cityGroups = useMemo(() => {
    const groups = {}
    activeAssignments.forEach((a) => {
      const key = a.location.city
      if (!groups[key]) groups[key] = { ...a.location, assignments: [] }
      groups[key].assignments.push(a)
    })
    return Object.values(groups)
  }, [activeAssignments])

  const statusDotColor = (status) => {
    const map = { assigned: '#3b82f6', located: '#f59e0b', attempt_scheduled: '#f97316', recovered: '#10b981', in_storage: '#8b5cf6' }
    return map[status] || '#94a3b8'
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Map */}
      <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 animate-fade-up">
        <div className="relative w-full" style={{ paddingBottom: '75%' }}>
          {/* Texas outline SVG */}
          <svg viewBox="0 0 100 90" className="absolute inset-0 w-full h-full">
            <path
              d="M5,35 L8,28 L12,22 L18,18 L22,15 L28,10 L32,6 L38,4 L42,5 L48,5 L52,8 L55,8 L58,10 L62,10 L65,12 L68,14 L72,16 L75,18 L78,18 L80,20 L82,22 L84,25 L84,28 L82,30 L80,32 L80,35 L82,38 L82,42 L80,45 L78,48 L78,52 L75,55 L72,58 L68,60 L65,62 L62,65 L58,68 L55,72 L52,75 L48,78 L45,80 L42,82 L38,82 L35,78 L32,75 L28,72 L25,68 L22,65 L18,62 L15,58 L12,55 L10,50 L8,45 L6,40 L5,35Z"
              fill="#f1f5f9"
              stroke="#cbd5e1"
              strokeWidth="0.5"
            />
            {/* City pins */}
            {cityGroups.map((g) => {
              const mainStatus = g.assignments[0]?.status
              return (
                <g key={g.city}
                  onMouseEnter={() => setHovered(g.city)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => setSelectedCity(selectedCity === g.city ? null : g.city)}
                  className="cursor-pointer"
                >
                  <circle cx={g.x} cy={g.y} r={hovered === g.city || selectedCity === g.city ? 3 : 2} fill={statusDotColor(mainStatus)} stroke="white" strokeWidth="0.8" className="transition-all duration-150" />
                  <text x={g.x} y={g.y - 4} textAnchor="middle" fontSize="2.5" fill="#475569" fontWeight="500" className="pointer-events-none">{g.city}</text>
                  <text x={g.x} y={g.y + 5} textAnchor="middle" fontSize="2" fill="#94a3b8" className="pointer-events-none">{g.assignments.length} case{g.assignments.length !== 1 ? 's' : ''}</text>
                </g>
              )
            })}
          </svg>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-slate-100 justify-center">
          {[
            { label: 'Assigned', color: '#3b82f6' },
            { label: 'Located', color: '#f59e0b' },
            { label: 'Recovered', color: '#10b981' },
            { label: 'In Storage', color: '#8b5cf6' },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
              {l.label}
            </div>
          ))}
        </div>
      </div>

      {/* Case List */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden animate-fade-up">
        <div className="px-5 py-4 border-b border-slate-200">
          <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
            <MapPin size={16} className="text-primary-500" />
            Active Cases ({activeAssignments.length})
          </h3>
        </div>
        <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
          {(selectedCity
            ? activeAssignments.filter((a) => a.location.city === selectedCity)
            : activeAssignments
          ).map((a) => (
            <div key={a.id} className="px-5 py-3 hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-800">{a.asset.year} {a.asset.make} {a.asset.model}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{a.debtor.city}, TX &middot; {a.caseNumber}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
