"use client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // State untuk menu mobile (HP)

  // Mendeteksi scroll untuk mengaktifkan efek super blur & dark background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false); // Tutup menu setelah diklik (untuk versi mobile)
  };

  const menuItems = [
    { label: "ABOUT", id: "about" },
    { label: "WORKS", id: "works" },
    { label: "BEHIND THE SCENE", id: "behind" },
    { label: "CONTACT", id: "contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-8 py-4 transition-all duration-500 ${
          isScrolled
            ? "bg-[#0a0a0a]/85 backdrop-blur-xl border-b border-white/10 shadow-lg"
            : "bg-transparent"
        }`}
      >
        {/* Brand / Logo Section */}
        <div className="flex items-center gap-3 z-50">
          <div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center overflow-hidden">
            <img 
              src="/logo.png" 
              alt="Hazen Pictures Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <div className="text-white text-lg sm:text-xl leading-none md:leading-tight font-light tracking-wide select-none">
            Hazen<br className="hidden sm:block" /> <span className="sm:inline hidden">Pictures</span>
            <span className="sm:hidden inline"> Pct.</span>
          </div>
        </div>

        {/* Menu Desktop (Akan otomatis SEMBUNYI di layar HP/Tablet kecil) */}
        <ul className="hidden md:flex gap-8 lg:gap-20 xl:gap-32">
          {menuItems.map(({ label, id }) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className="text-white/70 hover:text-white text-xs tracking-widest font-light transition-all duration-200 cursor-pointer hover:tracking-[0.15em]"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* Tombol Hamburger (Hanya MUNCUL di layar HP/Tablet kecil) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex flex-col justify-center items-center md:hidden z-50 w-8 h-8 gap-1.5 focus:outline-none bg-white/5 rounded-full p-2 border border-white/10"
          aria-label="Toggle Menu"
        >
          <span className={`h-[1px] w-5 bg-white transition-all duration-300 ${isOpen ? "rotate-45 translate-y-1.5" : ""}`} />
          <span className={`h-[1px] w-5 bg-white transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
          <span className={`h-[1px] w-5 bg-white transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </nav>

      {/* Menu Fullscreen Overlay untuk Mobile (HP) */}
      <div
        className={`fixed inset-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center gap-8 transition-all duration-500 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col items-center gap-8">
          {menuItems.map(({ label, id }) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className="text-white/80 hover:text-white text-lg tracking-widest font-light transition-colors duration-200"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}