"use client";

import { skills } from "../data";

interface SkillsProps {
  darkMode: boolean;
}

const skillColors = [
  "bg-indigo-500", "bg-purple-500", "bg-pink-500", "bg-rose-500", 
  "bg-violet-500", "bg-fuchsia-500", "bg-blue-500", "bg-cyan-500",
  "bg-teal-500", "bg-emerald-500"
];

export default function Skills({ darkMode }: SkillsProps) {
  return (
    <section className="mb-20">
      <h2 className="text-2xl font-semibold mb-8 flex items-center gap-3">
        <span className="w-8 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></span>
        Habilidades
      </h2>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, index) => (
          <span 
            key={skill}
            className={`px-4 py-2 rounded-full text-sm font-medium text-white shadow-md hover:shadow-lg hover:scale-105 transition-all cursor-default ${
              skillColors[index % skillColors.length]
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}