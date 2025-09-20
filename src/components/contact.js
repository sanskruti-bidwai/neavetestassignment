import React from "react";
import { motion } from "framer-motion";

// Contact section component
const Contact = ({ contact }) => {
  return (
    <section
      id="contact"
      className="px-[calc(5vw)] py-[calc(10vh)] bg-gray-900 text-white text-center"
    >
      {/* Animate heading */}
      <motion.h2
        className="text-[calc(1.2rem+1vw)] font-bold mb-[calc(2vh)]"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {contact.heading}
      </motion.h2>

      {/* Animate text */}
      <motion.p
        className="text-[calc(0.9rem+0.4vw)] text-gray-300 mb-[calc(3vh)]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        {contact.text}
      </motion.p>

      {/* Button */}
      <motion.button
        className="bg-pink-500 px-[calc(1.5vw)] py-[calc(0.8vh)] rounded-lg hover:bg-pink-600 transition text-[calc(0.8rem+0.3vw)]"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Get in Touch
      </motion.button>
    </section>
  );
};

export default Contact;
