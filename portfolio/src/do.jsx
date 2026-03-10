import React from "react";
import { Code, Paintbrush, Smartphone, Server } from "lucide-react"; // Optional icons

const skills = [
  {
    title: "Frontend Development",
    description:
      "I build clean, interactive user interfaces using React, Tailwind CSS, HTML5, and JavaScript. Pixel-perfect and responsive.",
    icon: <Code size={32} className="text-pink-400" />,
  },
  {
    title: "Backend Development",
    description:
      "I create powerful backends using Node.js, Express, and MongoDB with secure APIs and efficient database logic.",
    icon: <Server size={32} className="text-pink-400" />,
  },
  {
    title: "UI/UX Design",
    description:
      "I design intuitive layouts that focus on user experience and modern aesthetics using Figma and custom CSS animations.",
    icon: <Paintbrush size={32} className="text-pink-400" />,
  },
  {
    title: "Responsive Design",
    description:
      "All my websites are fully responsive and mobile-friendly. I ensure smooth usability on all screen sizes.",
    icon: <Smartphone size={32} className="text-pink-400" />,
  },
];

const WhatIDo = () => {
  return (
    <div>
    <section className=" text-white px-6 py-16 min-h-screen text-center">
      {/* Heading */}
      <h1 className="text-4xl md:text-6xl font-bold text-cyan-400 mb-8">What I Do</h1>

      {/* Intro */}
      <p className="max-w-3xl mx-auto text-lg text-gray-300 mb-16">
        I'm a passionate full-stack developer who turns ideas into real web applications.
        I specialize in building beautiful frontends and solid backend systems.
      </p>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-gray-900 p-6 rounded-xl hover:shadow-lg hover:shadow-pink-500/30 transition text-left"
          >
            <div className="mb-4">{skill.icon}</div>
            <h3 className="text-xl font-semibold text-pink-400 mb-2">{skill.title}</h3>
            <p className="text-gray-300 text-sm">{skill.description}</p>
          </div>
        ))}
      </div>
     
    </section>
    <hr />
    </div>
  );
};

export default WhatIDo;
