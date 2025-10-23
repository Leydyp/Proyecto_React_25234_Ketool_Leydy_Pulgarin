import "./App.css";
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Productos from "./components/Productos";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Home from "./components/Home";
import Main from "./components/Main";
import CarritoCompras from "./components/Carrito";
import EcommerceTotal from "./components/EcommerceTotal";
import Footer from "./components/Footer";
import ProductoDetalle from "./components/DetalleProductos";
import "./index.css";

function App() {
  // 🛒 Estado global del carrito — vive en App
  const [carrito, setCarrito] = useState([]);

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/productos/:id" element={<ProductoDetalle />} />
        <Route path="/productos/:categoria/:id" element={<ProductoDetalle />} />

        {/* Rutas del carrito y ecommerce */}
        <Route
          path="/carrito"
          element={<CarritoCompras carrito={carrito} setCarrito={setCarrito} />}
        />
        <Route
          path="/ecommerce"
          element={<EcommerceTotal carrito={carrito} setCarrito={setCarrito} />}
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;

