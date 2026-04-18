"use client";

import { personalInfo } from "../data";

interface ContactProps {
  darkMode: boolean;
}

export default function Contact({ darkMode }: ContactProps) {
  return (
    <section id="contacto">
      <h2 className="text-2xl font-semibold mb-8 flex items-center gap-3">
        <span className="w-8 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></span>
        Contacto
      </h2>
      <div className={`p-8 rounded-2xl text-center ${
        darkMode 
          ? "bg-gradient-to-br from-zinc-900 to-zinc-800" 
          : "bg-gradient-to-br from-indigo-50 to-purple-50"
      }`}>
        <p className={`mb-6 max-w-2xl mx-auto ${darkMode ? "text-zinc-300" : "text-zinc-600"}`}>
          ¿Interesado en trabajar juntos? Escríbeme y hablemos sobre tu próximo proyecto.
        </p>
        <a 
          href={`mailto:${personalInfo.email}`}
          className="inline-block px-8 py-4 rounded-full font-semibold bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 hover:to-purple-600 hover:shadow-lg hover:shadow-indigo-500/30 transition-all hover:scale-105"
        >
          Enviar mensaje
        </a>
      </div>
    </section>
  );
}