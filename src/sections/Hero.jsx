import { TypeAnimation } from "react-type-animation";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-28 sm:px-8 lg:px-12"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="absolute -right-40 top-1/3 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-violet-200">
            <Sparkles size={15} />
            Developer & AI/ML Enthusiast
          </div>

          <p className="mb-3 text-lg text-zinc-400">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold leading-tight tracking-tight text-white sm:text-7xl lg:text-8xl">
            Nitesh
            <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Singh.
            </span>
          </h1>

          <h2 className="mt-7 text-xl font-medium text-zinc-300 sm:text-2xl">
            I build as a{" "}
            <span className="text-violet-400">
              <TypeAnimation
                sequence={[
                  "Software Developer",
                  1800,
                  "Python Developer",
                  1800,
                  "AI/ML Enthusiast",
                  1800,
                  "Problem Solver",
                  1800,
                ]}
                speed={45}
                repeat={Infinity}
              />
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
            I'm a Computer Science Engineering student specialising
            in Artificial Intelligence and Machine Learning.
            I enjoy building practical applications, exploring
            emerging technologies, and turning ideas into
            meaningful digital solutions.
          </p>

          {/* Community */}
          <div className="mt-6 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-green-400" />

            <p className="text-sm text-zinc-400">
              Community Co-lead at{" "}
              <span className="font-semibold text-white">
                Hustler Hive Nashik
              </span>
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-black transition hover:-translate-y-1 hover:bg-violet-200"
            >
              Explore Projects
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:border-violet-400 hover:bg-violet-400/10"
            >
              <Download size={17} />
              Download Resume
            </a>

          </div>

          {/* Social links */}
          <div className="mt-10 flex items-center gap-5">

            <span className="text-xs uppercase tracking-widest text-zinc-500">
              Find me on
            </span>

            <a
              href="https://github.com/nsrajput01"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-zinc-400 transition hover:scale-110 hover:text-white"
            >
              <FaGithub size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/nitesh-singh-a64291429"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-400 transition hover:scale-110 hover:text-white"
            >
              <FaLinkedin size={24} />
            </a>

          </div>
        </div>

        {/* RIGHT PROFILE IMAGE */}
        <div className="relative mx-auto flex w-full max-w-md items-center justify-center">

          <div className="absolute h-[90%] w-[90%] rounded-full border border-violet-400/20" />

          <div className="absolute h-full w-full rounded-full border border-dashed border-white/10" />

          <div className="relative aspect-[4/5] w-[80%] overflow-hidden rounded-[2rem] border border-white/20 bg-zinc-900 shadow-[0_30px_100px_-30px_rgba(139,92,246,0.5)]">

            <img
              src="/profile.jpg"
              alt="Nitesh Singh"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          </div>

          {/* Floating cards */}
          <div className="absolute -bottom-5 left-0 rounded-2xl border border-white/10 bg-zinc-900/95 p-4 shadow-xl">
            <p className="text-xs text-zinc-500">
              Currently focused on
            </p>
            <p className="mt-1 font-semibold text-white">
              Building & Learning
            </p>
          </div>

          <div className="absolute -right-4 top-10 rounded-2xl border border-violet-400/20 bg-zinc-900/95 p-4 shadow-xl">
            <p className="text-xs text-zinc-500">
              Interests
            </p>
            <p className="mt-1 font-semibold text-violet-300">
              Code · AI · Innovation
            </p>
          </div>

        </div>

      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-widest text-zinc-500 transition hover:text-white md:flex"
      >
        Scroll to explore
        <ArrowDown size={15} />
      </a>

    </section>
  );
}

export default Hero;