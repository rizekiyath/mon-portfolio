import React, { useState } from "react";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const links = ['Accueil', 'À propos', 'Compétences', 'Projets', 'Contact']

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0d0d0d]/90 backdrop-blur-sm border-b border-[#c9a96e]/20">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <span className="text-[#c9a96e] text-2xl font-bold tracking-widest">
          RK<span className="text-white">Dev</span>
        </span>

        {/* Liens desktop */}
        <ul className="hidden md:flex gap-8">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                className="text-gray-400 hover:text-[#c9a96e] transition-colors duration-300 text-sm tracking-wide"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Burger menu mobile */}
        <button
          className="md:hidden text-[#c9a96e] text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '✕' : '☰'}
        </button>

      </div>

      {/* Menu mobile ouvert */}
      {isOpen && (
        <ul className="md:hidden bg-[#1a1a1a] px-6 py-4 flex flex-col gap-4 border-t border-[#c9a96e]/20">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                className="text-gray-400 hover:text-[#c9a96e] transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default Navbar