"use client";

import { FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "../data";

interface ProjectsProps {
  darkMode: boolean;
}

export default function Projects({ darkMode }: ProjectsProps) {
  return (
    <section id="proyectos" className="mb-20">
      <h2 className="text-2xl font-semibold mb-8 flex items-center gap-3">
        <span className="w-8 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></span>
        Proyectos
      </h2>
      <div className="grid gap-6">
        {projects.map((project, index) => (
          <article 
            key={project.title} 
            className={`p-6 rounded-2xl border-2 hover:border-indigo-400 dark:hover:border-indigo-600 transition-all hover:shadow-xl hover:shadow-indigo-500/10 ${
              darkMode 
                ? "bg-zinc-900 border-zinc-800" 
                : "bg-white border-indigo-100"
            }`}
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold ${
                  ["from-indigo-500 to-purple-500", "from-pink-500 to-rose-500", "from-cyan-500 to-blue-500"][index % 3]
                } bg-gradient-to-br`}>
                  {index + 1}
                </span>
                <h3 className="text-xl font-semibold">{project.title}</h3>
              </div>
              <a 
                href={project.link} 
                className="p-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-500 hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-colors"
                aria-label={`Ver proyecto ${project.title}`}
              >
                <FaExternalLinkAlt size={16} />
              </a>
            </div>
            <p className={`mb-4 ${darkMode ? "text-zinc-400" : "text-zinc-600"}`}>
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.split(", ").map((tech) => (
                <span 
                  key={tech} 
                  className="px-3 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}