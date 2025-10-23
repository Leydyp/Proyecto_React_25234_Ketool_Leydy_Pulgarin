import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import datosProductos from "../assets/productos.json";
import "../Tarjeta.css";

export default function EcommerceTotal() {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);

  useEffect(() => {
    setProductos(datosProductos.productos || []);
  }, []);

  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
    Swal.fire({
      title: "Producto agregado!",
      text: `"${producto.nombre}" fue añadido al carrito.`,
      icon: "success",
      timer: 800,
      showConfirmButton: false,
      position: "top-end",
    });
  };

  const vaciarCarrito = () => setCarrito([]);

  const total = carrito.reduce((sum, item) => sum + Number(item.precio || 0), 0);

  return (
    <section className="section-productos">
      <div className="container">
        <div className="header">
          <h2 className="titulo-ofertas">PATISSERIE</h2>
          <button
            className="ver-carrito-btn"
            onClick={() => setMostrarCarrito(!mostrarCarrito)}
          >
            🛒 {carrito.length}
          </button>
        </div>

        <div className="row">
          {productos.map((producto) => (
            <div className="col-lg-3 col-md-6 col-sm-6 mb-4" key={producto.id}>
              <div className="producto_carrito">
                <img src={producto.image} alt={producto.nombre} width="100" />
                <div className="producto-descripcion">
                  <h5>{producto.nombre}</h5>
                  <h4>${producto.precio}</h4>
                </div>
                <button
                  className="carrito-btn"
                  onClick={() => agregarAlCarrito(producto)}
                >
                  <i className="fas fa-shopping-cart"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* PANEL DEL CARRITO */}
        <div className={`carrito-panel ${mostrarCarrito ? "activo" : ""}`}>
          <div className="carrito-header">
            <h3>Tu carrito</h3>
            <button
              className="cerrar-carrito-btn"
              onClick={() => setMostrarCarrito(false)}
            >
              ✖
            </button>
          </div>

          {carrito.length === 0 ? (
            <p>El carrito está vacío</p>
          ) : (
            <>
              {carrito.map((item) => (
                <div key={item.id} className="carrito-item">
                  <img src={item.image} alt={item.nombre} />
                  <div>
                    <h5>{item.nombre}</h5>
                    <p>${item.precio}</p>
                  </div>
                </div>
              ))}
              <hr />
              <h4>Total: ${total}</h4>
              <button onClick={vaciarCarrito} className="vaciar-btn">
                Vaciar carrito
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
