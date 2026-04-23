const projects = [
  {
    name: "Los Gatos Cocineros",
    description:
      "Recetario web para personas recién diagnosticadas con celiaquía.",
    image:
      "https://res.cloudinary.com/dfk6x5ght/image/upload/v1776740081/los_gatos_cocineros_home_ebq1k0.png",
    link: "https://losgatoscocineros.netlify.app/",
    repo: "https://github.com/FernandezJoaquinDev/LosGatosCocineros",
  },
  {
    name: "De la Motosierra a los Datos",
    description:
      "Proyecto de investigación llevado a cabo por el Foro de Periodismo Argentino (FOPEA) sobre las medidas desregulatorias Milei-Sturzenegger.",
    image:
      "https://res.cloudinary.com/dfk6x5ght/image/upload/v1776956528/PrincipalDesregulaciones_ilqesz.png",
    link: "https://impactosdesregularizacion.fopea.org/",
    // repo: "https://github.com/FernandezJoaquinDev/impacto_desregulatorio_react_FOPEA",
  },
  {
    name: "Loury Grabados Artesanales",
    description:
      "Landing Page diseñada para emprendedor tucumano LouryGrabados.",
    image:
      "https://res.cloudinary.com/dfk6x5ght/image/upload/v1776957034/principalLoury_vpsr7n.png",
    link: "https://lourygrabado.netlify.app/",
    repo: "https://github.com/FernandezJoaquinDev/LouryGrabados",
  },
];

const Projects = () => {
  return (
    <section className="px-4 py-7">
      <h2 className="text-xl font-semibold mb-6 text-center">Proyectos</h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <div className="border-2 border-blue-500 rounded-lg overflow-hidden ">
            <a href={project.link} target="_blank">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-40 object-cover 
               transition-transform duration-300 
               hover:scale-110"
              />
            </a>

            <div className="p-4">
              <h3 className="font-bold mb-2">{project.name}</h3>

              <p className="text-sm text-gray-300 mb-3">
                {project.description}
              </p>

              <div className="flex gap-4 md:ms-3">
                <a
                  href={project.link}
                  target="_blank"
                  className="text-blue-400 hover:underline cursor-pointer"
                >
                  Ver Web
                </a>

                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    className="text-gray-400 hover:text-white cursor-pointer hover:underline"
                  >
                    Ver Código
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
