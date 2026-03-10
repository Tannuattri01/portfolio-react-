import React from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const projectData = [
  {
    title: "Food Ordering 🍕",
    description: "Food delivery app with category-wise browsing, animated UI, and smooth cart using React Router + LocalStorage.",
    tech: ["React", "Tailwind", "Router", "LocalStorage"],
    live: "https://qravi-qcho.onrender.com/",
    source: "https://github.com/yourgithub/foodiezone",
  },
  
   {
  title: "Home Gallery",
  description: "A custom cake shop website featuring product filters, animated statistics using CountUp, and a live contact form powered by EmailJS.",
  tech: ["React", "CountUp", "EmailJS", "UI Design"],
  live: "https://home-gallery-0yyg.onrender.com/",
  source: "https://github.com/yourgithub/home-gallery"
},
  {
    title: "Cable-Critters 💻",
    description: "Developer portfolio with dark/light mode, typewriter effect, cursor trails, and smooth navigation.",
    tech: ["React", "Typewriter", "Router"],
    live: "https://cable-website-fvi9.onrender.com/",
    source: "https://github.com/yourgithub/portfoliolab",
  },
  {
    title: "Shopy 🔥",
    description: "Shopping UI concept with product cards, add-to-cart logic, and a mock API.",
    tech: ["HTML", "CSS", "Bootstrap"],
    live: "https://tannuattri01.github.io/Shopy/",
    source: "https://github.com/Tannuattri01/Shopy",
  },
  {
  title: "Wedding Planner",
  description: "A wedding planning website with a modern shopping-style UI, featuring service cards, booking options, and responsive design.",
  tech: ["react","mongodb","nodejs","tailwind css","router"],
  live: "https://weddingapp-frontend-3s4m.onrender.com/",
  source: "https://github.com/Tannuattri01/Shopy"
},
]

const Projects = () => {
  return (
   <section className="relative px-6 py-20 overflow-hidden text-white bg-[#0d1117] triangle-dot-bg">

      {/* Dotted Triangle Background */}
      <div className="absolute inset-0 triangle-dot-bg z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-5xl font-extrabold text-center mb-14 bg-gradient-to-r from-pink-500 to-yellow-300 bg-clip-text text-transparent">
          🔬 My Experiments
        </h2>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-2">
          {projectData.map((project, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6 shadow-md shadow-pink-500/10 hover:shadow-pink-500/40 transition-transform duration-300 hover:scale-[1.03]"
            >
              <h3 className="text-2xl font-semibold text-pink-400 mb-3">
                {project.title}
              </h3>
              <p className="text-sm text-gray-300 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs px-3 py-1 rounded-full shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-400 transition"
                >
                  <FaExternalLinkAlt /> Live
                </a>
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition"
                >
                  <FaGithub /> Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Extra floating shapes */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-pink-400/10 rotate-45 rounded-full blur-2xl" />
      <div className="absolute bottom-[-60px] left-[-60px] w-64 h-64 bg-cyan-400/10 -rotate-12 rounded-full blur-2xl" />
    </section>
  );
};

export default Projects;
