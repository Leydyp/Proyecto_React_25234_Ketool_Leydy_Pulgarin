import React from "react";

function ListaEquipo({equipo}) {
  return (
    <>
      <h2>Equipo de trabajo</h2>
      <ul>
        {equipo.map(persona => (
          <li key={persona.id}>
            <b>{persona.nombre}</b>: {persona.tecnologia}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListaEquipo;
