import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashRouter, RouterProvider } from 'react-router-dom'
import { ProgressProvider } from './contexts/ProgressContext'
import { LanguageProvider } from './contexts/LanguageContext'
import { SettingsProvider } from './contexts/SettingsContext'
import './index.css'
import App from './App.tsx'
import HomePage from './pages/HomePage'
import LevelPage from './pages/LevelPage'
import KeyInsightPage from './pages/KeyInsightPage'
import AssessmentFlow from './components/assessment/AssessmentFlow'
import SettingsPage from './pages/SettingsPage'

const router = createHashRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'level/:id', element: <LevelPage /> },
      { path: 'key-insight', element: <KeyInsightPage /> },
      { path: 'assessment', element: <AssessmentFlow /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProgressProvider>
      <LanguageProvider>
        <SettingsProvider>
          <RouterProvider router={router} />
        </SettingsProvider>
      </LanguageProvider>
    </ProgressProvider>
  </StrictMode>,
)
