import React, { useEffect } from "react";

const Preloader = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2500); // 2.5 seconds

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="h-screen w-full flex flex-col justify-center items-center bg-black text-white">
      <h1 className="text-4xl font-bold text-pink-500 animate-pulse">
        Welcome, Creative Coder 💻
      </h1>
      <p className="text-gray-400 mt-4 text-lg">Loading your portfolio...</p>
    </div>
  );
};

export default Preloader;
