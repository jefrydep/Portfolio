"use client";

import { personalInfo } from "../data";

interface AboutProps {
  darkMode: boolean;
}

export default function About({ darkMode }: AboutProps) {
  return (
    <section id="sobre" className="mb-20">
      <h2 className="text-2xl font-semibold mb-8 flex items-center gap-3">
        <span className="w-8 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></span>
        Sobre mí
      </h2>
      <div className={`p-6 rounded-2xl ${darkMode ? "bg-zinc-900/50" : "bg-indigo-50"}`}>
        <p className={`leading-relaxed max-w-2xl ${darkMode ? "text-zinc-300" : "text-zinc-700"}`}>
          {personalInfo.about}
        </p>
      </div>
    </section>
  );
}