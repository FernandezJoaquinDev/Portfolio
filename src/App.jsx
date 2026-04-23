import Navbar from "./components/Navbar";
import Stack from "./components/Stack";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import Presentacion from "./components/Presentacion";

function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Navbar />
      <Presentacion />
      <Stack />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;
