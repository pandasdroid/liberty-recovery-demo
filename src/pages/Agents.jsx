import { useMemo } from 'react'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from 'chart.js'
import { Phone, MapPin, Target } from 'lucide-react'
import { AgentStatusBadge } from '../components/StatusBadge'
import ChartCard from '../components/ChartCard'
import { agents } from '../data/mockData'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip)

export default function Agents({ assignments }) {
  const agentStats = useMemo(() => {
    return agents.map((agent) => {
      const cases = assignments.filter((a) => a.agent.id === agent.id)
      const active = cases.filter((a) => a.status !== 'delivered').length
      const recovered = cases.filter((a) => ['recovered', 'in_storage', 'delivered'].includes(a.status)).length
      return { ...agent, activeCases: active, totalCases: cases.length, recovered }
    })
  }, [assignments])

  const workloadData = {
    labels: agentStats.map((a) => a.name.split(' ')[0]),
    datasets: [
      { label: 'Active', data: agentStats.map((a) => a.activeCases), backgroundColor: '#3b82f6', borderRadius: 4, barThickness: 24 },
      { label: 'Recovered', data: agentStats.map((a) => a.recovered), backgroundColor: '#10b981', borderRadius: 4, barThickness: 24 },
    ],
  }

  return (
    <div className="space-y-6">
      {/* Agent Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agentStats.map((agent) => (
          <div key={agent.id} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow animate-fade-up">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-lg font-bold">{agent.avatar}</div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">{agent.name}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1"><MapPin size={10} /> {agent.region}</p>
                </div>
              </div>
              <AgentStatusBadge status={agent.status} />
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center p-2 bg-slate-50 rounded-lg">
                <p className="text-lg font-bold text-slate-800">{agent.activeCases}</p>
                <p className="text-[10px] text-slate-500 uppercase">Active</p>
              </div>
              <div className="text-center p-2 bg-slate-50 rounded-lg">
                <p className="text-lg font-bold text-green-600">{agent.recovered}</p>
                <p className="text-[10px] text-slate-500 uppercase">Recovered</p>
              </div>
              <div className="text-center p-2 bg-slate-50 rounded-lg">
                <p className="text-lg font-bold text-primary-600">{agent.recoveryRate}%</p>
                <p className="text-[10px] text-slate-500 uppercase">Rate</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Phone size={12} />
                <span>{agent.phone}</span>
              </div>
              <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">View Cases</button>
            </div>
          </div>
        ))}
      </div>

      {/* Workload Chart */}
      <ChartCard title="Agent Workload" subtitle="Active cases and recoveries per agent">
        <div className="h-64">
          <Bar
            data={workloadData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { position: 'top', labels: { boxWidth: 8, usePointStyle: true, pointStyle: 'circle', padding: 16, font: { size: 11 } } } },
              scales: { x: { grid: { display: false } }, y: { grid: { color: '#f1f5f9' }, beginAtZero: true } },
            }}
          />
        </div>
      </ChartCard>
    </div>
  )
}
