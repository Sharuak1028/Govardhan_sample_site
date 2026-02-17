import React from "react";
import { motion } from "framer-motion";

export default function ProductCategories({ products }) {
  return (
    <section id="products" className="products-section">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Our Product Categories
      </motion.h2>
      <div className="products-grid">
        {products.map(({ name, image }, index) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="product-card"
          >
            <img src={image} alt={name} />
            <h3>{name}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}