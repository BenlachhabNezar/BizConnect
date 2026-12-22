
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Accueil from './pages/Accueil'
import Inscription from './pages/Inscription'
import Connexion from './pages/Connexion'
import ProfilEntreprise from './pages/ProfilEntreprise'
import SmartMatching from './pages/SmartMatching'
import Marketplace from './pages/Marketplace'
import Opportunites from './pages/Opportunites'
import MotDePasseOublie from './pages/MotDePasseOublie'
import DetailProduit from './pages/DetailProduit'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/profil-entreprise" element={<ProfilEntreprise />} />
        <Route path="/smart-matching" element={<SmartMatching />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/opportunites" element={<Opportunites />} />
        <Route path="/mot-de-passe-oublie" element={<MotDePasseOublie />}/>
        <Route path="/detail-produit" element={<DetailProduit />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
