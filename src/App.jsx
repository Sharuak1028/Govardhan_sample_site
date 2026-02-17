import React, { useState, useEffect } from "react";
import HeroSection from "./HeroSection";
import PromiseSection from "./PromiseSection";
import ProductCategories from "./ProductCategories";
import TestimonialSection from "./TestimonialSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import "./App.css"; // The new styles will be here

// Data from your original file
const products = [
  {
    name: "Floor Tiles",
    image: "/images/floor1.jpeg",
    gallery: ["/images/floor1.jpeg", "/images/floor2.jpeg", "/images/floor3.jpeg"],
  },
  {
    name: "Wall Tiles",
    image: "/images/wall4.jpeg",
    gallery: ["/images/wall1.jpeg", "/images/wall2.jpeg"],
  },
  {
    name: "Bathroom Fittings",
    image: "/images/onepiece.jpeg",
    gallery: ["/images/onepiece.jpeg", "/images/onepiece1.jpeg"],
  },
  {
    name: "Closets",
    image: "/images/onepiece.jpeg", // Assuming you have a file named 'closet.jpg'
  },
  {
    name: "Wash Basins",
    image: "/images/cabinet1.jpeg", // Assuming you have a file named 'washbasin.jpg'
  },
];

const testimonials = [
  {
    name: "Rajan, Thrissur",
    quote: "They helped us build our dream home—every tile was perfect.",
  },
  {
    name: "Divya & Arun",
    quote: "Best prices and staff helped us choose materials for our full house.",
  },
];

const backgrounds = [
  "https://media.gettyimages.com/id/1281913432/photo/show-room-display-with-variation-of-choices-on-type-of-carpet-flooring.jpg?s=612x612&w=0&k=20&c=AZa5DevUFSp9RILPQMVG3OjkXPIzb4bR3y-SwlGFsWc=",
  "https://media.gettyimages.com/id/1536398073/photo/bathrooms-equipment-in-showroom.jpg?s=612x612&w=0&k=20&c=MDsgA3Dc_uq9Pgr42B_oLAmoS09orQTZlZdIbu5liCw=",
  "https://media.gettyimages.com/id/2096321320/photo/sample-tile-for-sale-in-a-store-or-showroom.jpg?s=612x612&w=0&k=20&c=BLDpJO-tc2VWRXCNF9kgo41hUy0vihJoc-hJVYruDGE=",
];

export default function App() {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgrounds.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">
      <HeroSection
        backgrounds={backgrounds}
        bgIndex={bgIndex}
        products={products}
      />
      <PromiseSection />
      <ProductCategories products={products} />
      <TestimonialSection testimonials={testimonials} />
      <ContactSection />
      <Footer />
    </div>
  );
}

