
import React from 'react'
import {useState} from 'react'
import { Link  } from "react-router-dom";
import EcommerceTotal from "../components/EcommerceTotal.jsx";

function Productos() {

  const [contador,setContador] = useState (15)
  return (
  <>

    <h1>Todos nuestros productos</h1>
      

     

<EcommerceTotal/>


  </>
    
  )
}

export default Productos