import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom'
import ApplicationHeader from './components/ApplicationHeader.jsx'
import HomePage from './pages/HomePage.jsx'
import NewLandPage from './pages/NewLandPage.jsx'
import EditLandPage from './pages/EditLandPage.jsx'
import LandDetailsPage from './pages/LandDetailsPage.jsx'
import ArchivedLandsPage from './pages/ArchivedLandsPage.jsx'
import EmptyStateMessage from './components/EmptyStateMessage.jsx'

/**
 * Wraps the details page so a change of :landId remounts it,
 * which re-reads the land from storage.
 */
function KeyedLandDetailsPage() {
  const { landId } = useParams()
  return <LandDetailsPage key={landId} />
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <ApplicationHeader />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/archive" element={<ArchivedLandsPage />} />
            <Route path="/lands/new" element={<NewLandPage />} />
            <Route path="/lands/:landId/edit" element={<EditLandPage />} />
            <Route path="/lands/:landId" element={<KeyedLandDetailsPage />} />
            <Route
              path="*"
              element={<EmptyStateMessage message="الصفحة المطلوبة غير موجودة." />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
