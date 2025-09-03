import React from 'react';
import HeroImage from '../assets/about.jpg';

export default function SimpleAboutSection() {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">

        {/* Left: Text */}
        <div className="lg:w-1/2">
          <h2 className="text-3xl sm:text-4xl text-[#15346d] font-bold mb-4">About SkillWave</h2>
          <p className="text-[#4e5b7b] dark:text-[#4e5b7bcc] mb-6">
            SkillWave offers practical, hands-on courses to help you build real-world projects. Learn at your own pace and join a community of motivated learners.
          </p>
          <div className="flex gap-4">
            <a href="#courses" className=" bg-yellow-400 text-[#1b3461] px-6 py-3 rounded-full font-semibold 
               hover:bg-[#1b3461] hover:text-white hover:shadow-lg transform hover:scale-105 
               transition duration-300 ease-in-out">Browse Courses</a>
            <a href="#contact"
              className="bg-transparent text-[#1b3461] 
               border-2 border-black dark:border-cyan-400 
               px-6 py-3 rounded-full font-semibold 
               hover:bg-[#1b3461] hover:text-white hover:shadow-lg 
               transform hover:scale-105 
               transition duration-300 ease-in-out">Contact Us</a>
          </div>
        </div>

        {/* Right: Image */}
        <div className="lg:w-1/2">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img src={HeroImage} alt="Students collaborating" className="w-full h-72 object-cover" />
          </div>
        </div>

      </div>
    </section>
  );
}
