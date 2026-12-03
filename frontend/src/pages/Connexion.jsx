
import { Link } from 'react-router-dom'
import './Connexion.css'

function Connexion() {
  return (
    <div className="connexion-page">

      <div className="connexion-image">
        <div className="connexion-overlay">
          <h1>Ravi de vous retrouver sur BizConnect</h1>
          <p>
            Connectez-vous à votre espace professionnel
            et découvrez de nouvelles opportunités commerciales.
          </p>
        </div>
      </div>

      <div className="connexion-form-container">

        <div className="connexion-form">

          <Link to="/" className="back-home">
            ← Retour à l'accueil
          </Link>

          <h2>Bienvenue !</h2>

          <p className="form-description">
            Connectez-vous à votre compte BizConnect.
          </p>

          <form onSubmit={(e) => e.preventDefault()}>

            <div className="form-group">
              <label>Adresse e-mail</label>
              <input
                type="email"
                placeholder="exemple@entreprise.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Mot de passe</label>
              <input
                type="password"
                placeholder="Votre mot de passe"
                required
              />
            </div>

            <div className="forgot-password">
              <Link to="/mot-de-passe-oublie">
                Mot de passe oublié ?
              </Link>
            </div>

            <button type="submit" className="connexion-button">
              Se connecter
            </button>

          </form>

          <p className="register-text">
            Vous n'avez pas encore de compte ?
            <Link to="/inscription"> Créer un compte</Link>
          </p>

        </div>
      </div>

    </div>
  )
}

export default Connexion
