import React from "react";

export default function CarritoCompras({ carrito = [], setCarrito = () => {} }) {
  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const total = carrito.reduce(
    (sum, item) => sum + Number(item.precio || 0),
    0
  );

  return (
    <>
      <section className="hero">
        <p className="bienvenida">¡Estás a un paso de la felicidad!</p>
      </section>

      <div className="container py-5">
        <hr />
        <h2>Este es tu carrito</h2>

        {carrito.length === 0 ? (
          <p>El carrito está vacío 😞</p>
        ) : (
          <>
            {carrito.map((item) => (
              <div className="row align-items-center mb-3" key={item.id}>
                <div className="col-md-2">
                  <img
                    className="img-fluid rounded"
                    src={item.image || "/placeholder.png"}
                    alt={item.nombre || "producto"}
                    onError={(e) =>
                      (e.currentTarget.src = "/placeholder.png")
                    }
                  />
                </div>
                <div className="col-md-8">
                  <h5>{item.nombre}</h5>
                  <p>Precio: ${Number(item.precio || 0).toFixed(2)}</p>
                </div>
              </div>
            ))}

            <div>
              <hr />
              <strong>Total:</strong> ${Number(total).toFixed(2)}
            </div>

            <button className="btn btn-danger mt-3" onClick={vaciarCarrito}>
              Vaciar carrito
            </button>
          </>
        )}
      </div>
    </>
  );
}
