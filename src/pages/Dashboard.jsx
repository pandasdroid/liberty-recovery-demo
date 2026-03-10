import { useMemo } from 'react'
import { Line, Doughnut, Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend, Filler } from 'chart.js'
import { Crosshair, TrendingUp, Percent, Clock, Users, Truck } from 'lucide-react'
import KpiCard from '../components/KpiCard'
import ChartCard from '../components/ChartCard'
import { getKpiStats, getMonthlyTrend, getStatusBreakdown, getAssetBreakdown, STATUS_CONFIG } from '../data/mockData'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend, Filler)

export default function Dashboard({ assignments }) {
  const stats = useMemo(() => getKpiStats(assignments), [assignments])
  const trend = useMemo(() => getMonthlyTrend(), [])
  const statusBreakdown = useMemo(() => getStatusBreakdown(assignments), [assignments])
  const assetBreakdown = useMemo(() => getAssetBreakdown(assignments), [assignments])

  const lineData = {
    labels: trend.map((t) => t.month),
    datasets: [
      { label: 'Assigned', data: trend.map((t) => t.assigned), borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.08)', tension: 0.4, fill: true },
      { label: 'Recovered', data: trend.map((t) => t.recovered), borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.08)', tension: 0.4, fill: true },
      { label: 'Delivered', data: trend.map((t) => t.delivered), borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.08)', tension: 0.4, fill: true },
    ],
  }

  const statusLabels = Object.keys(statusBreakdown).map((s) => STATUS_CONFIG[s]?.label || s)
  const statusColors = ['#3b82f6', '#f59e0b', '#f97316', '#10b981', '#8b5cf6', '#059669']
  const doughnutData = {
    labels: statusLabels,
    datasets: [{ data: Object.values(statusBreakdown), backgroundColor: statusColors, borderWidth: 0, hoverOffset: 6 }],
  }

  const barData = {
    labels: assetBreakdown.map((a) => a.type),
    datasets: [{ label: 'Cases', data: assetBreakdown.map((a) => a.count), backgroundColor: ['#3b82f6', '#f59e0b', '#06b6d4', '#8b5cf6', '#ef4444'], borderRadius: 6, barThickness: 36 }],
  }

  const chartOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { grid: { color: '#f1f5f9' }, beginAtZero: true } } }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <KpiCard icon={Crosshair} label="Active Cases" value={stats.activeCases} trend={12} trendLabel="Active cases" color="primary" />
        <KpiCard icon={TrendingUp} label="Recovered" value={stats.recoveredMonth} trend={8} trendLabel="Recovered this month" color="green" />
        <KpiCard icon={Percent} label="Recovery Rate" value={stats.recoveryRate} suffix="%" trend={3} trendLabel="Recovery rate" color="emerald" />
        <KpiCard icon={Clock} label="Avg Days" value={stats.avgDays} trendLabel="Avg days to recovery" color="amber" />
        <KpiCard icon={Users} label="In Field" value={stats.agentsInField} trendLabel="Agents in field" color="purple" />
        <KpiCard icon={Truck} label="Pending Delivery" value={stats.pendingDelivery} trendLabel="Awaiting lender pickup" color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <ChartCard title="Recovery Trend" subtitle="12-month overview" className="lg:col-span-3">
          <div className="h-64"><Line data={lineData} options={{ ...chartOpts, plugins: { legend: { display: true, position: 'top', labels: { boxWidth: 8, usePointStyle: true, pointStyle: 'circle', padding: 16, font: { size: 11 } } } } }} /></div>
        </ChartCard>
        <ChartCard title="Status Breakdown" subtitle="Current pipeline" className="lg:col-span-2">
          <div className="h-64 flex items-center justify-center"><Doughnut data={doughnutData} options={{ responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { position: 'bottom', labels: { boxWidth: 8, usePointStyle: true, pointStyle: 'circle', padding: 12, font: { size: 11 } } } } }} /></div>
        </ChartCard>
      </div>

      <ChartCard title="Cases by Asset Type" subtitle="Distribution across vehicle categories">
        <div className="h-56"><Bar data={barData} options={chartOpts} /></div>
      </ChartCard>
    </div>
  )
}
