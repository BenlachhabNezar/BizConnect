
import { Link } from 'react-router-dom'
import './Dashboard.css'

function Dashboard() {
  const activites = [
    {
      titre: 'Nouvelle demande de partenariat',
      entreprise: 'Green Energy Maroc',
      date: 'Aujourd’hui',
      statut: 'En attente'
    },
    {
      titre: 'Nouveau message commercial',
      entreprise: 'Tech Solutions',
      date: 'Aujourd’hui',
      statut: 'Nouveau'
    },
    {
      titre: 'Produit consulté',
      entreprise: 'Atlas Distribution',
      date: 'Hier',
      statut: 'Consulté'
    },
    {
      titre: 'Partenariat confirmé',
      entreprise: 'Office Design',
      date: '10 Décembre 2026',
      statut: 'Confirmé'
    }
  ]

  const raccourcis = [
    {
      titre: 'Marketplace',
      description: 'Consultez les produits et les offres commerciales.',
      lien: '/marketplace',
      numero: '01'
    },
    {
      titre: 'Smart Matching',
      description: 'Découvrez des entreprises compatibles avec votre activité.',
      lien: '/smart-matching',
      numero: '02'
    },
    {
      titre: 'Opportunités',
      description: 'Explorez les nouvelles opportunités commerciales.',
      lien: '/opportunites',
      numero: '03'
    },
    {
      titre: 'Partenariats',
      description: 'Suivez vos collaborations professionnelles.',
      lien: '/partenariats',
      numero: '04'
    }
  ]

  return (
    <div className="dashboard-page">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">

        <Link to="/" className="dashboard-logo">
          BizConnect
        </Link>

        <p className="dashboard-menu-title">ESPACE ENTREPRISE</p>

        <nav className="dashboard-menu">
          <Link to="/dashboard" className="active">
            Tableau de bord
          </Link>

          <Link to="/profil-entreprise">
            Profil entreprise
          </Link>

          <Link to="/marketplace">
            Marketplace
          </Link>

          <Link to="/opportunites">
            Opportunités
          </Link>

          <Link to="/smart-matching">
            Smart Matching
          </Link>

          <Link to="/negociation">
            Négociation
          </Link>

          <Link to="/partenariats">
            Partenariats
          </Link>

          <Link to="/verification">
            Vérification
          </Link>
        </nav>

        <div className="dashboard-sidebar-bottom">
          <Link to="/">Retour à l'accueil</Link>
        </div>

      </aside>

      {/* Contenu principal */}
      <main className="dashboard-main">

        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1>Tableau de bord</h1>
            <p>Bienvenue dans votre espace entreprise BizConnect.</p>
          </div>

          <Link to="/profil-entreprise" className="dashboard-account">
            <div className="dashboard-avatar">AS</div>
            <div>
              <strong>Atlas Solutions</strong>
              <span>Mon profil</span>
            </div>
          </Link>
        </header>

        {/* Welcome */}
        <section className="dashboard-welcome">
          <div>
            <span>ESPACE PROFESSIONNEL</span>
            <h2>Développez votre activité avec BizConnect</h2>
            <p>
              Retrouvez vos informations, vos échanges et vos opportunités
              commerciales depuis un seul espace.
            </p>
            <Link to="/smart-matching">
              Découvrir des partenaires
            </Link>
          </div>

          <div className="welcome-decoration">
            <div className="decoration-box">
              <span>Votre réseau</span>
              <strong>BizConnect</strong>
              <small>Connectez-vous aux entreprises</small>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="dashboard-section">
          <div className="dashboard-section-title">
            <h2>Vue générale</h2>
            <p>Résumé de votre activité commerciale.</p>
          </div>

          <div className="dashboard-stats">

            <div className="dashboard-stat-card">
              <span>Produits publiés</span>
              <strong>12</strong>
              <small>Produits sur la marketplace</small>
            </div>

            <div className="dashboard-stat-card">
              <span>Opportunités</span>
              <strong>08</strong>
              <small>Opportunités commerciales</small>
            </div>

            <div className="dashboard-stat-card">
              <span>Partenariats</span>
              <strong>05</strong>
              <small>Collaborations enregistrées</small>
            </div>

            <div className="dashboard-stat-card">
              <span>Messages</span>
              <strong>14</strong>
              <small>Échanges commerciaux</small>
            </div>

          </div>
        </section>

        {/* Activités */}
        <section className="dashboard-section">
          <div className="dashboard-section-title">
            <h2>Activités récentes</h2>
            <p>Suivez les dernières interactions de votre entreprise.</p>
          </div>

          <div className="dashboard-activity">

            {activites.map((activite, index) => (
              <div className="activity-item" key={index}>

                <div className="activity-number">
                  0{index + 1}
                </div>

                <div className="activity-information">
                  <h3>{activite.titre}</h3>
                  <p>{activite.entreprise}</p>
                </div>

                <span className="activity-date">
                  {activite.date}
                </span>

                <span className="activity-status">
                  {activite.statut}
                </span>

              </div>
            ))}

          </div>
        </section>

        {/* Quick links */}
        <section className="dashboard-section">
          <div className="dashboard-section-title">
            <h2>Accès rapide</h2>
            <p>Accédez directement aux fonctionnalités de BizConnect.</p>
          </div>

          <div className="dashboard-shortcuts">

            {raccourcis.map((item) => (
              <Link
                to={item.lien}
                className="shortcut-card"
                key={item.numero}
              >
                <span>{item.numero}</span>
                <h3>{item.titre}</h3>
                <p>{item.description}</p>
                <strong>Accéder à la page →</strong>
              </Link>
            ))}

          </div>
        </section>

        {/* Profile completion */}
        <section className="dashboard-profile-card">
          <div>
            <h2>Complétez votre profil entreprise</h2>
            <p>
              Ajoutez les informations et les documents nécessaires
              pour améliorer la présentation de votre entreprise.
            </p>
            <Link to="/profil-entreprise">
              Compléter mon profil
            </Link>
          </div>

          <div className="profile-progress">
            <strong>75%</strong>
            <span>Progression indicative</span>
          </div>
        </section>

        <footer className="dashboard-footer">
          © 2026 BizConnect. Tous droits réservés.
        </footer>

      </main>
    </div>
  )
}

export default Dashboard
