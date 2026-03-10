import { useState, useMemo } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Assignments from './pages/Assignments'
import MapView from './pages/MapView'
import Agents from './pages/Agents'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import { generateAssignments } from './data/mockData'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const assignments = useMemo(() => generateAssignments(24), [])

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:ml-64">
        <Header onMenuClick={() => setSidebarOpen(true)} pathname={location.pathname} />
        <main className="p-4 sm:p-6">
          <Routes>
            <Route path="/" element={<Dashboard assignments={assignments} />} />
            <Route path="/assignments" element={<Assignments assignments={assignments} />} />
            <Route path="/map" element={<MapView assignments={assignments} />} />
            <Route path="/agents" element={<Agents assignments={assignments} />} />
            <Route path="/reports" element={<Reports assignments={assignments} />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
