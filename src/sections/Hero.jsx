import { motion } from "framer-motion";
import heroFood from "../assets/hero-food.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-8 py-20"
    >
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-orange-500 font-semibold tracking-widest uppercase mb-4">
            Welcome To Foodie
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Delicious Food
            <br />
            For Every Mood
          </h1>

          <p className="text-gray-400 text-lg leading-8 mb-8">
            Experience premium dining with handcrafted dishes,
            fresh ingredients and unforgettable flavors.
            Enjoy the perfect blend of taste, quality and exceptional service.
          </p>

          <div className="flex gap-4">
            <button className="bg-orange-500 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition">
              Explore Menu
            </button>

            <button className="border border-white/20 px-8 py-4 rounded-xl hover:bg-white/10 transition">
              Book Table
            </button>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{
            opacity: 1,
            x: 0,
            y: [0, -15, 0],
          }}
          transition={{
            opacity: { duration: 1 },
            x: { duration: 1 },
            y: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <img
            src={heroFood}
            alt="Food"
            className="w-full max-w-md rounded-3xl border-4 border-orange-500 shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;