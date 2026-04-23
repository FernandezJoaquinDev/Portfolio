import imagenPresentacion from "../assets/imgpres.png";
const Presentacion = () => {
  return (
    <section className="px-4 py-10 flex flex-col md:flex-row items-center gap-6 justify-center">
      <div className="w-40 h-40 rounded-full border-2 border-blue-500 overflow-hidden md:hover:scale-125 transition-transform duration-300 md:hover:z-10 relative md:hover:shadow-2xl">
        <img src={imagenPresentacion} className="w-full h-full object-cover" />
      </div>

      <div className="text-center md:text-left max-w-xl">
        <h1 className="text-2xl font-bold mb-2">Hola, soy Joaquín 👋</h1>
        <p className="text-gray-300">
          Estudiante de Tecnicatura en Desarrollo y Calidad de Software (UNSTA)
          apasionado por el desarrollo de software.
          <br />
          Me gusta aprender y experimentar con herramientas nuevas, creando
          proyectos que combinan lógica y diseño.
        </p>
      </div>
    </section>
  );
};

export default Presentacion;
