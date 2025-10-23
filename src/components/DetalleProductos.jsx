import { Link, useParams, useLocation } from "react-router-dom";
import "../styles/DetalleProductos.css";

const ProductoDetalle = () => {
  const { id } = useParams();
  const location = useLocation();
  const producto = location.state?.producto;

  if (!producto) {
    return (
      <div>
        <p>No se pudo cargar el producto</p>
        <Link to="/carrito">
          <button>Volver a Productos</button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="product-info">
        <h2>Detalles del Producto</h2>
        <img
          src={producto.image}
          alt={producto.nombre}
          className="product-image"
        />

        <div className="text-content">
          <h2 className="product-tittle" key={producto.id}>
            {producto.nombre}
          </h2>
          <p className="product-description">{producto.descripcion}</p>
          <p className="product-price">${producto.precio}</p>
          <Link to={"/"}>
            <button className="buy-button">Volver</button>
          </Link>
        </div>
      </div>
    </>
  );
};
export default ProductoDetalle;
