import React, { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Background from './background';

const ContactPage = () => {
  const [formVisible, setFormVisible] = useState(false);
  const svgRef = useRef(null);
  const inView = useInView(svgRef, { once: true });

  useEffect(() => {
    if (inView) {
      const totalDrawTime = 3 + 1.5 + 1.3;
      const timer = setTimeout(() => {
        setFormVisible(true);
      }, totalDrawTime * 1000);

      return () => clearTimeout(timer);
    }
  }, [inView]);

  return (
    <section
      id="contact"
      className="min-h-screen  text-white px-6 py-20 flex flex-col lg:flex-row items-center justify-center gap-16"
    >
      <Background/>
      {/* Left Side */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full lg:w-1/2 space-y-6"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-pink-500">Let’s Connect 📞</h1>
        <p className="text-gray-400">
          Reach out for collaborations, freelance work, or just a friendly chat!
        </p>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-lg text-cyan-400">📧 Email</h3>
            <p className="text-gray-300">tannuattri01@gmail.com</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-cyan-400">📱 Phone</h3>
            <p className="text-gray-300">+91 8222847984</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-cyan-400">📍 Location</h3>
            <p className="text-gray-300">Rohtak,Haryana, India</p>
          </div>
        </div>
      </motion.div>

      {/* Right Side */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center">
        {/* SVG Drawing Animation */}
        {!formVisible ? (
          <motion.svg
            ref={svgRef}
            width="200"
            height="200"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mb-8"
          >
            {/* Phone Receiver */}
            <motion.path
              d="M21.8 14.9C20.7 13.5 17.3 13.2 15.5 13.1C14.3 13 13 14.3 12.6 15.5C10.9 21 16.3 30.2 23.5 37.5C30.7 44.7 39.9 50.1 45.4 48.4C46.6 48 47.9 46.7 47.8 45.5C47.7 43.7 47.4 40.3 46 39.2C44.7 38.1 41.7 36.7 40.4 36.7C39.1 36.6 37.5 38.1 36.4 39.2C35.3 40.3 34.4 40.5 33 39.1C30.5 36.7 27.3 32.3 26.3 30C25.6 28.3 26.5 27.7 27.5 26.6C28.6 25.5 30 23.9 30 22.6C30 21.3 28.6 18.3 27.5 17C26.4 15.7 24 14.1 21.8 14.9Z"
              stroke="#00ffff"
              strokeWidth="1.5"
              strokeDasharray="500"
              strokeDashoffset={inView ? 0 : 500}
              initial={false}
              animate={{ strokeDashoffset: inView ? 0 : 500 }}
              transition={{ duration: 2 }}
            />
            {/* Signal waves */}
            <motion.path
              d="M42 8C47.5 12 52 18 54 24"
              stroke="#00ffff"
              strokeWidth="1.5"
              strokeDasharray="100"
              strokeDashoffset={inView ? 0 : 100}
              transition={{ duration: 1.2, delay: 1 }}
            />
            <motion.path
              d="M45 5C52 10 58 17 60 24"
              stroke="#00ffff"
              strokeWidth="1.5"
              strokeDasharray="100"
              strokeDashoffset={inView ? 0 : 100}
              transition={{ duration: 1.2, delay: 1.2 }}
            />
            <motion.path
              d="M48 2C56 8 62 15 64 24"
              stroke="#00ffff"
              strokeWidth="1.5"
              strokeDasharray="100"
              strokeDashoffset={inView ? 0 : 100}
              transition={{ duration: 1.2, delay: 1.4 }}
            />
          </motion.svg>
        ) : (
          <motion.form
            onSubmit={(e) => {
              e.preventDefault();
              alert("✅ Message Sent Successfully!");
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full bg-white text-black rounded-2xl p-6 shadow-xl space-y-4"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-md border border-gray-300"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-md border border-gray-300"
              required
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full p-3 rounded-md border border-gray-300"
              required
            ></textarea>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 to-cyan-500 text-white py-3 rounded-md font-semibold hover:opacity-90 transition"
            >
              Send Message
            </button>
          </motion.form>
        )}
      </div>
      <hr />
    </section>
  );
};

export default ContactPage;
