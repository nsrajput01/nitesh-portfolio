import { useState } from "react";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/projects";
import Reveal from "../components/Reveal";

function Projects() {

  const categories = [
    "All",
    "Software Development",
    "AI & ML",
    "Web Development",
    "IoT",
  ];

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <Reveal>
    <section id="projects" className="py-28 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="text-purple-400 uppercase tracking-widest text-sm font-semibold">
            My recent work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Featured <span className="text-purple-500">Projects</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            A collection of projects where I experiment with technologies,
            solve problems and turn ideas into working applications.
          </p>

          <div className="w-20 h-1 bg-purple-600 mx-auto mt-6 rounded-full"></div>

        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm transition ${
                activeCategory === category
                  ? "bg-purple-600 text-white"
                  : "bg-white/5 text-gray-400 border border-white/10 hover:border-purple-500"
              }`}
            >
              {category}
            </button>

          ))}

        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

          {filteredProjects.map((project) => (

            <div
              key={project.id}
              className="group bg-[#111111] border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 hover:-translate-y-2 transition duration-300"
            >

              {/* Project Preview */}
              <div className="h-48 bg-gradient-to-br from-purple-900/50 via-[#171717] to-blue-900/40 flex items-center justify-center relative">

                <span className="text-5xl font-bold text-white/10">
                  0{project.id}
                </span>

                {project.featured && (
                  <span className="absolute top-4 left-4 text-xs bg-purple-600 px-3 py-1 rounded-full">
                    Featured
                  </span>
                )}

              </div>

              {/* Project Information */}
              <div className="p-6">

                <p className="text-purple-400 text-xs uppercase tracking-wider mb-3">
                  {project.category}
                </p>

                <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7 min-h-20">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5">

                  {project.technologies.map((tech) => (

                    <span
                      key={tech}
                      className="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-gray-300 border border-white/10"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                {/* Links */}
                <div className="flex gap-5 mt-7 pt-5 border-t border-white/10">

                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm text-gray-400 hover:text-purple-400"
                    >
                      <FaGithub size={17} />
                      GitHub
                    </a>
                  ) : (
                    <span className="flex items-center gap-2 text-sm text-gray-600">
                      <FaGithub size={17} />
                      Repository pending
                    </span>
                  )}

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm text-gray-400 hover:text-purple-400"
                    >
                      <ExternalLink size={17} />
                      Live Demo
                    </a>
                  ) : (
                    <span className="flex items-center gap-2 text-sm text-gray-600">
                      <ArrowUpRight size={17} />
                      Demo pending
                    </span>
                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
    </Reveal>
  );
}

export default Projects;