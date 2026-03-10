import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import { Typewriter } from "react-simple-typewriter";
import './App.css';
import './global.css'
import About from './about';
import Cursortrail from './cursortrail';
import Do from './do';
import Projects from './projects';
import Connect from './connect';
import Contact from './contact';
import Footer from './footer';
import Preholder from './preholder';
import Projec1 from './projec1';
import Aboutme from './aboutme';
import Background from './background';
// import SocialBar from './socialbar'
import SocialBar from './socialbar';


const HeroSection = ({ theme, toggleTheme }) => {
  return (
    <div className={theme === 'dark' ? ' text-white' : 'bg-white text-black'}>
     
      <Background/>

      {/* Navbar */}
      {/* Navbar */}
{/* Navbar */}
<nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
  <div className="flex items-center gap-6 px-8 py-3 rounded-full border border-white/20 bg-white/10 backdrop-blur-lg shadow-xl">
    {/* Brand */}
    <div className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400 text-xl font-extrabold tracking-wide">
      Creative Coder
    </div>

    {/* Links */}
    <div className="hidden md:flex gap-4">
      {[
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projec1" },
        { name: "About", path: "/aboutme" },
      ].map((link) => (
        <Link
          key={link.name}
          to={link.path}
          className="px-4 py-1 rounded-full text-sm font-medium bg-white/5 text-white border border-transparent hover:border-pink-400 hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300"
        >
          {link.name}
        </Link>
      ))}
    </div>

    {/* Contact Button */}
    <Link
      to="/contact"
      className="bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white px-5 py-1 rounded-full text-sm font-medium shadow-lg hover:scale-105 hover:shadow-pink-500/50 transition-all"
    >
      Contact
    </Link>
  </div>
</nav>



      <hr />

      {/* Hero Section */}
<section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden text-white">

  {/* Background Gradient Blobs */}
  <div className="absolute w-[800px] h-[800px] bg-gradient-to-br from-pink-500 to-fuchsia-400 opacity-25 blur-[180px] rounded-full -top-72 -left-40 animate-float" />
  <div className="absolute w-[700px] h-[700px] bg-gradient-to-tr from-cyan-500 to-blue-400 opacity-20 blur-[180px] rounded-full -bottom-72 -right-40 animate-float-delayed" />

  {/* Glass Container */}
  <div className="relative z-10 bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl px-10 py-16 max-w-3xl text-center shadow-lg shadow-pink-500/10 hover:shadow-pink-500/20 transition-all duration-500">

    {/* Shine effect */}
    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] animate-shine pointer-events-none"></div>

    {/* Heading */}
    <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-fuchsia-400 to-cyan-400 bg-[length:200%_200%] animate-gradient mb-6">
      Hi, I'm Tannu 👋
    </h1>

    {/* Typewriter subtitle */}
    <h2 className="text-2xl md:text-4xl font-light text-cyan-200 mb-8">
      I'm a{" "}
      <span className="font-semibold text-cyan-400">
        <Typewriter
          words={[
            "Frontend Developer",
            "React Wizard",
            "UI Enthusiast",
            "Creative Coder",
          ]}
          loop
          cursor
          cursorStyle="|"
          typeSpeed={60}
          deleteSpeed={40}
          delaySpeed={1500}
        />
      </span>
    </h2>

    {/* Buttons */}
<div className="flex flex-col sm:flex-row gap-4 justify-center">

  <Link to="/contact">
    <button className="bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white font-bold py-3 px-8 rounded-full hover:scale-105 hover:shadow-[0_0_25px_rgba(236,72,153,0.7)] transition-all duration-300">
      Contact Me
    </button>
  </Link>

  <a
    href="/Tanu Resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-3 px-8 rounded-full hover:scale-105 hover:shadow-[0_0_25px_rgba(6,182,212,0.7)] transition-all duration-300">
      My Resume
    </button>
  </a>

</div>
  </div>
</section>






      <hr />

      <Cursortrail />
      <About />
      <Do />
      <Projects />
      <Connect />
      <Footer />
      <SocialBar/>
    </div>
  );
};

function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  // useEffect(() => {
  //   document.body.className = theme === "dark" ? "bg-black text-white" : "bg-white text-black";
  // }, [theme]);

  if (loading) {
    return <Preholder onFinish={() => setLoading(false)} />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HeroSection theme={theme} toggleTheme={toggleTheme} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/projec1" element={<Projec1 />} />
        <Route path="/aboutme" element={<Aboutme />} />
      </Routes>
    </Router>
  );
}

export default App;
