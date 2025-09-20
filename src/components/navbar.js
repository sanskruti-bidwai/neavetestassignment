import React, { useEffect, useState } from "react";

// Navbar component with dynamic items
const Navbar = ({ items }) => {
  // State to track which section is active
  const [active, setActive] = useState("home");

  // Use scroll event to highlight active menu item
  useEffect(() => {
    const handleScroll = () => {
      // Get all sections by ID
      const sections = items.map((i) => document.getElementById(i.toLowerCase()));
      // Add 100px offset for better highlight
      const scrollY = window.scrollY + 100;

      // Loop through each section and set active state
      sections.forEach((section, index) => {
        if (section && scrollY >= section.offsetTop) {
          setActive(items[index].toLowerCase());
        }
      });
    };

    // Add scroll listener
    window.addEventListener("scroll", handleScroll);

    // Clean up listener on unmount
    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black text-white flex justify-between items-center px-[calc(2vw)] py-[calc(1vh)] shadow-lg z-50">
      {/* Logo */}
      <div className="text-pink-500 font-bold text-[calc(1.2rem+0.5vw)]">NTech</div>

      {/* Menu items dynamically rendered */}
      <ul className="flex gap-[calc(1.2vw)] text-[calc(0.8rem+0.3vw)]">
        {items.map((item, index) => (
          <li
            key={index}
            className={`cursor-pointer hover:text-pink-400 transition ${active === item.toLowerCase() ? "text-pink-400" : ""}`}
          >
            {/* Link to section ID */}
            <a href={`#${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
