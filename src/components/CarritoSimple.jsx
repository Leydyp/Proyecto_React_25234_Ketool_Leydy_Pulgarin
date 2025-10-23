import { useState } from "react";

// listad de productos

function EcommerceSimple() {
  const listaProductos = [
    { id: 1, nombre: "camiseta", precio: 15.0 },
    { id: 2, nombre: "pantalon", precio: 23.0 },
    { id: 3, nombre: "zapatos", precio: 30.0 },
  ];
  //variable estado de carrito
  const [carrito, setCarrito] = useState([]);

  //Agregar carrito

  const agregarCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  // vaciar carrito
  constvaciarCarrito = () => {
    setCarrito([]);
  };

  // graficos del carrito

  return;

  <div id="tarjeta">
    <h3>Productos</h3>
    <ul>
      {listaProductos.map((producto) => (
        <li key={producto.id}>
          {producto.nombre}:${producto.precio.toFixed(3)}
          <button onClick={() => agregarCarrito(producto)}>agregar</button>
        </li>
      ))}
    </ul>
    <h2>==========================</h2>
    <h3>carrito</h3>
    {carrito.map((producto)=>(
        <p key={producto.id}>{producto.nombre}: ${producto.precio.toFixed(3)}</p>
    ))}
    <button onClick={vaciarCarrito}>Eliminar</button>
  </div>;
};

export default EcommerceSimple;
