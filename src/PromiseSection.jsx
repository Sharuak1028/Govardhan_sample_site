import React from "react";
import { motion } from "framer-motion";
import { Truck, Sparkles, Handshake, Clock } from "lucide-react";

export default function PromiseSection() {
  const promises = [
    {
      icon: Truck,
      title: "Home Delivery",
      description: "Reliable and timely delivery right to your doorstep.",
    },
    {
      icon: Sparkles,
      title: "Wide Collection",
      description: "From budget to premium, find the perfect tiles & fittings.",
    },
    {
      icon: Handshake,
      title: "Finishing Touch",
      description: "Complete flooring and bathroom solutions for your home.",
    },
    {
      icon: Clock,
      title: "Business Hours",
      description: "Mon-Sat: 10AM-7PM | Sun: On Demand",
    },
  ];

  return (
    <section id="promise" className="promise-section">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Why Choose Govardhan Tiles?
      </motion.h2>
      <div className="promises-grid">
        {promises.map((promise, index) => {
          const Icon = promise.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="promise-card"
            >
              <Icon size={48} className="promise-icon" />
              <h3>{promise.title}</h3>
              <p>{promise.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}