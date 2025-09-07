import React from "react";
import Navbar from "./Navbar";
import Input from "./Input";

const Main = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="pt-20 sm:pt-24 md:pt-28 flex flex-col justify-center items-center px-4">
        <div className="w-full max-w-3xl">
          <Input />
        </div>
      </div>
    </div>
  );
};

export default Main;
