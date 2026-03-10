import React from "react";

function ProjectCard({ title, description, image }) {
  return (
    <div className="w-full max-w-4xl bg-gray-900/80 backdrop-blur-lg border border-gray-700 rounded-2xl overflow-hidden shadow-xl hover:shadow-blue-500/30 hover:-translate-y-2 transition-all duration-500 group">

      {/* IMAGE */}
      <div className="w-full h-72 flex items-center justify-center bg-black">
        <img
          src={image}
          alt={title}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-500"
        />
      </div>

      {/* CONTENT */}
      <div className="p-8 text-center">
        <h2 className="text-3xl font-bold text-blue-400 mb-4">{title}</h2>

        <p className="text-gray-300 text-base mb-6">
          {description}
        </p>

        <div className="flex justify-center gap-6">
          <button className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2 rounded-lg text-white hover:scale-105 transition">
            Live Demo
          </button>

          <button className="border border-cyan-400 px-6 py-2 rounded-lg text-cyan-400 hover:bg-cyan-400 hover:text-black transition">
            Github
          </button>
        </div>
      </div>

    </div>
  );
}

export default function Projects() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 flex flex-col items-center py-20 px-8">

  <h1 className="text-5xl font-extrabold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
    My Projects
  </h1>

        <div className="flex flex-col items-center gap-12">

        <ProjectCard
          title="Cable Creators Website"
          description="A responsive cable service website built using React."
          image="/cable.png"
        />

        <ProjectCard
          title="Wedding Planner"
          description="A wedding planning website with service cards, booking options, and responsive design."
          image="/wedding.png"
        />

        <ProjectCard
          title="Qravi Food App"
          description="Food ordering platform with multiple categories and cart system."
          image="/qravi.png"
        />

      </div>

    </div>
  );
}