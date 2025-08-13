import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div>
      <h1>404 - Puslapis nerastas</h1>
      <Link to="/">Grįžti į pagrindinį</Link>
    </div>
  )
}

export default NotFound;