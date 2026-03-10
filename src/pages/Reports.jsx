import { useMemo } from 'react'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from 'chart.js'
import { Building2, TrendingUp, Clock, Download, FileSpreadsheet } from 'lucide-react'
import ChartCard from '../components/ChartCard'
import { getLenderStats, getMonthlyTrend } from '../data/mockData'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip)

export default function Reports({ assignments }) {
  const lenderStats = useMemo(() => getLenderStats(assignments), [assignments])
  const trend = useMemo(() => getMonthlyTrend(), [])

  const trendData = {
    labels: trend.map((t) => t.month),
    datasets: [
      { label: 'Recovered', data: trend.map((t) => t.recovered), backgroundColor: '#10b981', borderRadius: 4, barThickness: 20 },
      { label: 'Delivered', data: trend.map((t) => t.delivered), backgroundColor: '#8b5cf6', borderRadius: 4, barThickness: 20 },
    ],
  }

  return (
    <div className="space-y-6">
      {/* Lender Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {lenderStats.map((lender) => (
          <div key={lender.id} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow animate-fade-up">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center">
                  <Building2 size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">{lender.name}</h3>
                  <p className="text-xs text-slate-400">{lender.contact}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500 mb-1">Total Cases</p>
                <p className="text-xl font-bold text-slate-800">{lender.totalCases}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500 mb-1">Recovered</p>
                <p className="text-xl font-bold text-green-600">{lender.recovered}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-1 mb-1">
                  <TrendingUp size={10} className="text-slate-500" />
                  <p className="text-xs text-slate-500">Recovery Rate</p>
                </div>
                <p className="text-xl font-bold text-primary-600">{lender.recoveryRate}%</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-1 mb-1">
                  <Clock size={10} className="text-slate-500" />
                  <p className="text-xs text-slate-500">Avg Days</p>
                </div>
                <p className="text-xl font-bold text-amber-600">{lender.avgDays}</p>
              </div>
            </div>

            <div className="flex gap-2 pt-3 border-t border-slate-100">
              <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-primary-50 text-primary-600 rounded-lg text-xs font-medium hover:bg-primary-100 transition-colors">
                <Download size={12} /> PDF Report
              </button>
              <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-medium hover:bg-slate-100 transition-colors">
                <FileSpreadsheet size={12} /> Export CSV
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Monthly Trend */}
      <ChartCard title="Monthly Recovery & Delivery Trend" subtitle="12-month performance across all lenders">
        <div className="h-64">
          <Bar
            data={trendData}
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
