
import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">

      {/* LOGO */}
      <Link to="/" className="logo">
        <span className="logo-icon">B</span>
        <span>Biz<span className="logo-blue">Connect</span></span>
      </Link>

      {/* NAVIGATION */}
      <ul className="nav-links">
        <li>
          <NavLink to="/" end>
            Accueil
          </NavLink>
        </li>

        <li>
          <NavLink to="/marketplace">
            Marketplace
          </NavLink>
        </li>

        <li>
          <NavLink to="/opportunites">
            Opportunités
          </NavLink>
        </li>

        <li>
          <NavLink to="/partenariats">
            Partenariats
          </NavLink>
        </li>

        <li>
          <Link to="/#apropos">
            À propos
          </Link>
        </li>
      </ul>

      {/* BOUTONS */}
      <div className="nav-buttons">
        <Link to="/connexion" className="btn-login">
          Connexion
        </Link>

        <Link to="/inscription" className="btn-register">
          Inscription
        </Link>
      </div>

    </nav>
  )
}

export default Navbar
