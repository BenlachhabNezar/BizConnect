
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './SmartMatching.css'

function SmartMatching() {
  const [recherche, setRecherche] = useState('')
  const [secteur, setSecteur] = useState('Tous')

  const entreprises = [
    {
      id: 1,
      nom: 'Tech Solutions',
      initiales: 'TS',
      secteur: 'Technologies',
      ville: 'Casablanca',
      compatibilite: 96,
      description:
        'Entreprise spécialisée dans les solutions informatiques et le développement digital.'
    },
    {
      id: 2,
      nom: 'Atlas Distribution',
      initiales: 'AD',
      secteur: 'Commerce',
      ville: 'Rabat',
      compatibilite: 89,
      description:
        'Société spécialisée dans la distribution de produits et les échanges commerciaux.'
    },
    {
      id: 3,
      nom: 'Green Energy Maroc',
      initiales: 'GE',
      secteur: 'Énergie',
      ville: 'Marrakech',
      compatibilite: 84,
      description:
        'Entreprise proposant des solutions énergétiques et des projets durables.'
    },
    {
      id: 4,
      nom: 'Digital Partners',
      initiales: 'DP',
      secteur: 'Technologies',
      ville: 'Tanger',
      compatibilite: 78,
      description:
        'Société de conseil et de services numériques pour les professionnels.'
    }
  ]

  const entreprisesFiltrees = entreprises.filter((entreprise) => {
    const correspondRecherche =
      entreprise.nom.toLowerCase().includes(recherche.toLowerCase()) ||
      entreprise.ville.toLowerCase().includes(recherche.toLowerCase())

    const correspondSecteur =
      secteur === 'Tous' || entreprise.secteur === secteur

    return correspondRecherche && correspondSecteur
  })

  return (
    <div className="matching-page">

      {/* HEADER */}
      <header className="matching-header">
        <Link to="/" className="matching-logo">
          BizConnect
        </Link>

        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/profil-entreprise">Mon entreprise</Link>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/opportunites">Opportunités</Link>
        </nav>

        <Link to="/profil-entreprise" className="matching-account">
          Mon compte
        </Link>
      </header>

      {/* BANNIÈRE */}
      <section className="matching-banner">
        <div>
          <span>MISE EN RELATION INTELLIGENTE</span>
          <h1>Smart Matching</h1>
          <p>
            Découvrez les entreprises compatibles avec votre activité
            et développez de nouveaux partenariats professionnels.
          </p>
        </div>
      </section>

      {/* CONTENU */}
      <main className="matching-container">

        <div className="matching-intro">
          <div>
            <h2>Entreprises recommandées</h2>
            <p>
              Découvrez des partenaires potentiels adaptés à vos besoins.
            </p>
          </div>

          <div className="matching-total">
            {entreprisesFiltrees.length} entreprises trouvées
          </div>
        </div>

        {/* RECHERCHE ET FILTRE */}
        <section className="matching-filters">

          <div className="matching-search">
            <label htmlFor="search-company">Rechercher une entreprise</label>
            <input
              id="search-company"
              type="text"
              placeholder="Nom ou ville..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />
          </div>

          <div className="matching-select">
            <label htmlFor="sector-company">Secteur d'activité</label>
            <select
              id="sector-company"
              value={secteur}
              onChange={(e) => setSecteur(e.target.value)}
            >
              <option value="Tous">Tous les secteurs</option>
              <option value="Technologies">Technologies</option>
              <option value="Commerce">Commerce</option>
              <option value="Énergie">Énergie</option>
            </select>
          </div>

        </section>

        {/* LISTE DES ENTREPRISES */}
        <section className="matching-list">

          {entreprisesFiltrees.length > 0 ? (
            entreprisesFiltrees.map((entreprise) => (
              <article className="matching-card" key={entreprise.id}>

                <div className="matching-company-logo">
                  {entreprise.initiales}
                </div>

                <div className="matching-company-info">
                  <h3>{entreprise.nom}</h3>

                  <div className="company-details">
                    <span>{entreprise.secteur}</span>
                    <span>{entreprise.ville}, Maroc</span>
                  </div>

                  <p>{entreprise.description}</p>

                  <div className="matching-actions">
                    <Link
                      to="/profil-entreprise"
                      className="matching-profile-btn"
                    >
                      Voir le profil
                    </Link>

                    <button
                      className="matching-contact-btn"
                      onClick={() => alert('La fonction de contact sera reliée au Backend.')}
                    >
                      Contacter l'entreprise
                    </button>
                  </div>
                </div>

                <div className="compatibility">
                  <div className="compatibility-number">
                    {entreprise.compatibilite}%
                  </div>

                  <span>Compatibilité</span>

                  <div className="compatibility-bar">
                    <div
                      className="compatibility-progress"
                      style={{ width: `${entreprise.compatibilite}%` }}
                    ></div>
                  </div>
                </div>

              </article>
            ))
          ) : (
            <div className="matching-empty">
              <h3>Aucune entreprise trouvée</h3>
              <p>Essayez une autre recherche ou un autre secteur.</p>
            </div>
          )}

        </section>

      </main>

      {/* FOOTER */}
      <footer className="matching-footer">
        © 2026 BizConnect. Tous droits réservés.
      </footer>

    </div>
  )
}

export default SmartMatching
