import React from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0f0f0f] to-black text-white flex flex-col justify-between">
      {/* Contact Content */}
      <section className="text-center py-24 px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent mb-6">
          Let’s Connect
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto text-lg mb-12">
          Feel free to reach out — whether it's a project, collaboration, or just to say hello!
        </p>

        {/* Contact Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="mailto:tannuattri01@gmail.com"
            className="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-8 py-4 rounded-full transition duration-300"
          >
            📩 Email Me
          </a>
          <a
            href="https://www.linkedin.com/feed/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-8 py-4 rounded-full transition duration-300"
          >
            🔗 LinkedIn
          </a>
        </div>
      </section>


      {/* Footer */}
       <footer className="relative w-full bg-[#0f0f0f] py-12 text-white overflow-hidden">
  {/* Sliding languages */}
  <div className="absolute bottom-8 left-0 w-full overflow-hidden">
    <div className="whitespace-nowrap animate-slide text-cyan-400 text-5xl font-bold tracking-wider px-6 flex items-center gap-6">
      <span className="text-6xl">🌐</span> HTML
      <span className="text-6xl">🎨</span> CSS
      <span className="text-6xl">💨</span> Tailwind
      <span className="text-6xl">🧠</span> JavaScript
      <span className="text-6xl">⚛️</span> React
      <span className="text-6xl">🌐</span> Node.js
      <span className="text-6xl">🚀</span> Express
      <span className="text-6xl">🍃</span> MongoDB
      <span className="text-6xl">🐙</span> GitHub
      <span className="text-6xl">🔗</span> REST APIs
    </div>
  </div>

  {/* Main footer content */}
  <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 px-6">
    
    {/* Branding */}
   <div className="flex items-center gap-4 mb-20 mr-20">
  <img
    src="/girl.png"
    alt="Logo"
    className="w-16 h-16 rounded-full border-4 border-pink-500"
  />
  <div className="text-7xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400 text-transparent bg-clip-text tracking-wide">
    Creative Coder
  </div>
</div>


    <div className="flex flex-col items-center gap-4 mb-15">
      {/* Email */}
      <div className="flex items-center gap-2 text-gray-400 text-lg">
        <MdEmail className="text-pink-500 text-2xl" />
        <span className="hover:text-white transition">tannuattri01@gmail.com</span>
      </div>

      {/* Social Links */}
      <div className="flex gap-6 text-xl text-gray-400">
        <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition duration-300">
          <FaGithub />
        </a>
        <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition duration-300">
          <FaLinkedin />
        </a>
        <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition duration-300">
          <FaInstagram />
        </a>
      </div>
    </div>
  </div>
</footer>

    </div>
  );
};

export default Contact;
