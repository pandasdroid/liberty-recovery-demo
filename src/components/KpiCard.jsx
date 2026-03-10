import { useEffect, useRef, useState } from 'react'

export default function KpiCard({ icon: Icon, label, value, suffix = '', trend, trendLabel, color = 'primary' }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)
  const animated = useRef(false)

  useEffect(() => {
    const target = typeof value === 'number' ? value : parseFloat(value)
    if (isNaN(target)) { setDisplay(value); return }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true
        const duration = 800
        const start = performance.now()
        const step = (now) => {
          const elapsed = now - start
          const progress = Math.min(elapsed / duration, 1)
          const ease = 1 - Math.pow(1 - progress, 3)
          setDisplay(Number.isInteger(target) ? Math.round(ease * target) : (ease * target).toFixed(1))
          if (progress < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.3 })

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  const colors = {
    primary: 'bg-primary-50 text-primary-600',
    green: 'bg-green-50 text-green-600',
    amber: 'bg-amber-50 text-amber-600',
    purple: 'bg-purple-50 text-purple-600',
    red: 'bg-red-50 text-red-600',
    emerald: 'bg-emerald-50 text-emerald-600',
  }

  return (
    <div ref={ref} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow duration-200 animate-fade-up">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2.5 rounded-lg ${colors[color] || colors.primary}`}>
          <Icon size={20} />
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${trend >= 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-slate-800">{display}{suffix}</p>
      <p className="text-xs text-slate-500 mt-1">{trendLabel || label}</p>
    </div>
  )
}
