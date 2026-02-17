import React from "react";
import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Contact Us
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="contact-card"
      >
        <address>
          <strong>Govardhan Tiles & Sanitary Wares</strong>
          <br />
          Ovungal Junction, Kodaly, Thrissur District
          <br />
          Kerala, India - PIN 680699
          <br />
          <br />
          <p>
            <strong>Phone/WhatsApp:</strong>
            <a href="https://wa.me/918086731085" target="_blank" rel="noreferrer"> +91-8086731085</a>,
            <a href="https://wa.me/918086731084" target="_blank" rel="noreferrer"> +91-8086731084</a>,
            <a href="https://wa.me/919539289556" target="_blank" rel="noreferrer"> +91-9539289556</a>
          </p>
          <p>
            <strong>Email:</strong>
            <a href="mailto:info@govardhan-tiles.com"> info@govardhan-tiles.com</a>
          </p>
        </address>
      </motion.div>
    </section>
  );
}