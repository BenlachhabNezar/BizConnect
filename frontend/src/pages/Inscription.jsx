
import { Link } from 'react-router-dom'
import './Inscription.css'

function Inscription() {
  return (
    <div className="inscription-page">

      <div className="inscription-image">
        <div className="image-overlay">
          <h1>Bienvenue sur BizConnect</h1>
          <p>
            Connectez votre entreprise à de nouvelles
            opportunités commerciales.
          </p>
        </div>
      </div>

      <div className="inscription-form-container">

        <div className="inscription-form">

          <Link to="/" className="back-home">
            ← Retour à l'accueil
          </Link>

          <h2>Créer un compte</h2>
          <p className="form-description">
            Rejoignez notre plateforme professionnelle.
          </p>

          <form>
            <div className="form-group">
              <label>Nom de l'entreprise</label>
              <input
                type="text"
                placeholder="Ex : ABC Entreprise"
                required
              />
            </div>

            <div className="form-group">
              <label>Nom du responsable</label>
              <input
                type="text"
                placeholder="Votre nom complet"
                required
              />
            </div>

            <div className="form-group">
              <label>Adresse e-mail professionnelle</label>
              <input
                type="email"
                placeholder="exemple@entreprise.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Téléphone</label>
              <input
                type="tel"
                placeholder="Votre numéro de téléphone"
                required
              />
            </div>

            <div className="form-group">
              <label>Mot de passe</label>
              <input
                type="password"
                placeholder="Créer un mot de passe"
                required
              />
            </div>

            <button type="submit" className="inscription-button">
              Créer mon compte
            </button>
          </form>

          <p className="login-text">
            Vous avez déjà un compte ?
            <Link to="/connexion"> Se connecter</Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Inscription
