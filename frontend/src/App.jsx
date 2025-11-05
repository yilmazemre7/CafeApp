import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import EventGallery from './pages/EventGallery'
import HostDashboard from './pages/HostDashboard'
import UploadContent from './pages/UploadContent'
import './App.css'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/event/:eventId" element={<EventGallery />} />
        <Route path="/event/:eventId/upload" element={<UploadContent />} />
        <Route path="/host/dashboard" element={<HostDashboard />} />
      </Routes>
    </div>
  )
}

export default App
