import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Puslapis nerastas</h2>
        <p className="not-found-text">
          Atsiprašome, bet puslapis, kurio ieškote, neegzistuoja.
        </p>
        <Link to="/" className="not-found-button">
          Grįžti į pagrindinį
        </Link>
      </div>
    </div>
  )
}

export default NotFound;