import { ArrowUp, Heart } from "lucide-react";
import {
  FaGithub,
  FaLinkedin
} from "react-icons/fa";
function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black/20 px-6 py-10">
      <div className="mx-auto max-w-6xl">

        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          {/* Logo */}
          <a href="#home" className="text-2xl font-bold text-white">
            Nitesh<span className="text-violet-400">.</span>
          </a>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            {["About", "Projects", "Experience", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="transition hover:text-violet-400"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 text-gray-400">
            <a
              href="https://github.com/nsrajput01"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition hover:-translate-y-1 hover:text-violet-400"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/nitesh-singh-a64291429/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition hover:-translate-y-1 hover:text-violet-400"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>

        <div className="my-8 h-px bg-white/10" />

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-gray-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} Nitesh Singh. All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            Crafted with
            <Heart size={15} className="fill-violet-400 text-violet-400" />
            by Nitesh
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 transition hover:text-violet-400"
          >
            Back to top
            <ArrowUp size={16} />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;