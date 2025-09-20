// Import React
import React, { useEffect, useState } from "react";

// Import components
import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Carousel from "../components/carousel";
import About from "../components/about";
import Services from "../components/services";
import Feature from "../components/feature";
import Contact from "../components/contact";
import Footer from "../components/footer";

export default function Home() {
  const [data, setData] = useState(null); // State to store JSON data

  // Fetch content.json from public folder
  useEffect(() => {
    fetch("/data/content.json") // public/data/content.json
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Error loading JSON:", err));
  }, []);

  // Show loading while JSON is being fetched
  if (!data) return <div className="text-center mt-20">Loading...</div>;

  return (
    <div>
      <Navbar items={data.navbar} />
      <Hero hero={data.hero} />
      <Carousel slides={data.carousel} />
      <About about={data.about} />
      <Services services={data.services} />
      <Feature features={data.features} />
      <Contact contact={data.contact} />
      <Footer footer={data.footer} />
    </div>
  );
}
