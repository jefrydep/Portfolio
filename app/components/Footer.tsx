"use client";

import { personalInfo } from "../data";

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  return (
    <footer className={`mt-20 pt-8 border-t text-center text-sm ${
      darkMode 
        ? "border-zinc-800 text-zinc-500" 
        : "border-indigo-100 text-zinc-500"
    }`}>
      <p className="flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
        © {new Date().getFullYear()} {personalInfo.name}. Todos los derechos reservados.
      </p>
    </footer>
  );
}