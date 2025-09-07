import React from "react";
import { MdMonetizationOn } from "react-icons/md";

const Navbar = () => {
  return (
    <div
      className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] sm:w-[90%] max-w-4xl 
      bg-white/20 backdrop-blur-md border border-white/30 
      rounded-2xl shadow-lg flex justify-center items-center gap-2 py-3 px-4"
    >
      <MdMonetizationOn className="text-red-500 text-xl sm:text-2xl" />
      <span className="text-white text-sm sm:text-lg font-semibold tracking-wide text-center">
        YouTubeEarnings Calculator
      </span>
    </div>
  );
};

export default Navbar;
