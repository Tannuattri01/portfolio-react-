import React from "react";
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaGithub,
  FaNode, FaPython, FaBootstrap,
} from "react-icons/fa";
import {
  SiTailwindcss, SiExpress, SiMongodb,
} from "react-icons/si";
import { motion } from "framer-motion";

const skills = [
  { icon: <FaHtml5 />, label: "HTML5", color: "text-orange-500" },
  { icon: <FaCss3Alt />, label: "CSS3", color: "text-blue-500" },
  { icon: <FaBootstrap />, label: "Bootstrap", color: "text-purple-500" },
  { icon: <FaJs />, label: "JavaScript", color: "text-yellow-400" },
  { icon: <FaReact />, label: "React", color: "text-cyan-400" },
  { icon: <SiTailwindcss />, label: "Tailwind", color: "text-sky-400" },
  { icon: <FaGithub />, label: "GitHub", color: "text-gray-500" },
  { icon: <FaNode />, label: "Node.js", color: "text-green-600" },
  { icon: <SiExpress />, label: "Express.js", color: "text-gray-400" },
  { icon: <SiMongodb />, label: "MongoDB", color: "text-green-500" },
  { icon: <FaPython />, label: "Python", color: "text-blue-400" },
];

const AboutMe = () => {
  return (
    <div className="min-h-screen px-6 py-14 bg-gradient-to-tr from-pink-50 to-blue-50 dark:from-black dark:to-gray-900 text-black dark:text-white">
      <motion.h1
        className="text-4xl md:text-5xl font-bold mb-6 text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
         About Me
      </motion.h1>

      <motion.p
        className="max-w-2xl mx-auto text-lg text-center mb-12 leading-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        I'm <span className="text-pink-500 font-semibold">Tannu</span>, a frontend developer who loves to create delightful user experiences.
        I enjoy working with <span className="text-cyan-500 font-semibold">React</span>, building clean designs with <span className="text-sky-400 font-semibold">Tailwind</span>, and styling with <span className="text-purple-500 font-semibold">Bootstrap</span>.
        Also exploring backend with <span className="text-yellow-400 font-semibold">Python</span>.
      </motion.p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="bg-white/20 backdrop-blur-lg dark:bg-white/10 rounded-xl p-4 flex flex-col items-center shadow-md hover:scale-105 transition-transform"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            viewport={{ once: true }}
          >
            <div className={`text-4xl mb-2 ${skill.color}`}>{skill.icon}</div>
            <p className="text-sm font-semibold">{skill.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AboutMe;
