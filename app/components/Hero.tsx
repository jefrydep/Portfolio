"use client";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { personalInfo } from "../data";

interface HeroProps {
  darkMode: boolean;
}

export default function Hero({ darkMode }: HeroProps) {
  return (
    <header id="inicio" className="mb-20 flex flex-col md:flex-row items-center gap-8">
      <div className="relative w-48 h-48 flex-shrink-0">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 p-1">
          <div className={`w-full h-full rounded-full flex items-center justify-center overflow-hidden ${
            darkMode ? "bg-zinc-900" : "bg-white"
          }`}>
            <span className="text-4xl text-indigo-500">GP</span>
          </div>
        </div>
      </div>
      
      <div>
        <p className={`text-sm mb-2 ${darkMode ? "text-indigo-400" : "text-indigo-600"}`}>
          Hola, soy
        </p>
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          {personalInfo.name}
        </h1>
        <p className={`text-xl max-w-xl ${darkMode ? "text-zinc-400" : "text-zinc-600"}`}>
          {personalInfo.description}
        </p>
        
        <div className="flex gap-4 mt-6">
          <a 
            href={personalInfo.github} 
            className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-colors"
            aria-label="GitHub"
          >
            <FaGithub size={22} />
          </a>
          <a 
            href={personalInfo.linkedin} 
            className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={22} />
          </a>
          <a 
            href={`mailto:${personalInfo.email}`} 
            className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-colors"
            aria-label="Email"
          >
            <FaEnvelope size={22} />
          </a>
        </div>
      </div>
    </header>
  );
}