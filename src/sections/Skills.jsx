import {
  Code2,
  Globe,
  BrainCircuit,
  Database,
  Wrench,
  Cpu,
  Terminal,
} from "lucide-react";

import Reveal from "../components/Reveal";

function Skills() {
  const categories = [
    {
      title: "Programming Languages",
      icon: Code2,
      description: "Languages I use to develop applications and solve problems.",
      skills: ["Python", "Java", "C", "C++", "JavaScript"],
    },
    {
      title: "Web Development",
      icon: Globe,
      description: "Building responsive websites and web applications.",
      skills: ["HTML", "CSS", "React", "Vite", "Tailwind CSS", "Flask"],
    },
    {
      title: "AI & Machine Learning",
      icon: BrainCircuit,
      description: "Exploring intelligent systems and computer vision.",
      skills: ["OpenCV", "YOLO", "Computer Vision", "Object Detection"],
    },
    {
      title: "Databases",
      icon: Database,
      description: "Working with structured data and application storage.",
      skills: ["SQLite", "MySQL"],
    },
    {
      title: "Developer Tools",
      icon: Wrench,
      description: "Tools used in development and project management.",
      skills: ["Git", "GitHub", "VS Code", "Vercel"],
    },
    {
      title: "Hardware & IoT",
      icon: Cpu,
      description: "Experimenting with electronics and connected systems.",
      skills: ["Arduino", "ESP8266", "ESP32", "Sensors"],
    },
  ];

  return (
    <Reveal>
      <section
        id="skills"
        className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-12 lg:py-32"
      >
        <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-16">
            <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              <span className="h-px w-10 bg-violet-500" />
              My Expertise
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Technologies I
              <span className="block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                work with.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
              A collection of technologies, tools and concepts I use
              while building projects and continuously developing
              my technical skills.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {categories.map((category, index) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.title}
                  className="group rounded-2xl border border-white/10 bg-[#101014] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-500/40 hover:bg-[#15131d]"
                >
                  <div className="mb-6 flex items-center justify-between">

                    <div className="rounded-xl border border-violet-400/20 bg-violet-500/10 p-3 text-violet-400 transition group-hover:bg-violet-500 group-hover:text-white">
                      <Icon size={25} />
                    </div>

                    <span className="text-sm font-medium text-zinc-700">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white">
                    {category.title}
                  </h3>

                  <p className="mt-3 min-h-[48px] text-sm leading-6 text-zinc-500">
                    {category.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-violet-400/40 hover:text-violet-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}

          </div>

          {/* Bottom message */}
          <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <Terminal className="text-violet-400" size={23} />

            <p className="text-sm text-zinc-400">
              Always learning, experimenting and exploring new technologies.
            </p>
          </div>

        </div>
      </section>
    </Reveal>
  );
}

export default Skills;