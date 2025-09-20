import React from "react";
import { motion } from "framer-motion";

// Features section component
const Feature = ({ features }) => {
  return (
    <section
      id="features"
      className="px-[calc(5vw)] py-[calc(10vh)] bg-gray-50 text-center"
    >
      {/* Section heading */}
      <motion.h2
        className="text-[calc(1.2rem+1vw)] font-bold mb-[calc(3vh)]"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        Features
      </motion.h2>

      {/* Features container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[calc(2vw)]">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="p-[calc(2vw)] border rounded-lg shadow hover:shadow-lg hover:scale-105 transition"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
          >
            {/* Feature title */}
            <h3 className="text-[calc(1rem+0.5vw)] font-semibold mb-[calc(1vh)]">
              {feature.title}
            </h3>

            {/* Feature description */}
            <p className="text-gray-600 text-[calc(0.8rem+0.3vw)]">
              {feature.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Feature;
