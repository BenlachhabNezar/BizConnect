
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Marketplace.css'
import { useNavigate } from 'react-router-dom'

function Marketplace() {
  const [recherche, setRecherche] = useState('')
  const [categorie, setCategorie] = useState('Toutes')
  const navigate = useNavigate()

  const produits = [
    {
      id: 1,
      nom: 'Ordinateur portable professionnel',
      entreprise: 'Tech Solutions',
      categorie: 'Informatique',
      prix: '8 500 DH',
      ville: 'Casablanca',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=85',
      description: 'Ordinateur portable adapté aux professionnels et aux entreprises.'
    },
    {
      id: 2,
      nom: 'Mobilier de bureau',
      entreprise: 'Office Design',
      categorie: 'Mobilier',
      prix: '2 400 DH',
      ville: 'Rabat',
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=85',
      description: 'Mobilier moderne pour aménager vos espaces professionnels.'
    },
    {
      id: 3,
      nom: 'Équipement industriel',
      entreprise: 'Industrial Maroc',
      categorie: 'Industrie',
      prix: '12 000 DH',
      ville: 'Tanger',
      image: 'https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=800&q=85',
      description: 'Équipement destiné aux activités industrielles.'
    },
    {
      id: 4,
      nom: 'Écran professionnel',
      entreprise: 'Digital Partners',
      categorie: 'Informatique',
      prix: '3 200 DH',
      ville: 'Marrakech',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=85',
      description: 'Écran haute qualité pour les espaces de travail.'
    },
    {
      id: 5,
      nom: 'Fauteuil de bureau',
      entreprise: 'Office Design',
      categorie: 'Mobilier',
      prix: '1 150 DH',
      ville: 'Rabat',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk7WEPMsJj0iT16wKGjXwhZ8yOxEebhgtUPz0yxWq39AyUH6I8csUP4j0&s=10',
      description: 'Fauteuil confortable pour un environnement professionnel.'
    },
    {
      id: 6,
      nom: 'Matériel électrique',
      entreprise: 'Electro Pro',
      categorie: 'Équipement',
      prix: '950 DH',
      ville: 'Fès',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShEJEj2SwfqCq04_1hDUsn_8Nf9cd3IxmaaKux607fKw&s=10',
      description: 'Matériel et accessoires pour les installations électriques.'
    }
  ]

  const produitsFiltres = produits.filter((produit) => {
    const correspondRecherche =
      produit.nom.toLowerCase().includes(recherche.toLowerCase()) ||
      produit.entreprise.toLowerCase().includes(recherche.toLowerCase())

    const correspondCategorie =
      categorie === 'Toutes' || produit.categorie === categorie

    return correspondRecherche && correspondCategorie
  })

  return (
    <div className="marketplace-page">

      {/* HEADER */}
      <header className="marketplace-header">
        <Link to="/" className="marketplace-logo">
          BizConnect
        </Link>

        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/smart-matching">Smart Matching</Link>
          <Link to="/opportunites">Opportunités</Link>
          <Link to="/partenariats">Partenariats</Link>
        </nav>

        <Link to="/profil-entreprise" className="marketplace-account">
          Mon entreprise
        </Link>
      </header>

      {/* BANNIÈRE */}
      <section className="marketplace-banner">
        <div className="marketplace-banner-content">
          <span>ESPACE COMMERCIAL B2B</span>
          <h1>Marketplace BizConnect</h1>
          <p>
            Découvrez des produits proposés par des entreprises
            et développez vos échanges commerciaux.
          </p>
        </div>
      </section>

      {/* CONTENU */}
      <main className="marketplace-container">

        <div className="marketplace-heading">
          <div>
            <h2>Découvrez nos produits</h2>
            <p>
              Explorez les offres disponibles auprès des entreprises.
            </p>
          </div>

          <div className="product-count">
            {produitsFiltres.length} produits trouvés
          </div>
        </div>

        {/* RECHERCHE ET FILTRES */}
        <section className="marketplace-filters">

          <div className="marketplace-search">
            <label htmlFor="product-search">Rechercher un produit</label>
            <input
              id="product-search"
              type="text"
              placeholder="Nom du produit ou entreprise..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />
          </div>

          <div className="marketplace-category">
            <label htmlFor="product-category">Catégorie</label>
            <select
              id="product-category"
              value={categorie}
              onChange={(e) => setCategorie(e.target.value)}
            >
              <option value="Toutes">Toutes les catégories</option>
              <option value="Informatique">Informatique</option>
              <option value="Mobilier">Mobilier</option>
              <option value="Industrie">Industrie</option>
              <option value="Équipement">Équipement</option>
            </select>
          </div>

        </section>

        {/* PRODUITS */}
        <section className="products-grid">

          {produitsFiltres.length > 0 ? (
            produitsFiltres.map((produit) => (
              <article className="marketplace-product-card" key={produit.id}>

                <div className="product-image">
                  <img src={produit.image} alt={produit.nom} />
                  <span className="product-category">
                    {produit.categorie}
                  </span>
                </div>

                <div className="product-content">
                  <span className="product-company">
                    {produit.entreprise} · {produit.ville}
                  </span>

                  <h3>{produit.nom}</h3>

                  <p>{produit.description}</p>

                  <div className="product-bottom">
                    <strong>{produit.prix}</strong>

                    <button onClick={() => navigate('/detail-produit', {state: { produit: produit } })} >
                           Voir le produit
                    </button>
                  </div>
                </div>

              </article>
            ))
          ) : (
            <div className="marketplace-empty">
              <h3>Aucun produit trouvé</h3>
              <p>Essayez une autre recherche ou une autre catégorie.</p>
            </div>
          )}

        </section>

      </main>

      {/* FOOTER */}
      <footer className="marketplace-footer">
        © 2026 BizConnect. Tous droits réservés.
      </footer>

    </div>
  )
}

export default Marketplace
