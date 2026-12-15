import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Negociation.css'

function Negociation() {
  const [message, setMessage] = useState('')

  const [discussionActive, setDiscussionActive] = useState(0)

  const [discussions, setDiscussions] = useState([
    {
      entreprise: 'Tech Solutions',
      initiales: 'TS',
      sujet: 'Achat de matériel informatique',
      statut: 'En cours',
      messages: [
        {
          auteur: 'autre',
          contenu: 'Bonjour, nous sommes intéressés par votre offre de matériel informatique.',
          heure: '09:30'
        },
        {
          auteur: 'moi',
          contenu: 'Bonjour, merci pour votre intérêt. Nous pouvons discuter des conditions.',
          heure: '09:35'
        },
        {
          auteur: 'autre',
          contenu: 'Serait-il possible de bénéficier d’une réduction pour une commande importante ?',
          heure: '09:40'
        }
      ]
    },
    {
      entreprise: 'Green Energy Maroc',
      initiales: 'GE',
      sujet: 'Proposition de partenariat',
      statut: 'En attente',
      messages: [
        {
          auteur: 'autre',
          contenu: 'Nous souhaitons discuter d’un partenariat commercial avec votre entreprise.',
          heure: '10:15'
        }
      ]
    },
    {
      entreprise: 'Atlas Distribution',
      initiales: 'AD',
      sujet: 'Commande de produits',
      statut: 'Acceptée',
      messages: [
        {
          auteur: 'autre',
          contenu: 'Nous acceptons votre dernière proposition commerciale.',
          heure: '11:00'
        }
      ]
    }
  ])

  const discussion = discussions[discussionActive]

  function envoyerMessage(e) {
    e.preventDefault()

    if (message.trim() === '') {
      return
    }

    const maintenant = new Date().toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    })

    const nouvellesDiscussions = [...discussions]

    nouvellesDiscussions[discussionActive].messages.push({
      auteur: 'moi',
      contenu: message,
      heure: maintenant
    })

    setDiscussions(nouvellesDiscussions)
    setMessage('')
  }

  return (
    <div className="negociation-page">

      {/* En-tête */}
      <header className="negociation-header">
        <Link to="/" className="negociation-logo">
          BizConnect
        </Link>

        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/marketplace">Marketplace</Link>
          <Link to="/opportunites">Opportunités</Link>
          <Link to="/partenariats">Partenariats</Link>
        </nav>

        <Link to="/profil-entreprise" className="negociation-account">
          Mon compte
        </Link>
      </header>

      {/* Bannière */}
      <section className="negociation-banner">
        <div>
          <span>ESPACE COMMERCIAL</span>
          <h1>Négociation</h1>
          <p>
            Échangez avec les entreprises et négociez vos propositions
            commerciales en toute simplicité.
          </p>
        </div>
      </section>

      {/* Contenu principal */}
      <main className="negociation-container">

        <div className="negociation-title">
          <div>
            <h2>Mes discussions</h2>
            <p>Gérez vos échanges commerciaux avec les entreprises.</p>
          </div>

          <span className="discussion-count">
            {discussions.length} discussions
          </span>
        </div>

        <div className="negociation-content">

          {/* Liste des discussions */}
          <aside className="discussion-list">

            <div className="discussion-search">
              <input
                type="text"
                placeholder="Rechercher une entreprise..."
              />
            </div>

            {discussions.map((item, index) => (
              <div
                key={index}
                className={`discussion-item ${
                  discussionActive === index ? 'active' : ''
                }`}
                onClick={() => setDiscussionActive(index)}
              >
                <div className="discussion-avatar">
                  {item.initiales}
                </div>

                <div className="discussion-info">
                  <div className="discussion-name">
                    <h3>{item.entreprise}</h3>
                  </div>

                  <p>{item.sujet}</p>

                  <span className={`discussion-status ${item.statut.toLowerCase().replace(' ', '-')}`}>
                    {item.statut}
                  </span>
                </div>
              </div>
            ))}

          </aside>

          {/* Zone de conversation */}
          <section className="conversation">

            <div className="conversation-header">
              <div className="discussion-avatar">
                {discussion.initiales}
              </div>

              <div>
                <h3>{discussion.entreprise}</h3>
                <p>{discussion.sujet}</p>
              </div>

              <span className="conversation-status">
                {discussion.statut}
              </span>
            </div>

            <div className="conversation-body">

              <div className="conversation-date">
                Aujourd'hui
              </div>

              {discussion.messages.map((msg, index) => (
                <div
                  key={index}
                  className={`message ${
                    msg.auteur === 'moi' ? 'message-mine' : 'message-other'
                  }`}
                >
                  <p>{msg.contenu}</p>
                  <span>{msg.heure}</span>
                </div>
              ))}

            </div>

            {/* Formulaire d'envoi */}
            <form className="message-form" onSubmit={envoyerMessage}>
              <input
                type="text"
                placeholder="Écrire votre message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

              <button type="submit">
                Envoyer
              </button>
            </form>

          </section>

        </div>

        {/* Conditions commerciales */}
        <section className="negociation-conditions">
          <div>
            <h2>Conditions commerciales</h2>
            <p>
              Consultez les éléments à discuter avant de conclure un accord.
            </p>
          </div>

          <div className="conditions-grid">
            <div className="condition-card">
              <span>01</span>
              <h3>Prix proposé</h3>
              <p>Discuter du prix et des réductions possibles.</p>
            </div>

            <div className="condition-card">
              <span>02</span>
              <h3>Quantité</h3>
              <p>Définir la quantité des produits ou services.</p>
            </div>

            <div className="condition-card">
              <span>03</span>
              <h3>Livraison</h3>
              <p>Déterminer les délais et les conditions de livraison.</p>
            </div>

            <div className="condition-card">
              <span>04</span>
              <h3>Accord final</h3>
              <p>Confirmer les conditions acceptées par les deux entreprises.</p>
            </div>
          </div>
        </section>

      </main>

      <footer className="negociation-footer">
        © 2026 BizConnect. Tous droits réservés.
      </footer>

    </div>
  )
}

export default Negociation