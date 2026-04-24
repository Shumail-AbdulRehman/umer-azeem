import { useEffect, useState } from 'react'
import { ErrorState, LoadingState } from './components/DataState'
import PageTitle from './components/PageTitle'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import { getInitialPage, isValidPage } from './config/navigation'
import { useDashboardData } from './hooks/useDashboardData'
import { pageRegistry } from './pages/pageRegistry'

export default function App() {
  const [page, setPage] = useState(getInitialPage)
  const { data, error, loading } = useDashboardData()

  useEffect(() => {
    const onHashChange = () => setPage(getInitialPage())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (key) => {
    if (!isValidPage(key)) return
    window.location.hash = key
    setPage(key)
  }

  const ActivePage = pageRegistry[page] || pageRegistry.insights

  return (
    <div className="app-shell">
      <Sidebar page={page} onNavigate={navigate} />

      <main className="min-w-0">
        <Topbar page={page} />

        <div className="content">
          <PageTitle page={page} />
          {loading ? <LoadingState /> : null}
          {!loading && error ? <ErrorState error={error} /> : null}
          {!loading && !error && data ? <ActivePage data={data} /> : null}
        </div>
      </main>
    </div>
  )
}
