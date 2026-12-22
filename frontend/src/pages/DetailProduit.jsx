
import { useLocation, Link } from 'react-router-dom'
import './DetailProduit.css'

function DetailProduit() {
  const location = useLocation()

  // Récupérer les informations du produit envoyé par Marketplace
  const produit = location.state?.produit || {
    nom: 'Ordinateur professionnel',
    categorie: 'Informatique',
    entreprise: 'Tech Solutions',
    prix: 4500,
    ville: 'Casablanca',
    quantite: 25,
    description:
      'Produit destiné aux entreprises. Contactez notre équipe pour obtenir plus d’informations sur les conditions commerciales.'
  }

  return (
    <div className="detail-page">

      <header className="detail-header">
        <Link to="/" className="detail-logo">BizConnect</Link>

        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/opportunites">Opportunités</Link>
          <Link to="/partenariats">Partenariats</Link>
        </nav>

        <Link to="/connexion" className="detail-account">
          Mon compte
        </Link>
      </header>

      <main className="detail-container">

        <Link to="/marketplace" className="detail-back">
          ← Retour à la Marketplace
        </Link>

        <section className="detail-content">

          <div className="detail-image">
            <img
              src={produit.image || 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900'}
              alt={produit.nom}
            />
          </div>

          <div className="detail-info">
            <span className="detail-category">
              {produit.categorie}
            </span>

            <h1>{produit.nom}</h1>

            <p className="detail-company">
              Proposé par : <strong>{produit.entreprise}</strong>
            </p>

            <h2>{produit.prix} DH</h2>

            <p className="detail-description">
              {produit.description}
            </p>

            <div className="detail-data">
              <div>
                <span>Quantité disponible</span>
                <strong>{produit.quantite} unités</strong>
              </div>

              <div>
                <span>Localisation</span>
                <strong>{produit.ville}</strong>
              </div>
            </div>

            <div className="detail-buttons">
              <Link to="/connexion" className="detail-contact">
                Contacter l'entreprise
              </Link>

              <Link to="/connexion" className="detail-request">
                Faire une demande
              </Link>
            </div>
          </div>

        </section>

      </main>

      <footer className="detail-footer">
        © 2026 BizConnect. Tous droits réservés.
      </footer>

    </div>
  )
}

export default DetailProduit
