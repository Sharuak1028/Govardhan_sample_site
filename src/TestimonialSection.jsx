import React from "react";
import { motion } from "framer-motion";

export default function TestimonialSection({ testimonials }) {
  return (
    <section id="testimonials" className="testimonials-section">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        What Our Customers Say
      </motion.h2>
      <div className="testimonials-list">
        {testimonials.map(({ name, quote }, index) => (
          <motion.blockquote
            key={name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="testimonial-card"
          >
            <p>"{quote}"</p>
            <footer>— {name}</footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}