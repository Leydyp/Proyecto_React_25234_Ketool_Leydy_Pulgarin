import React from 'react'

const equipo = [

{id:1, nombre:'silvia', tecnologia: 'product owner'},
{id:2, nombre:'luis', tecnologia: 'diseñador ux ui'},
{id:3, nombre:'matias', tecnologia: 'desarrollador'},
{id:4, nombre:'sabrina', tecnologia: 'desarrolladora'},

];

// const usuarios = ['silvia', 'Luis', 'Matias','Sabrina']

function ListaUsuarios() {
  return (
    <>
    <div>ListaUsuarios</div>
    <ul>
       {equipo.map(persona => (
            <li key={persona.id}>
                 <b>{persona.nombre}</b>: {persona.tecnologia}
            
           
            </li>
       ) )} 
    </ul>
    </>
  )
}

export default ListaUsuarios