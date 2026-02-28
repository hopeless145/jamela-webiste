import { useState, useEffect } from "react";

const navItems = [
  { id: "top", label: "Intro" },
  { id: "music", label: "Music" },
  { id: "bands", label: "Bands" },
  { id: "food", label: "Food" },
  { id: "games", label: "Games" },
  { id: "books", label: "Books" },
  { id: "letter", label: "Letter" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState("top");
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 140);
      
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`flex flex-wrap justify-center gap-2 md:gap-4 transition-all duration-300 z-50 ${
        isSticky 
          ? "fixed top-4 left-1/2 -translate-x-1/2 bg-white/5 backdrop-blur-xl border border-white/10 py-3 px-6 rounded-full shadow-2xl" 
          : "relative mt-8 bg-transparent"
      }`}
    >
      {navItems.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={`px-3 py-1.5 md:px-5 md:py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300
            ${activeSection === item.id 
              ? "bg-[#ff4d6d] text-white shadow-[0_0_20px_rgba(255,77,109,0.4)]" 
              : "text-white/70 hover:text-white hover:bg-white/10"
            }
          `}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
