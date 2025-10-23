import Productos from "../components/Productos";


import EcommerceTotal from "../components/EcommerceTotal.jsx";
import "../styles/Home.css";

function Home() {
  return (
    <>
      <section className="seccion_principal" id="inicio">
        <p className="bienvenida">Bienvenido a KETOOL</p>
        <p className="bienvenida2">Donde lo dulce tambíen es saludable</p>
        <h2 className="textoPrincipal">EAT</h2>
        <img
          src="https://ladypulgarin.github.io/Proyecto_25020_LPulgarin/img/eat.png"
          alt="eat"
          className="imagen-cupcake"
        ></img>
      </section>
      <section className="seccion-reseñas" id="reseñas">
        <div className="grid-reseñas">
          <div className="columna-imagen"><img src="https://ladypulgarin.github.io/Proyecto_25020_LPulgarin/img/macaron.png" alt="Macaron" className="macaron" /></div>
          

          <div className="columna-texto">
            <div className="encabezado-texto">
              <h1>Dulzura consciente</h1>
              <p className="subtitulo">Para los que no negocian el placer</p>
            </div>

            <div className="contenido-texto">
              <p>
                En Ketool hacemos postres saludables que no parecen saludables.
                Creemos que cuidarse no tiene que ser aburrido, y que lo dulce
                también puede ser nutritivo. Usamos ingredientes reales, sin
                azúcar refinada y con bajo contenido de carbohidratos, ideales
                para quienes siguen una alimentación keto o simplemente quieren
                elegir mejor.
              </p>
              <p>
                Cada receta nace del amor por lo rico y lo consciente. Queremos
                que disfrutes sin culpa, sin excusas y sin dejar de ser vos.
                Nuestro objetivo es acompañarte en tu camino saludable con
                opciones que te den placer y energía real.
              </p>
              <p>
                Sabemos lo difícil que es encontrar postres que te cuiden y te
                conquisten a la vez, por eso diseñamos cada producto para que
                sea más que una alternativa: sea una elección. En Ketool vas a
                encontrar sabor, balance y honestidad. Porque comer rico también
                es una forma de quererte. Y porque no todo lo que es dulce,
                tiene que ser un problema.
              </p>
            </div>
          </div>
        </div>
      </section>
      <EcommerceTotal />

      {/* <Main/> */}
    </>
  );
}

export default Home;
