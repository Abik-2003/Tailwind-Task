import React from "react";
import heroImage from "../assets/course.jpg";

const Hero = () => {
  return (
    <section className="mt-20 text-gray-800 dark:text-gray-200 py-20 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8">

        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-poppins">
            <span className="text-[#15346d]">SkillWave Training</span>

          </h1>
          <p className="mb-6 text-lg md:text-xl text-[#4e5b7b]">
            Learn new skills and grow your career. Explore our high-quality courses and projects.
          </p>
          <button className="bg-yellow-400 text-[#1b3461]  px-6 py-3 rounded-full font-semibold hover:bg-[#1b3461] hover:text-white hover:shadow-md transform hover:scale-105 transition duration-300">
            Get Started
          </button>

        </div>

        {/* Image */}
        <div className="md:w-1/2">
          <img
            src={heroImage}
            alt="Hero"
            className="rounded-lg shadow-lg w-full h-auto object-cover"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
