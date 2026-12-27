import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0c0c0c] border-t border-white/10 px-6 py-10">

      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div>
            <h2 className="text-2xl font-bold">
              Nitesh<span className="text-blue-400">.</span>
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Building ideas into reality through technology.
            </p>
          </div>

          <div className="flex gap-6 text-gray-400">
            <a href="#home" className="hover:text-blue-400 transition">
              Home
            </a>

            <a href="#about" className="hover:text-blue-400 transition">
              About
            </a>

            <a href="#projects" className="hover:text-blue-400 transition">
              Projects
            </a>

            <a href="#contact" className="hover:text-blue-400 transition">
              Contact
            </a>
          </div>

          <div className="flex gap-5">
            <a
              href="https://github.com/nsrajput01"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-blue-400 transition"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/nitesh-singh-a64291429"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-blue-400 transition"
            >
              <FaLinkedin size={22} />
            </a>
          </div>

        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Nitesh Singh. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition text-sm"
          >
            Back to Top
            <ArrowUp size={16} />
          </a>

        </div>

      </div>
    </footer>
  );
}