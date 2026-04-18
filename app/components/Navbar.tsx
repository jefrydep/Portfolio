"use client";

import { FaSun, FaMoon } from "react-icons/fa";
import { useState } from "react";
import { navItems } from "../data";

interface NavbarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Navbar({ darkMode, onToggleDarkMode }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-sm transition-colors ${
      darkMode 
        ? "bg-black/90 border-zinc-800" 
        : "bg-white/90 border-indigo-100"
    }`}>
      <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
          GP
        </span>
        
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-full hover:bg-indigo-100 dark:hover:bg-zinc-800 transition-colors text-indigo-500"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
          </button>
          
          <button 
            className="md:hidden p-2 rounded-full hover:bg-indigo-100 dark:hover:bg-zinc-800 transition-colors text-indigo-500"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <span>✕</span> : <span>☰</span>}
          </button>
        </div>

        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-200 transition-colors font-medium"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {menuOpen && (
        <div className={`md:hidden border-b px-6 pb-4 ${
          darkMode 
            ? "bg-black border-zinc-800" 
            : "bg-white border-indigo-100"
        }`}>
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              className="block py-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-200 transition-colors font-medium"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}