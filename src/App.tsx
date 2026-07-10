import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
import Apod from './pages/Apod'
import AsteroidTracker from './pages/AsteroidTracker'
import EarthViewer from './pages/EarthViewer'
import Missions from './pages/Missions'
import SpaceWeather from './pages/SpaceWeather'
import SatelliteExplorer from './pages/SatelliteExplorer'
import AiAssistant from './pages/AiAssistant'
import Analytics from './pages/Analytics'
import Education from './pages/Education'
import SearchPage from './pages/Search'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/apod" element={<Apod />} />
            <Route path="/asteroids" element={<AsteroidTracker />} />
            <Route path="/earth" element={<EarthViewer />} />
            <Route path="/missions" element={<Missions />} />
            <Route path="/weather" element={<SpaceWeather />} />
            <Route path="/satellites" element={<SatelliteExplorer />} />
            <Route path="/ai" element={<AiAssistant />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/education" element={<Education />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
