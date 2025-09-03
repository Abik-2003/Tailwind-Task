import React from "react";

export default function ContactUs() {
  return (
    <section className="bg-gradient-to-r from-[#1b428a] to-[#03b7d7] text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* Left Side - Text */}
        <div className="flex flex-col justify-center h-full" style={{ paddingBottom: '2rem' }}>
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="text-lg opacity-90 leading-relaxed ">
            We’d love to hear from you! Whether you have questions about our courses,
            need help choosing the right program, want advice on learning paths, or just
            wish to share your valuable feedback and suggestions, our friendly and dedicated
            team is here to support you every step of the way and ensure you have the best
            possible experience with us.
          </p>


        </div>

        {/* Right Side - Form */}
        <div className="bg-transparent">
          <form className="space-y-6">
            {/* First + Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-medium mb-1">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full px-4 py-3 rounded-xl text-black border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-white font-medium mb-1">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full px-4 py-3 rounded-xl text-black border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-white font-medium mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-xl text-black border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none"
                required
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-white font-medium mb-1">
                Subject <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Subject"
                className="w-full px-4 py-3 rounded-xl text-black border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none"
                required
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-white font-medium mb-1">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                rows="5"
                placeholder="Message"
                className="w-full px-4 py-3 rounded-xl text-black border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none"
                required
              ></textarea>
            </div>

            {/* Send Button */}
            <button
              type="submit"
              className="w-full sm:w-40 py-3 rounded-full bg-yellow-400 text-[#1b3461] font-semibold hover:bg-[#1b3461] hover:text-white transition"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
