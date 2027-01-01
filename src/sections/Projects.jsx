import { FaGithub } from "react-icons/fa";

import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";

function Projects() {
  const featuredProjects = projects.slice(0, 2);

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">

        <Reveal>
          <div className="mb-14 text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              My Work
            </span>

            <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
              Featured <span className="text-violet-400">Projects</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-gray-400">
              A selection of projects showcasing my development journey,
              technical skills and creativity.
            </p>
          </div>
        </Reveal>

        {/* Only two projects */}
        <div className="grid gap-8 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.15}>
              <div className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition duration-500 hover:-translate-y-2 hover:border-violet-500/40">

                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-violet-600/20 via-purple-500/10 to-cyan-500/10">
                  <span className="text-5xl font-bold text-white/20">
                    0{index + 1}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies?.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs text-violet-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex gap-5">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-gray-300 transition hover:text-violet-400"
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
                        className="flex items-center gap-2 text-sm text-gray-300 transition hover:text-violet-400"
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

        {/* View All Projects */}
        <Reveal delay={0.3}>
          <div className="mt-14 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-3 rounded-xl border border-violet-500/40 bg-violet-600/10 px-8 py-4 font-semibold text-white transition hover:bg-violet-600 hover:shadow-lg hover:shadow-violet-500/20"
            >
              View All Projects
              <ArrowRight size={19} />
            </Link>
          </div>
        </Reveal>

      </div>
    </section>
  );
}

export default Projects;