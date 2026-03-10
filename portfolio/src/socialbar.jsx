import React from "react";
import { FaWhatsapp, FaTelegramPlane } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

function SocialBar() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">

      {/* WhatsApp */}
      <a
        href="https://wa.me/918222848984"
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-green-400 hover:scale-110 hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300"
      >
        <FaWhatsapp size={20} />
      </a>

      {/* Telegram */}
      <a
        href="https://t.me/Tannuatrii"
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sky-400 hover:scale-110 hover:shadow-lg hover:shadow-sky-500/50 transition-all duration-300"
      >
        <FaTelegramPlane size={20} />
      </a>

      {/* Email */}
      <a
        href="mailto:tannuattri01@gmail.com"
        className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-pink-400 hover:scale-110 hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300"
      >
        <HiOutlineMail size={20} />
      </a>

    </div>
  );
}

export default SocialBar;