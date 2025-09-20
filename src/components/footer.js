import React from "react";

// Footer component
const Footer = ({ footer }) => {
  return (
    <footer className="bg-black text-white py-[calc(5vh)] text-center">
      {/* Footer text dynamically rendered */}
      <p className="text-[calc(0.8rem+0.3vw)]">{footer.text}</p>

      {/* Optional social links */}
      {footer.social && (
        <div className="flex justify-center gap-[calc(1vw)] mt-[calc(1vh)]">
          {footer.social.map((s, index) => (
            <a
              key={index}
              href={s.link}
              className="hover:text-pink-500 transition"
            >
              {s.name}
            </a>
          ))}
        </div>
      )}
    </footer>
  );
};

export default Footer;
