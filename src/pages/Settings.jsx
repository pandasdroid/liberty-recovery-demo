import { Building2, Bell, Users, Landmark, Save } from 'lucide-react'

export default function Settings() {
  return (
    <div className="max-w-3xl space-y-6">
      {/* Company Profile */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 animate-fade-up">
        <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 mb-4">
          <Building2 size={16} className="text-primary-500" /> Company Profile
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Company Name</label>
            <input defaultValue="Liberty Recovery Group LLC" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-100" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Owner</label>
            <input defaultValue="Philip DiNello" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-100" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Phone</label>
            <input defaultValue="(940) 290-6896" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-100" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Email</label>
            <input defaultValue="philip@libertyrecoverygroup.com" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-100" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1">Service Area</label>
            <input defaultValue="State of Texas" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-100" />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 animate-fade-up">
        <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 mb-4">
          <Bell size={16} className="text-primary-500" /> Notifications
        </h3>
        <div className="space-y-3">
          {[
            { label: 'New assignment received', desc: 'Get notified when a lender sends a new case', checked: true },
            { label: 'Recovery confirmed', desc: 'Alert when an agent confirms asset recovery', checked: true },
            { label: 'Overdue cases', desc: 'Daily summary of cases exceeding SLA', checked: true },
            { label: 'Agent status changes', desc: 'Notify when agents go on/off duty', checked: false },
          ].map((n, i) => (
            <label key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
              <input type="checkbox" defaultChecked={n.checked} className="mt-0.5 w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
              <div>
                <p className="text-sm font-medium text-slate-700">{n.label}</p>
                <p className="text-xs text-slate-400">{n.desc}</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Lender Management */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 animate-fade-up">
        <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 mb-4">
          <Landmark size={16} className="text-primary-500" /> Lender Configuration
        </h3>
        <div className="space-y-2">
          {['Ally Financial', 'Capital One Auto', 'TD Auto Finance', 'Wells Fargo Dealer Services', 'Westlake Financial', 'Regional Finance'].map((name) => (
            <div key={name} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-primary-100 text-primary-600 flex items-center justify-center text-xs font-bold">{name.substring(0, 2)}</div>
                <span className="text-sm font-medium text-slate-700">{name}</span>
              </div>
              <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded">Active</span>
            </div>
          ))}
        </div>
        <button className="mt-3 text-xs text-primary-600 hover:text-primary-700 font-medium">+ Add Lender</button>
      </div>

      <button className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
        <Save size={16} /> Save Changes
      </button>
    </div>
  )
}
