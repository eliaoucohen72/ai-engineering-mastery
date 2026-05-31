import { useEffect } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useProgress } from './contexts/ProgressContext'
import Header from './components/layout/Header'
import Sidebar from './components/layout/Sidebar'

export default function App() {
  const { appState } = useProgress()
  const navigate = useNavigate()
  const location = useLocation()

  // Redirect to assessment on first launch
  useEffect(() => {
    const isAssessmentRoute = location.pathname === '/assessment'
    if (!appState.assessmentCompleted && !isAssessmentRoute) {
      navigate('/assessment', { replace: true })
    }
  }, [appState.assessmentCompleted, location.pathname, navigate])

  return (
    <div className="bg-slate-900 min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1 min-h-0">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6 text-white">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
