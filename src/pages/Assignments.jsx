import { useState, useMemo } from 'react'
import { Search, Filter, X, Clock, MapPin, User, FileText, ChevronRight } from 'lucide-react'
import AssignmentCard from '../components/AssignmentCard'
import { StatusBadge, PriorityBadge } from '../components/StatusBadge'
import { STATUS_CONFIG } from '../data/mockData'

const COLUMNS = ['assigned', 'located', 'attempt_scheduled', 'recovered', 'in_storage', 'delivered']

export default function Assignments({ assignments }) {
  const [search, setSearch] = useState('')
  const [view, setView] = useState('board')
  const [selected, setSelected] = useState(null)
  const [filterStatus, setFilterStatus] = useState('')

  const filtered = useMemo(() => {
    let result = assignments
    if (search) {
      const q = search.toLowerCase()
      result = result.filter((a) =>
        a.caseNumber.toLowerCase().includes(q) ||
        a.vin.toLowerCase().includes(q) ||
        a.asset.make.toLowerCase().includes(q) ||
        a.asset.model.toLowerCase().includes(q) ||
        a.debtor.name.toLowerCase().includes(q) ||
        a.debtor.city.toLowerCase().includes(q)
      )
    }
    if (filterStatus) result = result.filter((a) => a.status === filterStatus)
    return result
  }, [assignments, search, filterStatus])

  const grouped = useMemo(() => {
    const g = {}
    COLUMNS.forEach((c) => (g[c] = []))
    filtered.forEach((a) => { if (g[a.status]) g[a.status].push(a) })
    return g
  }, [filtered])

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center bg-white border border-slate-200 rounded-lg px-3 py-2 gap-2 flex-1">
          <Search size={16} className="text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search cases, VINs, debtors..." className="bg-transparent text-sm outline-none w-full text-slate-700 placeholder-slate-400" />
          {search && <button onClick={() => setSearch('')}><X size={14} className="text-slate-400" /></button>}
        </div>
        <div className="flex gap-2">
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600 outline-none">
            <option value="">All Status</option>
            {COLUMNS.map((s) => <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>)}
          </select>
          <div className="flex bg-white border border-slate-200 rounded-lg overflow-hidden">
            <button onClick={() => setView('board')} className={`px-3 py-2 text-sm ${view === 'board' ? 'bg-primary-50 text-primary-600 font-medium' : 'text-slate-500'}`}>Board</button>
            <button onClick={() => setView('list')} className={`px-3 py-2 text-sm ${view === 'list' ? 'bg-primary-50 text-primary-600 font-medium' : 'text-slate-500'}`}>List</button>
          </div>
        </div>
      </div>

      {/* Board View */}
      {view === 'board' && (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {COLUMNS.map((col) => (
            <div key={col} className="min-w-[280px] flex-shrink-0">
              <div className="flex items-center gap-2 mb-3 px-1">
                <span className={`w-2 h-2 rounded-full ${STATUS_CONFIG[col].dot}`} />
                <span className="text-sm font-semibold text-slate-700">{STATUS_CONFIG[col].label}</span>
                <span className="text-xs text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">{grouped[col].length}</span>
              </div>
              <div className="space-y-3">
                {grouped[col].map((a) => <AssignmentCard key={a.id} assignment={a} onClick={setSelected} />)}
                {grouped[col].length === 0 && <div className="text-center py-8 text-xs text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">No cases</div>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {view === 'list' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Case</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Asset</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase hidden md:table-cell">Debtor</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase hidden lg:table-cell">Agent</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase hidden sm:table-cell">Priority</th>
                <th className="px-4 py-3"></th>
              </tr></thead>
              <tbody>
                {filtered.map((a) => (
                  <tr key={a.id} onClick={() => setSelected(a)} className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">{a.caseNumber}</td>
                    <td className="px-4 py-3"><p className="font-medium text-slate-800">{a.asset.year} {a.asset.make} {a.asset.model}</p><p className="text-xs text-slate-400">{a.asset.type}</p></td>
                    <td className="px-4 py-3 hidden md:table-cell"><p className="text-slate-700">{a.debtor.name}</p><p className="text-xs text-slate-400">{a.debtor.city}, TX</p></td>
                    <td className="px-4 py-3 hidden lg:table-cell text-slate-600">{a.agent.name}</td>
                    <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
                    <td className="px-4 py-3 hidden sm:table-cell"><PriorityBadge priority={a.priority} /></td>
                    <td className="px-4 py-3"><ChevronRight size={16} className="text-slate-300" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Slide-out */}
      {selected && (
        <>
          <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setSelected(null)} />
          <div className="fixed right-0 top-0 h-full w-full sm:w-[480px] bg-white z-50 shadow-2xl overflow-y-auto animate-fade-up">
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-800">{selected.caseNumber}</h3>
                <p className="text-xs text-slate-500">{selected.asset.year} {selected.asset.make} {selected.asset.model}</p>
              </div>
              <button onClick={() => setSelected(null)} className="p-2 hover:bg-slate-100 rounded-lg"><X size={20} /></button>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex gap-2">
                <StatusBadge status={selected.status} />
                <PriorityBadge priority={selected.priority} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-xs text-slate-500 mb-1">VIN</p><p className="text-sm font-mono text-slate-800">{selected.vin}</p></div>
                <div><p className="text-xs text-slate-500 mb-1">Value</p><p className="text-sm font-semibold text-slate-800">${selected.asset.value?.toLocaleString()}</p></div>
                <div><p className="text-xs text-slate-500 mb-1">Lender</p><p className="text-sm text-slate-800">{selected.lender.name}</p></div>
                <div><p className="text-xs text-slate-500 mb-1">Lender Ref</p><p className="text-sm font-mono text-slate-800">{selected.lenderRef}</p></div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2"><User size={14} /> Debtor</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><p className="text-xs text-slate-500">Name</p><p className="text-slate-800">{selected.debtor.name}</p></div>
                  <div><p className="text-xs text-slate-500">City</p><p className="text-slate-800">{selected.debtor.city}, TX</p></div>
                  <div className="col-span-2"><p className="text-xs text-slate-500">Address</p><p className="text-slate-800">{selected.debtor.address}</p></div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2"><MapPin size={14} /> Assigned Agent</h4>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-bold">{selected.agent.avatar}</div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">{selected.agent.name}</p>
                    <p className="text-xs text-slate-500">{selected.agent.region} &middot; {selected.agent.phone}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2"><Clock size={14} /> Timeline</h4>
                <div className="space-y-3">
                  {selected.timeline.map((t, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className={`w-2.5 h-2.5 rounded-full mt-1 ${STATUS_CONFIG[t.status]?.dot || 'bg-slate-300'}`} />
                        {i < selected.timeline.length - 1 && <div className="w-px flex-1 bg-slate-200 my-1" />}
                      </div>
                      <div className="pb-3">
                        <p className="text-sm font-medium text-slate-700">{STATUS_CONFIG[t.status]?.label || t.status}</p>
                        <p className="text-xs text-slate-500">{t.note}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2"><FileText size={14} /> Notes</h4>
                <p className="text-sm text-slate-600 bg-slate-50 rounded-lg p-3">{selected.notes}</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
