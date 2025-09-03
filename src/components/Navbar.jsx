import { useState } from "react";
import SkillWave from "../assets/Skillwave.svg";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-white text-black shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">

                    {/* Left: Toggle + Logo + Text */}
                    <div className="flex items-center space-x-3">
                        {/* Mobile Toggle Button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="focus:outline-none group"
                                aria-label="Toggle Menu"
                            >
                                <svg
                                    className="h-6 w-6 text-cyan-500 group-hover:text-black transition-colors duration-300"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    {isOpen ? (
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    ) : (
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M4 6h16M4 12h16M4 18h16"
                                        />
                                    )}
                                </svg>
                            </button>
                        </div>

                        {/* Logo */}
                        <img src={SkillWave} alt="logo" className="h-10 w-auto" />

                        {/* SkillWave Text - hidden on xs screens */}
                        <h1 className="hidden sm:block text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-poppins font-bold select-none">
                            <span className="text-[#1D2951]">Skill</span>
                            <span className="text-cyan-400">Wave</span>
                        </h1>
                    </div>

                    {/* Desktop Nav Links */}
                    <div className="hidden md:flex space-x-6">
                        <a href="#" className=" hover:text-cyan-500 font-semibold">Home</a>
                        <a href="#" className="hover:text-cyan-500 font-semibold">Courses</a>
                        <a href="#" className="hover:text-cyan-500 font-semibold">About Us</a>
                        <a href="#" className="hover:text-cyan-500 font-semibold">Contact Us</a>
                    </div>

                    {/* Sign In Button */}
                    <div>
                        <button className="px-3 py-1 sm:px-6 sm:py-2 rounded-full border-2 border-[#1D2951] text-[#1D2951] font-semibold shadow-[0_0_8px_rgba(0,0,0,0.3)] hover:bg-[#1D2951] hover:text-white transition text-xs sm:text-sm md:text-base whitespace-nowrap">
                            Sign In
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <div className="md:hidden bg-gray-100 text-black px-4 pt-4 pb-4 space-y-2">
                    <a href="#" className="block px-2 py-1 rounded hover:bg-gray-200">Home</a>
                    <a href="#" className="block px-2 py-1 rounded hover:bg-gray-200">Courses</a>
                    <a href="#" className="block px-2 py-1 rounded hover:bg-gray-200">About Us</a>
                    <a href="#" className="block px-2 py-1 rounded hover:bg-gray-200">Contact Us</a>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
