import { Link } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        TODO App
      </Link>
      <ul className="nav-menu">
        <li className="nav-item">
          <Link to="/" className="nav-links">Pagrindinis</Link>
        </li>
        <li className="nav-item">
          <Link to="/about" className="nav-links">Apie</Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navigation;