
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Tes pages frontend
import Negociation from './pages/Negociation'
import Partenariats from './pages/Partenariats'
import Verification from './pages/Verification'
import Administration from './pages/Administration'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/negociation" element={<Negociation />} />
        <Route path="/partenariats" element={<Partenariats />} />
        <Route path="/verification" element={<Verification />} />
        <Route path="/administration" element={<Administration />} />

        <Route
          path="*"
          element={
            <div style={{ textAlign: 'center', marginTop: '100px' }}>
              <h1>404</h1>
              <h2>Page introuvable</h2>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
