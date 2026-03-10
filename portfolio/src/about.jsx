import React from "react";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

const AboutMe = () => {
  return (
    <section className="text-white min-h-screen px-6 py-16 flex flex-col items-center text-center">
      {/* Main Heading */}
      <h1 className="text-4xl md:text-6xl font-bold text-pink-500 mb-8">
        About Me
      </h1>

      {/* Introduction Paragraph */}
      <p className="max-w-3xl text-lg md:text-xl text-gray-300 mb-10">
        Hi! I'm <span className="text-pink-400 font-semibold">Tannu</span>, a passionate and creative full-stack developer. I love turning ideas into real, user-friendly websites and web apps. Whether it’s designing smooth UI in the frontend or building strong backend systems, I enjoy every step of the development process.
      </p>

      {/* Full Stack Technologies */}
      <div className="max-w-4xl grid grid-cols-2 md:grid-cols-3 gap-6 text-lg mb-14">
        <div className="bg-gray-800 p-4 rounded-lg shadow hover:scale-105 transition">HTML</div>
        <div className="bg-gray-800 p-4 rounded-lg shadow hover:scale-105 transition">CSS / Tailwind</div>
        <div className="bg-gray-800 p-4 rounded-lg shadow hover:scale-105 transition">JavaScript</div>
        <div className="bg-gray-800 p-4 rounded-lg shadow hover:scale-105 transition">React</div>
        <div className="bg-gray-800 p-4 rounded-lg shadow hover:scale-105 transition">Node.js</div>
        <div className="bg-gray-800 p-4 rounded-lg shadow hover:scale-105 transition">Express</div>
        <div className="bg-gray-800 p-4 rounded-lg shadow hover:scale-105 transition">MongoDB</div>
        <div className="bg-gray-800 p-4 rounded-lg shadow hover:scale-105 transition">Git & GitHub</div>
        <div className="bg-gray-800 p-4 rounded-lg shadow hover:scale-105 transition">REST APIs</div>
      </div>

      {/* Social Links */}
      <div className="flex gap-8">
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-pink-400 text-3xl hover:scale-110 transition"
        >
          <FaInstagram />
        </a>
        <a
          href="https://www.linkedin.com/feed/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 text-3xl hover:scale-110 transition"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-300 text-3xl hover:scale-110 transition"
        >
          <FaGithub />
        </a>
      </div>
    </section>
  );
};

export default AboutMe;
