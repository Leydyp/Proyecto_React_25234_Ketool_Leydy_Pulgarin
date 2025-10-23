import "../styles/Footer.css"
import {Link} from "react-router-dom"

function Footer() {
  return (
    <>
    <footer className="footer">
    <h2 className="footer_logo">KETOOL</h2>
    <ul className="footer-nav">
      <li><a href="#inicio">Inicio</a></li>
      <li><Link to='/productos'>Productos</Link></li>
      <li><a href="#reseñas">Reseñas</a></li>
      <li><a href="#contacto">Contacto</a></li>
    </ul>
    <p className="footer-derechos">Todos los derechos reservados</p>
    </footer>
    </>
  )
}

export default Footer