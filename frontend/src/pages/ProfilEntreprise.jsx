
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './ProfilEntreprise.css'

function ProfilEntreprise() {
  const [modifier, setModifier] = useState(false)

  const [entreprise, setEntreprise] = useState({
    nom: 'Atlas Solutions',
    secteur: 'Technologies et services informatiques',
    ville: 'Rabat, Maroc',
    email: 'contact@atlassolutions.ma',
    telephone: '+212 6 00 00 00 00',
    description:
      'Atlas Solutions accompagne les entreprises dans leur transformation numérique et propose des solutions technologiques adaptées à leurs besoins.'
  })

  function handleChange(e) {
    setEntreprise({
      ...entreprise,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="profil-page">

      {/* EN-TÊTE */}
      <header className="profil-header">
        <Link to="/" className="profil-logo">
          BizConnect
        </Link>

        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/opportunites">Opportunités</Link>
        </nav>

        <Link to="/connexion" className="profil-account">
          Mon compte
        </Link>
      </header>

      {/* BANNIÈRE */}
      <section className="profil-banner">
        <div className="banner-text">
          <span>ESPACE ENTREPRISE</span>
          <h1>Profil de l'entreprise</h1>
          <p>Présentez votre entreprise et développez votre réseau professionnel.</p>
        </div>
      </section>

      {/* INFORMATIONS PRINCIPALES */}
      <main className="profil-container">

        <section className="company-header">

          <div className="company-logo">
            AS
          </div>

          <div className="company-title">
            <h2>{entreprise.nom}</h2>
            <p>{entreprise.secteur}</p>
            <span className="verified-status">
              Profil entreprise
            </span>
          </div>

          <button
            className="edit-button"
            onClick={() => setModifier(!modifier)}
          >
            {modifier ? 'Annuler' : 'Modifier le profil'}
          </button>

        </section>

        {/* INFORMATIONS */}
        <section className="profil-content">

          <div className="profil-main">

            <div className="profil-card">
              <h3>À propos de l'entreprise</h3>

              {modifier ? (
                <textarea
                  name="description"
                  value={entreprise.description}
                  onChange={handleChange}
                  rows="5"
                />
              ) : (
                <p>{entreprise.description}</p>
              )}
            </div>

            <div className="profil-card">
              <h3>Informations générales</h3>

              <div className="information-grid">

                <div className="information-item">
                  <span>Secteur d'activité</span>
                  {modifier ? (
                    <input
                      name="secteur"
                      value={entreprise.secteur}
                      onChange={handleChange}
                    />
                  ) : (
                    <strong>{entreprise.secteur}</strong>
                  )}
                </div>

                <div className="information-item">
                  <span>Ville</span>
                  {modifier ? (
                    <input
                      name="ville"
                      value={entreprise.ville}
                      onChange={handleChange}
                    />
                  ) : (
                    <strong>{entreprise.ville}</strong>
                  )}
                </div>

                <div className="information-item">
                  <span>Adresse e-mail</span>
                  {modifier ? (
                    <input
                      name="email"
                      type="email"
                      value={entreprise.email}
                      onChange={handleChange}
                    />
                  ) : (
                    <strong>{entreprise.email}</strong>
                  )}
                </div>

                <div className="information-item">
                  <span>Téléphone</span>
                  {modifier ? (
                    <input
                      name="telephone"
                      value={entreprise.telephone}
                      onChange={handleChange}
                    />
                  ) : (
                    <strong>{entreprise.telephone}</strong>
                  )}
                </div>

              </div>

              {modifier && (
                <button
                  className="save-button"
                  onClick={() => setModifier(false)}
                >
                  Enregistrer les modifications
                </button>
              )}
            </div>

            <div className="profil-card">
              <h3>Produits et services</h3>

              <div className="product-placeholder">
                <div className="product-number">01</div>
                <div>
                  <h4>Solutions informatiques</h4>
                  <p>Services et accompagnement technologique pour les entreprises.</p>
                </div>
              </div>

              <div className="product-placeholder">
                <div className="product-number">02</div>
                <div>
                  <h4>Conseil et transformation digitale</h4>
                  <p>Accompagnement des entreprises dans leurs projets numériques.</p>
                </div>
              </div>
            </div>

          </div>

          {/* COLONNE DROITE */}
          <aside className="profil-sidebar">

            <div className="profil-card">
              <h3>Résumé du profil</h3>

              <div className="profile-stat">
                <strong>Entreprise</strong>
                <span>Type de compte</span>
              </div>

              <div className="profile-stat">
                <strong>Rabat</strong>
                <span>Localisation</span>
              </div>

              <div className="profile-stat">
                <strong>Informatique</strong>
                <span>Secteur d'activité</span>
              </div>
            </div>

            <div className="profil-card help-card">
              <h3>Développez votre réseau</h3>
              <p>
                Découvrez des entreprises compatibles avec
                votre activité grâce à BizConnect.
              </p>
              <Link to="/smart-matching">
                Découvrir Smart Matching →
              </Link>
            </div>

          </aside>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="profil-footer">
        © 2026 BizConnect. Tous droits réservés.
      </footer>

    </div>
  )
}

export default ProfilEntreprise
