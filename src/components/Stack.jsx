import { FaReact, FaNodeJs, FaBootstrap } from "react-icons/fa";
import { DiMongodb } from "react-icons/di";
import { IoLogoJavascript } from "react-icons/io5";
import { RiTailwindCssFill } from "react-icons/ri";
import FadeIn from "./FadeIn";

const techs = [
  { tec: "React", logo: <FaReact /> },
  { tec: "Node.js", logo: <FaNodeJs /> },
  { tec: "MongoDB", logo: <DiMongodb /> },
  { tec: "JavaScript", logo: <IoLogoJavascript /> },
  { tec: "Tailwind", logo: <RiTailwindCssFill /> },
  { tec: "Bootstrap", logo: <FaBootstrap /> },
];

const Stack = () => {
  return (
    <section className="px-4 py-10 border-2 border-blue-500 rounded">
      <h2 className="text-xl font-semibold mb-6 text-center">Tecnologías</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 ">
        {techs.map((tech, index) => (
          <FadeIn key={index} delay={index * 0.1}>
            <div
              className="p-4 text-center rounded-lg flex items-center justify-center gap-2 
  shadow-2xl transition-all duration-300 
  hover:-translate-y-1 hover:shadow-blue-500/20 hover:shadow-lg"
            >
              <span className="text-4xl transition-colors duration-300 hover:text-blue-400">
                {tech.logo}
              </span>
              <span>{tech.tec}</span>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default Stack;
