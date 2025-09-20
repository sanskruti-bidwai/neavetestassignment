import React from "react";
import { motion } from "framer-motion"; // For hover and scroll animations

const Services = ({ services }) => {
  return (
    // Services section container
    <section
      id="services"
      className="px-[calc(5vw)] py-[calc(10vh)] bg-white text-center"
    >
      {/* Section heading */}
      <motion.h2
        className="text-[calc(1.2rem+1vw)] font-bold mb-[calc(3vh)]"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        Our Services
      </motion.h2>

      {/* Service cards container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[calc(2vw)]">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="p-[calc(2vw)] border rounded-lg shadow hover:shadow-lg hover:scale-105 transition"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
          >
            {/* Service title */}
            <h3 className="text-[calc(1rem+0.5vw)] font-semibold mb-[calc(1vh)]">
              {service.title}
            </h3>

            {/* Service description */}
            <p className="text-gray-600 text-[calc(0.8rem+0.3vw)]">
              {service.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
