
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Partenariats.css'

function Partenariats() {
  const [recherche, setRecherche] = useState('')
  const [filtre, setFiltre] = useState('Tous')

  const [partenariats] = useState([
    {
      id: 1,
      entreprise: 'Tech Solutions',
      secteur: 'Technologies',
      ville: 'Casablanca',
      description: 'Collaboration pour la distribution de matériel informatique.',
      statut: 'Actif',
      date: '10 Décembre 2026',
      initiales: 'TS'
    },
    {
      id: 2,
      entreprise: 'Green Energy Maroc',
      secteur: 'Énergie',
      ville: 'Rabat',
      description: 'Projet commun autour des solutions énergétiques durables.',
      statut: 'En attente',
      date: '08 Décembre 2026',
      initiales: 'GE'
    },
    {
      id: 3,
      entreprise: 'Atlas Distribution',
      secteur: 'Commerce',
      ville: 'Marrakech',
      description: 'Accord de collaboration pour la distribution de produits.',
      statut: 'Actif',
      date: '05 Décembre 2026',
      initiales: 'AD'
    },
    {
      id: 4,
      entreprise: 'Office Design',
      secteur: 'Mobilier',
      ville: 'Tanger',
      description: 'Partenariat pour la fourniture de mobilier professionnel.',
      statut: 'Terminé',
      date: '01 Décembre 2026',
      initiales: 'OD'
    }
  ])

  const partenariatsFiltres = partenariats.filter((item) => {
    const correspondRecherche =
      item.entreprise.toLowerCase().includes(recherche.toLowerCase()) ||
      item.secteur.toLowerCase().includes(recherche.toLowerCase())

    const correspondStatut =
      filtre === 'Tous' || item.statut === filtre

    return correspondRecherche && correspondStatut
  })

  return (
    <div className="partenariats-page">

      {/* En-tête */}
      <header className="partenariats-header">
        <Link to="/" className="partenariats-logo">
          BizConnect
        </Link>

        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/opportunites">Opportunités</Link>
          <Link to="/negociation">Négociation</Link>
        </nav>

        <Link to="/profil-entreprise" className="partenariats-account">
          Mon compte
        </Link>
      </header>

      {/* Bannière */}
      <section className="partenariats-banner">
        <span>RÉSEAU PROFESSIONNEL</span>
        <h1>Mes partenariats</h1>
        <p>
          Développez vos relations commerciales et construisez
          des collaborations durables avec d'autres entreprises.
        </p>
      </section>

      <main className="partenariats-container">

        {/* Introduction */}
        <div className="partenariats-title">
          <div>
            <h2>Gestion des partenariats</h2>
            <p>Consultez et gérez vos collaborations professionnelles.</p>
          </div>

          <Link to="/smart-matching" className="partner-button">
            Trouver des partenaires
          </Link>
        </div>

        {/* Statistiques */}
        <section className="partenariats-stats">
          <div className="partner-stat">
            <span>Total des partenariats</span>
            <strong>{partenariats.length}</strong>
            <small>Collaborations enregistrées</small>
          </div>

          <div className="partner-stat">
            <span>Partenariats actifs</span>
            <strong>
              {partenariats.filter(p => p.statut === 'Actif').length}
            </strong>
            <small>Collaborations en cours</small>
          </div>

          <div className="partner-stat">
            <span>En attente</span>
            <strong>
              {partenariats.filter(p => p.statut === 'En attente').length}
            </strong>
            <small>Demandes à traiter</small>
          </div>

          <div className="partner-stat">
            <span>Terminés</span>
            <strong>
              {partenariats.filter(p => p.statut === 'Terminé').length}
            </strong>
            <small>Collaborations clôturées</small>
          </div>
        </section>

        {/* Recherche et filtres */}
        <section className="partner-filters">
          <input
            type="text"
            placeholder="Rechercher une entreprise ou un secteur..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />

          <select
            value={filtre}
            onChange={(e) => setFiltre(e.target.value)}
          >
            <option value="Tous">Tous les partenariats</option>
            <option value="Actif">Actifs</option>
            <option value="En attente">En attente</option>
            <option value="Terminé">Terminés</option>
          </select>
        </section>

        {/* Liste */}
        <section className="partner-list">
          {partenariatsFiltres.length > 0 ? (
            partenariatsFiltres.map((item) => (
              <article className="partner-card" key={item.id}>

                <div className="partner-company">
                  <div className="partner-avatar">
                    {item.initiales}
                  </div>

                  <div>
                    <h3>{item.entreprise}</h3>
                    <p>{item.secteur} · {item.ville}</p>
                  </div>
                </div>

                <p className="partner-description">
                  {item.description}
                </p>

                <div className="partner-details">
                  <span>Date : {item.date}</span>

                  <span className={`partner-status ${item.statut.toLowerCase().replace(' ', '-')}`}>
                    {item.statut}
                  </span>
                </div>

                <div className="partner-actions">
                  <Link to="/negociation">
                    Voir la discussion
                  </Link>
                  <Link to="/profil-entreprise">
                    Voir le profil
                  </Link>
                </div>

              </article>
            ))
          ) : (
            <div className="partner-empty">
              <h3>Aucun partenariat trouvé</h3>
              <p>Essayez une autre recherche ou modifiez le filtre.</p>
            </div>
          )}
        </section>

      </main>

      <footer className="partenariats-footer">
        © 2026 BizConnect. Tous droits réservés.
      </footer>

    </div>
  )
}

export default Partenariats
