import { useState } from 'react'
import { Link } from 'react-router-dom'
import './MotDePasseOublie.css'

function MotDePasseOublie() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!email) {
      setMessage('Veuillez saisir votre adresse e-mail.')
      return
    }

    setMessage('Une demande de réinitialisation a été préparée.')
  }

  return (
    <div className="forgot-page">
      <div className="forgot-card">
        <Link to="/" className="forgot-logo">BizConnect</Link>

        <h1>Mot de passe oublié ?</h1>

        <p>
          Entrez votre adresse e-mail pour demander la réinitialisation
          de votre mot de passe.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Adresse e-mail</label>

          <input
            type="email"
            placeholder="exemple@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">
            Envoyer la demande
          </button>
        </form>

        {message && <p className="forgot-message">{message}</p>}

        <Link to="/connexion" className="back-login">
          Retour à la connexion
        </Link>
      </div>
    </div>
  )
}

export default MotDePasseOublie