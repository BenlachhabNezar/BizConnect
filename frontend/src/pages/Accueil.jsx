import Navbar from '../components/Navbar'
import './Accueil.css'

function Accueil() {
  return (
    <div className="accueil">
      <Navbar />

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-label">PLATEFORME B2B INTELLIGENTE</span>

          <h1>
            Développez vos relations commerciales avec
            <span> BizConnect</span>
          </h1>

          <p>
            La plateforme intelligente qui connecte les entreprises,
            facilite les échanges commerciaux et crée de nouvelles
            opportunités de partenariat.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="btn-primary">
              Découvrir la plateforme →
            </a>

            <a href="#apropos" className="btn-secondary">
              En savoir plus
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9JtjXAAlKz-dvo1gKYgkMKMVADmDp_HlH3Q7eg-jFjKminiAGVRuKvKmN&s=10"
            alt="Équipe de professionnels en réunion"
          />
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <span>CE QUE NOUS PROPOSONS</span>
          <h2>Nos services</h2>
          <p>
            Découvrez les solutions proposées par BizConnect
            pour développer votre activité commerciale.
          </p>
        </div>

        <div className="services-container">
          <div className="service-card">
            <div className="service-icon">01</div>
            <h3>Smart Matching</h3>
            <p>
              Trouvez des entreprises compatibles avec vos besoins
              grâce à notre système intelligent de mise en relation.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">02</div>
            <h3>Marketplace B2B</h3>
            <p>
              Découvrez des produits, proposez vos offres et
              échangez avec d'autres entreprises.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">03</div>
            <h3>Opportunités commerciales</h3>
            <p>
              Explorez de nouvelles opportunités et développez
              vos relations professionnelles.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">04</div>
            <h3>Partenariats</h3>
            <p>
              Créez des collaborations durables avec des
              entreprises et des fournisseurs.
            </p>
          </div>
        </div>
      </section>

      {/* À PROPOS */}
      <section className="about-section" id="apropos">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85"
            alt="Immeubles modernes de bureaux"
          />
        </div>

        <div className="about-content">
          <span>À PROPOS DE BIZCONNECT</span>

          <h2>
            Connecter les entreprises,
            créer des opportunités.
          </h2>

          <p>
            BizConnect est une plateforme web B2B qui facilite
            la mise en relation commerciale entre entreprises.
            Elle permet de rechercher des partenaires, trouver
            des fournisseurs et valoriser les produits disponibles.
          </p>

          <p>
            Notre objectif est de simplifier les échanges
            commerciaux et de favoriser le développement
            des partenariats interentreprises.
          </p>
        </div>
      </section>

      {/* PARTENARIAT */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Développez votre réseau professionnel</h2>

          <p>
            Rejoignez BizConnect et découvrez de nouvelles
            opportunités commerciales.
          </p>

          <a href="#services" className="btn-cta">
            Découvrir nos services →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer-section">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>BizConnect</h2>
            <p>
              La plateforme intelligente de mise en relation
              commerciale entre entreprises.
            </p>
          </div>

          <div className="footer-links">
            <h3>Navigation</h3>
            <a href="/">Accueil</a>
            <a href="/marketplace">Marketplace</a>
            <a href="/opportunites">Opportunités</a>
            <a href="/partenariats">Partenariats</a>
          </div>

          <div className="footer-links">
            <h3>Compte</h3>
            <a href="/connexion">Connexion</a>
            <a href="/inscription">Inscription</a>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 BizConnect. Tous droits réservés.
        </div>
      </footer>
    </div>
  )
}

export default Accueil