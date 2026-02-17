import React from "react";
import { motion } from "framer-motion";

export default function HeroSection({ backgrounds, bgIndex }) {
  return (
    <section className="hero-section">
      <div
        className="hero-background"
        style={{ backgroundImage: `url(${backgrounds[bgIndex]})` }}
      />
      <div className="hero-overlay" />
      <div className="hero-content">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-header"
        >
          <h1>Govardhan Tiles & Sanitary Wares</h1>
          <p>Ovungal Junction, Kodaly, Thrissur, Kerala, India - 680699</p>
          <p>
            WhatsApp: +91-8086731085 / 8086731084 / 9539289556
          </p>
          <nav className="hero-nav">
            <a href="#products">Products</a>
            <a href="#promise">Our Promise</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Contact</a>
          </nav>
        </motion.header>
      </div>
    </section>
  );
}