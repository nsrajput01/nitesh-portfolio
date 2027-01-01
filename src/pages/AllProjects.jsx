import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";
import {
  FaGithub
} from "react-icons/fa";

function AllProjects() 
{
  return (
    <main className="min-h-screen bg-[#080812] px-6 py-20">

      <div className="mx-auto max-w-6xl">

        <Reveal>
          <Link
            to="/"
            className="mb-12 inline-flex items-center gap-2 text-gray-400 transition hover:text-violet-400"
          >
            <ArrowLeft size={18} />
            Back to Portfolio
          </Link>

          <div className="mb-14">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              My Development Journey
            </span>

            <h1 className="mt-4 text-4xl font-bold text-white md:text-6xl">
              All My <span className="text-violet-400">Projects</span>
            </h1>

            <p className="mt-5 max-w-xl leading-7 text-gray-400">
              Explore my projects, experiments and practical implementations
              across different technologies.
            </p>

            <p className="mt-5 text-sm text-violet-400">
              {projects.length} Projects
            </p>
          </div>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 3) * 0.1}>
              <div className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-2 hover:border-violet-500/40">

                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-violet-600/20 to-cyan-500/10">
                  <span className="text-4xl font-bold text-white/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="p-6">

                  <h2 className="text-xl font-bold text-white">
                    {project.title}
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies?.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs text-violet-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-5">

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-gray-300 hover:text-violet-400"
                      >
                        <FaGithub size={17} />
                        GitHub
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-gray-300 hover:text-violet-400"
                      >
                        <ExternalLink size={17} />
                        Live Demo
                      </a>
                    )}

                  </div>
                </div>
              </div>
            </Reveal>
          ))}

        </div>

        <div className="mt-16 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-7 py-4 font-semibold text-white transition hover:bg-violet-500"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </div>

      </div>
    </main>
  );
}

export default AllProjects;