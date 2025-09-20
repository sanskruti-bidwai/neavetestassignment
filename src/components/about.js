import React from "react";
import { motion } from "framer-motion"; // Import for scroll animations

const About = ({ about }) => {
  return (
    // About section container
    <section
      id="about"
      className="px-[calc(5vw)] py-[calc(10vh)] bg-gray-100 text-center"
    >
      {/* Animate heading with fade-in from top */}
      <motion.h2
        className="text-[calc(1.2rem+1vw)] font-bold mb-[calc(2vh)]"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {about.heading} {/* Dynamic heading */}
      </motion.h2>

      {/* Animate paragraph with fade-in from bottom */}
      <motion.p
        className="text-[calc(0.9rem+0.4vw)] text-gray-700"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        {about.text} {/* Dynamic text */}
      </motion.p>
    </section>
  );
};

export default About;
