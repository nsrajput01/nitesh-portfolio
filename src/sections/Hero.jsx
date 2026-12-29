import { TypeAnimation } from "react-type-animation";

import { Download, ArrowUpRight } from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-28 px-6 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Content */}
        <div>
          <p className="text-purple-400 font-medium tracking-widest uppercase text-sm mb-5">
            Welcome to my portfolio
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Hi, I'm <span className="text-purple-500">Nitesh Singh</span>
          </h1>

          <h2 className="text-2xl md:text-3xl mt-6 font-semibold text-gray-300">
            I'm a{" "}
            <span className="text-purple-400">
              <TypeAnimation
                sequence={[
                  "Python Developer",
                  2000,
                  "AI & ML Enthusiast",
                  2000,
                  "Software Developer",
                  2000,
                  "Problem Solver",
                  2000,
                ]}
                speed={50}
                repeat={Infinity}
              />
            </span>
          </h2>

          <p className="text-gray-400 mt-7 leading-8 max-w-xl">
            I am a Computer Science Engineering student passionate about
            Artificial Intelligence, Machine Learning and Software Development.
            I enjoy building practical projects and turning ideas into
            meaningful digital solutions.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="#projects"
              className="flex items-center gap-2 px-7 py-3 rounded-full bg-purple-600 hover:bg-purple-700 transition font-medium"
            >
              View Projects
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-7 py-3 rounded-full border border-white/20 hover:bg-white/10 transition font-medium"
            >
              <Download size={18} />
              Download CV
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-5 mt-10">
            <a
              href="https://github.com/nsrajput01"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-3 rounded-full border border-white/10 hover:border-purple-500 hover:text-purple-400 transition"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/nitesh-singh-a64291429"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-3 rounded-full border border-white/10 hover:border-purple-500 hover:text-purple-400 transition"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>

        {/* Right Profile Image */}
        <div className="flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600 to-blue-500 blur-md opacity-30"></div>

            <img
              src="/profile.jpg"
              alt="Nitesh Singh"
              className="w-64 h-64 sm:w-96 sm:h-96 md:w-96 md:h-96 object-cover rounded-full mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
