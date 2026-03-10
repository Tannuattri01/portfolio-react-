import React, { useEffect, useRef } from "react";

const CursorFollower = () => {
  const dotRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      const { clientX, clientY } = e;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${clientX - 25}px, ${clientY - 25}px)`;
      }
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={dotRef}
      className="pointer-events-none fixed top-0 left-0 w-12 h-12 rounded-full z-[9999] transition-all duration-150 ease-out"
      style={{
        background: "radial-gradient(circle at center, #22d3ee, #0ea5e9)",
        boxShadow: "0 0 20px #0ea5e9, 0 0 40px #22d3ee, 0 0 60px #67e8f9",
        opacity: 0.8,
        mixBlendMode: "screen",
      }}
    ></div>
  );
};

export default CursorFollower;
