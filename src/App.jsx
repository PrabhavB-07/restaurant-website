import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import Menu from "./sections/Menu";
import About from "./sections/About";
import Gallery from "./sections/Gallery";
import Testimonials from "./sections/Testimonials";
import Reservation from "./sections/Reservation";
import Contact from "./sections/Contact";

function App() {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <Gallery />
      <Testimonials />
      <Reservation />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;