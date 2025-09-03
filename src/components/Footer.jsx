import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="text-black py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* About / Brand */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold font-poppins">
            <span className="text-[#1D2951]">Skill</span>
            <span className="text-cyan-400">Wave</span>
          </h2>
          <p className="opacity-90">
            Empowering learners with the best online courses to grow skills, advance careers, and achieve goals.
          </p>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-cyan-500"><FaFacebookF /></a>
            <a href="#" className="hover:text-cyan-500"><FaTwitter /></a>
            <a href="#" className="hover:text-cyan-500"><FaInstagram /></a>
            <a href="#" className="hover:text-cyan-500"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-2">
          <h3 className="font-semibold text-lg">Quick Links</h3>
          <ul className="space-y-1 opacity-90">
            <li><a href="#home" className="hover:text-cyan-500 transition">Home</a></li>
            <li><a href="#about" className="hover:text-cyan-500 transition">About</a></li>
            <li><a href="#courses" className="hover:text-cyan-500 transition">Courses</a></li>
            <li><a href="#contact" className="hover:text-cyan-500 transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-2">
          <h3 className="font-semibold text-lg">Contact Us</h3>
          <p className="opacity-90">123 Learning Street, Knowledge City</p>
          <p className="opacity-90">Email: info@skillwave.com</p>
          <p className="opacity-90">Phone: +91 123 456 7890</p>
        </div>

      </div>

      <div className="mt-8 text-center text-sm opacity-70">
        &copy; {new Date().getFullYear()} SkillWave. All rights reserved.
      </div>
    </footer>
  );
}
