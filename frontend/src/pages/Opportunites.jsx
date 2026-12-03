
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Opportunites.css'

function Opportunites() {
  const [recherche, setRecherche] = useState('')
  const [type, setType] = useState('Toutes')

  const opportunites = [
    {
      id: 1,
      titre: 'Recherche de fournisseur informatique',
      entreprise: 'Atlas Distribution',
      type: 'Recherche fournisseur',
      ville: 'Rabat',
      date: '01 Décembre 2026',
      description: 'Nous recherchons un fournisseur de matériel informatique pour développer notre activité.',
      budget: 'Budget à discuter'
    },
    {
      id: 2,
      titre: 'Offre de produits en gros',
      entreprise: 'Tech Solutions',
      type: 'Offre commerciale',
      ville: 'Casablanca',
      date: '28 Novembre 2026',
      description: 'Proposition de vente de matériel informatique en grandes quantités aux entreprises.',
      budget: 'À partir de 5 000 DH'
    },
    {
      id: 3,
      titre: 'Recherche de partenaire commercial',
      entreprise: 'Green Energy Maroc',
      type: 'Partenariat',
      ville: 'Marrakech',
      date: '25 Novembre 2026',
      description: 'Nous souhaitons collaborer avec des entreprises intéressées par les solutions énergétiques.',
      budget: 'À discuter'
    },
    {
      id: 4,
      titre: 'Vente de stock disponible',
      entreprise: 'Office Design',
      type: 'Offre commerciale',
      ville: 'Tanger',
      date: '22 Novembre 2026',
      description: 'Mobilier de bureau disponible en stock à des conditions commerciales intéressantes.',
      budget: 'À partir de 1 500 DH'
    }
  ]

  const opportunitesFiltrees = opportunites.filter((item) => {
    const correspondRecherche =
      item.titre.toLowerCase().includes(recherche.toLowerCase()) ||
      item.entreprise.toLowerCase().includes(recherche.toLowerCase()) ||
      item.ville.toLowerCase().includes(recherche.toLowerCase())

    const correspondType = type === 'Toutes' || item.type === type

    return correspondRecherche && correspondType
  })

  return (
    <div className="opportunites-page">

      {/* HEADER */}
      <header className="opportunites-header">
        <Link to="/" className="opportunites-logo">
          BizConnect
        </Link>

        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/smart-matching">Smart Matching</Link>
          <Link to="/partenariats">Partenariats</Link>
        </nav>

        <Link to="/profil-entreprise" className="opportunites-account">
          Mon compte
        </Link>
      </header>

      {/* BANNIÈRE */}
      <section className="opportunites-banner">
        <div>
          <span>DÉVELOPPEMENT COMMERCIAL</span>
          <h1>Opportunités commerciales</h1>
          <p>
            Découvrez de nouvelles offres, trouvez des fournisseurs
            et développez vos relations professionnelles.
          </p>
        </div>
      </section>

      {/* CONTENU */}
      <main className="opportunites-container">

        <div className="opportunites-heading">
          <div>
            <h2>Explorer les opportunités</h2>
            <p>Consultez les propositions publiées par les entreprises.</p>
          </div>

          <span className="opportunites-count">
            {opportunitesFiltrees.length} opportunités trouvées
          </span>
        </div>

        {/* RECHERCHE */}
        <section className="opportunites-filters">

          <div>
            <label htmlFor="op-search">Rechercher une opportunité</label>
            <input
              id="op-search"
              type="text"
              placeholder="Titre, entreprise ou ville..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="op-type">Type d'opportunité</label>
            <select
              id="op-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="Toutes">Tous les types</option>
              <option value="Recherche fournisseur">Recherche fournisseur</option>
              <option value="Offre commerciale">Offre commerciale</option>
              <option value="Partenariat">Partenariat</option>
            </select>
          </div>

        </section>

        {/* LISTE */}
        <section className="opportunites-list">

          {opportunitesFiltrees.length > 0 ? (
            opportunitesFiltrees.map((item) => (
              <article className="opportunite-card" key={item.id}>

                <div className="opportunite-main">
                  <span className="opportunite-type">{item.type}</span>

                  <h3>{item.titre}</h3>

                  <div className="opportunite-company">
                    {item.entreprise} · {item.ville}, Maroc
                  </div>

                  <p>{item.description}</p>

                  <div className="opportunite-details">
                    <span>{item.budget}</span>
                    <span>Publiée le {item.date}</span>
                  </div>
                </div>

                <div className="opportunite-action">
                  <button
                    onClick={() => alert('La page de détail de cette opportunité sera développée prochainement.')}
                  >
                    Voir les détails
                  </button>
                </div>

              </article>
            ))
          ) : (
            <div className="opportunites-empty">
              <h3>Aucune opportunité trouvée</h3>
              <p>Essayez de modifier votre recherche ou votre filtre.</p>
            </div>
          )}

        </section>

      </main>

      {/* FOOTER */}
      <footer className="opportunites-footer">
        © 2026 BizConnect. Tous droits réservés.
      </footer>

    </div>
  )
}

export default Opportunites
