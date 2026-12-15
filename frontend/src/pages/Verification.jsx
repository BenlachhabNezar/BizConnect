
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Verification.css'

function Verification() {
  const [documents, setDocuments] = useState({
    registre: null,
    identite: null,
    adresse: null
  })

  const [message, setMessage] = useState('')

  function handleFileChange(e) {
    const { name, files } = e.target

    if (files.length > 0) {
      setDocuments({
        ...documents,
        [name]: files[0]
      })
      setMessage('')
    }
  }

  function envoyerDocuments(e) {
    e.preventDefault()

    if (!documents.registre || !documents.identite || !documents.adresse) {
      setMessage('Veuillez sélectionner les trois documents.')
      return
    }

    setMessage('Vos documents sont prêts à être transmis au service de vérification.')
  }

  return (
    <div className="verification-page">

      {/* Header */}
      <header className="verification-header">
        <Link to="/" className="verification-logo">BizConnect</Link>

        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/opportunites">Opportunités</Link>
          <Link to="/partenariats">Partenariats</Link>
        </nav>

        <Link to="/profil-entreprise" className="verification-account">
          Mon compte
        </Link>
      </header>

      {/* Banner */}
      <section className="verification-banner">
        <span>SÉCURITÉ ET CONFIANCE</span>
        <h1>Vérification de l'entreprise</h1>
        <p>
          Confirmez les informations de votre entreprise pour renforcer
          la confiance avec les autres professionnels sur BizConnect.
        </p>
      </section>

      <main className="verification-container">

        {/* Status */}
        <section className="verification-status-card">
          <div className="status-icon">!</div>

          <div>
            <h2>Vérification non terminée</h2>
            <p>
              Sélectionnez les documents demandés pour préparer
              votre dossier de vérification.
            </p>
          </div>

          <span className="status-badge">En attente</span>
        </section>

        {/* Information */}
        <section className="verification-info">
          <h2>Pourquoi vérifier votre entreprise ?</h2>
          <p>
            La vérification permet de renforcer la crédibilité de votre
            profil et de rassurer les entreprises avec lesquelles vous
            souhaitez collaborer.
          </p>
        </section>

        {/* Documents */}
        <section className="verification-documents">
          <div className="verification-heading">
            <h2>Documents de l'entreprise</h2>
            <p>Sélectionnez les documents demandés pour votre dossier.</p>
          </div>

          <form onSubmit={envoyerDocuments}>

            <div className="document-card">
              <div className="document-number">01</div>

              <div className="document-content">
                <h3>Registre de commerce</h3>
                <p>Document permettant d'identifier l'entreprise.</p>

                <label className="file-button">
                  Choisir un fichier
                  <input
                    type="file"
                    name="registre"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                  />
                </label>

                {documents.registre && (
                  <span className="selected-file">
                    {documents.registre.name}
                  </span>
                )}
              </div>
            </div>

            <div className="document-card">
              <div className="document-number">02</div>

              <div className="document-content">
                <h3>Pièce d'identité du représentant</h3>
                <p>Document d'identification du représentant légal.</p>

                <label className="file-button">
                  Choisir un fichier
                  <input
                    type="file"
                    name="identite"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                  />
                </label>

                {documents.identite && (
                  <span className="selected-file">
                    {documents.identite.name}
                  </span>
                )}
              </div>
            </div>

            <div className="document-card">
              <div className="document-number">03</div>

              <div className="document-content">
                <h3>Justificatif d'adresse</h3>
                <p>Document indiquant l'adresse de l'entreprise.</p>

                <label className="file-button">
                  Choisir un fichier
                  <input
                    type="file"
                    name="adresse"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                  />
                </label>

                {documents.adresse && (
                  <span className="selected-file">
                    {documents.adresse.name}
                  </span>
                )}
              </div>
            </div>

            <div className="verification-note">
              Formats acceptés : PDF, JPG et PNG.
            </div>

            {message && (
              <p className="verification-message">{message}</p>
            )}

            <button type="submit" className="verification-submit">
              Envoyer les documents
            </button>

          </form>
        </section>

        {/* Process */}
        <section className="verification-process">
          <h2>Étapes de vérification</h2>

          <div className="process-grid">
            <div className="process-item">
              <span>01</span>
              <h3>Transmission</h3>
              <p>Sélection des documents de l'entreprise.</p>
            </div>

            <div className="process-item">
              <span>02</span>
              <h3>Examen</h3>
              <p>Analyse du dossier par l'administration.</p>
            </div>

            <div className="process-item">
              <span>03</span>
              <h3>Validation</h3>
              <p>Communication du résultat de vérification.</p>
            </div>
          </div>
        </section>

      </main>

      <footer className="verification-footer">
        © 2026 BizConnect. Tous droits réservés.
      </footer>

    </div>
  )
}

export default Verification
