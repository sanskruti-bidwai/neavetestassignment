import React from "react";
import { motion } from "framer-motion"; // Import framer-motion for animations

const Hero = ({ hero }) => {
  return (
    <section
      id="home"
      className="flex flex-col justify-center items-center text-center h-[calc(100vh-60px)] bg-gradient-to-r from-black via-gray-900 to-black text-white px-[calc(3vw)]"
    >
      {/* Animate Hero title */}
      <motion.h1
        className="text-[calc(1.5rem+2vw)] font-bold mb-[calc(1vh)]"
        initial={{ opacity: 0, y: -50 }} // start invisible above
        animate={{ opacity: 1, y: 0 }} // animate to visible at center
        transition={{ duration: 1 }} // animation duration 1s
      >
        {hero.title}
      </motion.h1>

      {/* Animate Hero subtitle */}
      <motion.p
        className="text-[calc(1rem+0.5vw)] text-gray-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }} // delay 0.5s
      >
        {hero.subtitle}
      </motion.p>
    </section>
  );
};

export default Hero;
