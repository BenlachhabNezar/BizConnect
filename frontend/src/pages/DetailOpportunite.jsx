
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import './DetailOpportunite.css'

function DetailOpportunite() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()

  const opportunite = location.state?.opportunite

  if (!opportunite || opportunite.id !== Number(id)) {
    return (
      <div className="detail-not-found">
        <h2>Opportunité introuvable</h2>
        <p>Cette opportunité n'est pas disponible.</p>
        <Link to="/opportunites">Retour aux opportunités</Link>
      </div>
    )
  }

  return (
    <div className="detail-opportunite-page">

      <header className="detail-header">
        <Link to="/" className="detail-logo">BizConnect</Link>

        <Link to="/opportunites" className="detail-back">
          Retour aux opportunités
        </Link>
      </header>

      <main className="detail-container">

        <button
          className="detail-return"
          onClick={() => navigate('/opportunites')}
        >
          ← Retour
        </button>

        <div className="detail-card">

          <span className="detail-type">
            {opportunite.type}
          </span>

          <h1>{opportunite.titre}</h1>

          <div className="detail-company">
            <div className="detail-company-icon">
              {opportunite.entreprise.charAt(0)}
            </div>

            <div>
              <h3>{opportunite.entreprise}</h3>
              <p>{opportunite.ville}, Maroc</p>
            </div>
          </div>

          <div className="detail-separator"></div>

          <h2>Description de l'opportunité</h2>
          <p className="detail-description">
            {opportunite.description}
          </p>

          <div className="detail-information">

            <div>
              <span>Type d'opportunité</span>
              <strong>{opportunite.type}</strong>
            </div>

            <div>
              <span>Localisation</span>
              <strong>{opportunite.ville}, Maroc</strong>
            </div>

            <div>
              <span>Date de publication</span>
              <strong>{opportunite.date}</strong>
            </div>

            <div>
              <span>Budget</span>
              <strong>{opportunite.budget}</strong>
            </div>

          </div>

          <button
            className="detail-contact-button"
            onClick={() =>
              alert('La fonctionnalité de contact sera connectée au backend prochainement.')
            }
          >
            Contacter l'entreprise
          </button>

        </div>

      </main>

    </div>
  )
}

export default DetailOpportunite
