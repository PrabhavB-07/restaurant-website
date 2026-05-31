function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6 sticky top-0 bg-black/90 backdrop-blur-md z-50">

      <h1 className="text-2xl font-bold">
        Foodie
      </h1>

      <div className="hidden md:flex gap-8 text-gray-300">
        <a href="#home" className="hover:text-orange-500 transition">
          Home
        </a>

        <a href="#menu" className="hover:text-orange-500 transition">
          Menu
        </a>

        <a href="#about" className="hover:text-orange-500 transition">
          About
        </a>

        <a href="#gallery" className="hover:text-orange-500 transition">
          Gallery
        </a>

        <a href="#contact" className="hover:text-orange-500 transition">
          Contact
        </a>
      </div>
<a
  href="#reservation"
  className="bg-orange-500 px-5 py-2 rounded-lg hover:scale-105 transition"
>
  Reserve Table
</a>

    </nav>
  );
}

export default Navbar;