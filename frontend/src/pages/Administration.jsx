
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Administration.css'

function Administration() {
  const [recherche, setRecherche] = useState('')
  const [filtre, setFiltre] = useState('Tous')

  const [entreprises, setEntreprises] = useState([
    {
      id: 1,
      nom: 'Atlas Solutions',
      secteur: 'Technologies',
      ville: 'Rabat',
      statut: 'Vérifiée'
    },
    {
      id: 2,
      nom: 'Tech Solutions',
      secteur: 'Informatique',
      ville: 'Casablanca',
      statut: 'En attente'
    },
    {
      id: 3,
      nom: 'Green Energy Maroc',
      secteur: 'Énergie',
      ville: 'Rabat',
      statut: 'Vérifiée'
    },
    {
      id: 4,
      nom: 'Office Design',
      secteur: 'Mobilier',
      ville: 'Tanger',
      statut: 'Non vérifiée'
    },
    {
      id: 5,
      nom: 'Atlas Distribution',
      secteur: 'Commerce',
      ville: 'Marrakech',
      statut: 'Vérifiée'
    }
  ])

  function changerStatut(id, nouveauStatut) {
    setEntreprises(
      entreprises.map((entreprise) =>
        entreprise.id === id
          ? { ...entreprise, statut: nouveauStatut }
          : entreprise
      )
    )
  }

  const entreprisesFiltrees = entreprises.filter((entreprise) => {
    const correspondRecherche =
      entreprise.nom.toLowerCase().includes(recherche.toLowerCase()) ||
      entreprise.secteur.toLowerCase().includes(recherche.toLowerCase())

    const correspondFiltre =
      filtre === 'Tous' || entreprise.statut === filtre

    return correspondRecherche && correspondFiltre
  })

  return (
    <div className="admin-page">

      {/* Sidebar */}
      <aside className="admin-sidebar">
        <Link to="/" className="admin-logo">BizConnect</Link>

        <p className="admin-menu-title">MENU PRINCIPAL</p>

        <nav className="admin-menu">
          <a href="#dashboard" className="selected">Tableau de bord</a>
          <a href="#entreprises">Entreprises</a>
          <a href="#verification">Vérifications</a>
          <a href="#produits">Produits</a>
          <a href="#utilisateurs">Utilisateurs</a>
          <a href="#parametres">Paramètres</a>
        </nav>

        <div className="admin-sidebar-bottom">
          <Link to="/">Retour au site</Link>
        </div>
      </aside>

      {/* Main */}
      <main className="admin-main">

        <header className="admin-topbar">
          <div>
            <h1>Administration</h1>
            <p>Gestion et supervision de la plateforme BizConnect.</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">AD</div>
            <div>
              <strong>Administrateur</strong>
              <span>Espace administration</span>
            </div>
          </div>
        </header>

        {/* Dashboard */}
        <section id="dashboard" className="admin-section">
          <h2>Vue générale</h2>
          <p className="admin-description">
            Voici un aperçu de l'activité de la plateforme.
          </p>

          <div className="admin-stats">
            <div className="admin-stat-card">
              <span>Entreprises</span>
              <strong>{entreprises.length}</strong>
              <small>Entreprises enregistrées</small>
            </div>

            <div className="admin-stat-card">
              <span>Vérifiées</span>
              <strong>
                {entreprises.filter(e => e.statut === 'Vérifiée').length}
              </strong>
              <small>Profils validés</small>
            </div>

            <div className="admin-stat-card">
              <span>En attente</span>
              <strong>
                {entreprises.filter(e => e.statut === 'En attente').length}
              </strong>
              <small>Dossiers à examiner</small>
            </div>

            <div className="admin-stat-card">
              <span>Non vérifiées</span>
              <strong>
                {entreprises.filter(e => e.statut === 'Non vérifiée').length}
              </strong>
              <small>Profils non validés</small>
            </div>
          </div>
        </section>

        {/* Entreprises */}
        <section id="entreprises" className="admin-section">
          <div className="admin-section-heading">
            <div>
              <h2>Gestion des entreprises</h2>
              <p className="admin-description">
                Consultez les entreprises inscrites sur BizConnect.
              </p>
            </div>
          </div>

          <div className="admin-filters">
            <input
              type="text"
              placeholder="Rechercher une entreprise..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />

            <select
              value={filtre}
              onChange={(e) => setFiltre(e.target.value)}
            >
              <option value="Tous">Tous les statuts</option>
              <option value="Vérifiée">Vérifiées</option>
              <option value="En attente">En attente</option>
              <option value="Non vérifiée">Non vérifiées</option>
            </select>
          </div>

          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Entreprise</th>
                  <th>Secteur</th>
                  <th>Ville</th>
                  <th>Statut</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {entreprisesFiltrees.map((entreprise) => (
                  <tr key={entreprise.id}>
                    <td>{entreprise.nom}</td>
                    <td>{entreprise.secteur}</td>
                    <td>{entreprise.ville}</td>
                    <td>
                      <span className={`admin-status ${entreprise.statut.toLowerCase().replace(' ', '-')}`}>
                        {entreprise.statut}
                      </span>
                    </td>
                    <td>
                      <select
                        value={entreprise.statut}
                        onChange={(e) =>
                          changerStatut(entreprise.id, e.target.value)
                        }
                      >
                        <option value="Vérifiée">Vérifiée</option>
                        <option value="En attente">En attente</option>
                        <option value="Non vérifiée">Non vérifiée</option>
                      </select>
                    </td>
                  </tr>
                ))}

                {entreprisesFiltrees.length === 0 && (
                  <tr>
                    <td colSpan="5" className="admin-empty">
                      Aucune entreprise trouvée.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Activités */}
        <section id="verification" className="admin-section">
          <h2>Suivi des vérifications</h2>
          <p className="admin-description">
            Consultez les dossiers des entreprises en attente de validation.
          </p>

          <div className="admin-notice">
            <div>
              <strong>
                {entreprises.filter(e => e.statut === 'En attente').length}
                {' '}dossier(s) en attente
              </strong>
              <p>Les dossiers doivent être examinés par l'administrateur.</p>
            </div>

            <Link to="/verification">Voir la page de vérification</Link>
          </div>
        </section>

        <footer className="admin-footer">
          © 2026 BizConnect - Administration
        </footer>

      </main>
    </div>
  )
}

export default Administration
