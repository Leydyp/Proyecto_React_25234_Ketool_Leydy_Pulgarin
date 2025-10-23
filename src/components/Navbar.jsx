import "../styles/Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <a href="#" className="logo">
          KETOOL <i className="fa-solid fa-cake-candles"></i>
        </a>
      </div>
      <button className="menu-toggle" aria-label="Menú">
        <i className="fa-solid fa-bars"></i>
      </button>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <a href="#reseñas">Reseñas</a>
        </li>
        <li>
          <Link to="/productos">Productos</Link>
        </li>
        <li>Contacto</li>
<li><Link to="/carrito" aria-label="Ir al carrito"><i className="fas fa-shopping-cart"></i></Link></li>

      </ul>
    </nav>
  );
}

export default Navbar;
