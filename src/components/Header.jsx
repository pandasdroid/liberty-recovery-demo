import { Menu, Bell, Search } from 'lucide-react'

const PAGE_META = {
  '/': { title: 'Dashboard', subtitle: 'Real-time recovery operations overview' },
  '/assignments': { title: 'Assignments', subtitle: 'Manage recovery pipeline' },
  '/map': { title: 'Map View', subtitle: 'Active cases across Texas' },
  '/agents': { title: 'Agents', subtitle: 'Field team management' },
  '/reports': { title: 'Reports', subtitle: 'Lender reporting & metrics' },
  '/settings': { title: 'Settings', subtitle: 'System configuration' },
}

export default function Header({ onMenuClick, pathname }) {
  const meta = PAGE_META[pathname] || PAGE_META['/']

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onMenuClick} className="lg:hidden text-slate-500 hover:text-slate-700">
            <Menu size={22} />
          </button>
          <div>
            <h2 className="text-lg font-semibold text-slate-800">{meta.title}</h2>
            <p className="text-xs text-slate-500 hidden sm:block">{meta.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center bg-slate-100 rounded-lg px-3 py-2 gap-2">
            <Search size={16} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search cases, VINs..."
              className="bg-transparent text-sm outline-none w-48 text-slate-700 placeholder-slate-400"
            />
          </div>
          <button className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-200">
            <span className="text-xs text-slate-500">Texas</span>
            <span className="w-2 h-2 bg-green-500 rounded-full" />
          </div>
        </div>
      </div>
    </header>
  )
}
