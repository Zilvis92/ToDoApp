import { Link } from "react-router-dom";

function Navigation() {
    return (
        <nav>
            <ul>
                <li><Link to="/">Pagrindinis</Link></li>
                <li><Link to="/about">Apie</Link></li>
            </ul>
        </nav>
    );
}

export default Navigation;