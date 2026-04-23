const Navbar = () => {
  return (
    <nav className="border-b-2 border-blue-500 px-4 py-3 flex justify-between items-center">
      <div className="font-semibold text-lg">Joaquín Fernandez 🇦🇷</div>

      <div className="flex gap-4 text-sm">
        <a
          href="https://www.linkedin.com/in/fernandezjoaquin2024/"
          target="_blank"
          className="hover:text-blue-400 hover:underline "
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/FernandezJoaquinDev"
          target="_blank"
          className="hover:text-blue-400 hover:underline"
        >
          GitHub
        </a>
        <a
          href="mailto:fernandezjoaquindev@gmail.com"
          target="_blank"
          className="hover:text-blue-400 hover:underline"
        >
          Gmail
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
