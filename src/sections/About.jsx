import {
  Code2,
  BrainCircuit,
  Lightbulb,
  GraduationCap,
  Users,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

import Reveal from "../components/Reveal";

function About() {
  const highlights = [
    {
      icon: <Code2 size={24} />,
      title: "Software Development",
      description:
        "Building practical applications with a focus on functionality, clean code and solving real-world problems.",
      number: "01",
    },
    {
      icon: <BrainCircuit size={24} />,
      title: "AI & Machine Learning",
      description:
        "Exploring artificial intelligence, computer vision and intelligent systems through hands-on projects.",
      number: "02",
    },
    {
      icon: <Lightbulb size={24} />,
      title: "Problem Solving",
      description:
        "Breaking down complex challenges and transforming ideas into meaningful digital solutions.",
      number: "03",
    },
    {
      icon: <Users size={24} />,
      title: "Community Leadership",
      description:
        "Contributing as Community Co-lead at Hustler Hive Nashik and helping create opportunities for developers.",
      number: "04",
    },
  ];

  return (
    <Reveal>
      <section
        id="about"
        className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-12 lg:py-32"
      >
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Section heading */}
          <div className="mb-16">
            <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              <span className="h-px w-10 bg-violet-500" />
              Get to know me
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              More than just
              <span className="block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                writing code.
              </span>
            </h2>
          </div>

          {/* Main layout */}
          <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr]">

            {/* About text */}
            <div>
              <h3 className="mb-7 text-2xl font-semibold leading-relaxed text-white sm:text-3xl">
                I'm Nitesh Singh, a developer who loves building,
                experimenting and learning.
              </h3>

              <div className="space-y-5 text-base leading-8 text-zinc-400">
                <p>
                  I'm pursuing a B.Tech in Computer Science Engineering
                  with a specialisation in Artificial Intelligence and
                  Machine Learning at Sandip University.
                </p>

                <p>
                  My interests include software development, artificial
                  intelligence, computer vision and building applications
                  that solve practical problems.
                </p>

                <p>
                  I believe the best way to learn technology is by
                  building with it. Through my projects, I continuously
                  explore new tools, experiment with ideas and improve
                  my development skills.
                </p>

                <p>
                  Beyond coding, I contribute to the developer ecosystem
                  as Community Co-lead at Hustler Hive Nashik, where I
                  participate in community building and technical events.
                </p>
              </div>

              {/* Education card */}
              <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-violet-500/40">

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
                    <GraduationCap size={28} />
                  </div>

                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-violet-400">
                      Education
                    </p>

                    <h4 className="text-lg font-semibold text-white">
                      Bachelor of Technology
                    </h4>

                    <p className="mt-1 text-sm text-zinc-400">
                      Computer Science Engineering – AI & ML
                    </p>

                    <p className="mt-2 text-sm text-zinc-500">
                      Sandip University
                    </p>
                  </div>
                </div>

              </div>

              {/* Community link */}
              <div className="mt-6 flex items-center gap-2 text-sm text-zinc-400">
                <Rocket size={17} className="text-violet-400" />

                <span>
                  Building connections through technology and community.
                </span>
              </div>
            </div>

            {/* Highlight cards */}
            <div className="grid gap-4 sm:grid-cols-2">

              {highlights.map((item) => (
                <div
                  key={item.number}
                  className="group relative min-h-[230px] overflow-hidden rounded-2xl border border-white/10 bg-[#101014] p-6 transition duration-300 hover:-translate-y-2 hover:border-violet-500/40 hover:bg-[#15131d]"
                >

                  <span className="absolute right-5 top-5 text-sm font-medium text-zinc-700">
                    {item.number}
                  </span>

                  <div className="mb-7 inline-flex rounded-xl border border-violet-400/20 bg-violet-500/10 p-3 text-violet-400 transition group-hover:bg-violet-500 group-hover:text-white">
                    {item.icon}
                  </div>

                  <h4 className="mb-3 text-lg font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="text-sm leading-7 text-zinc-400">
                    {item.description}
                  </p>

                  <ArrowUpRight
                    size={18}
                    className="absolute bottom-6 right-6 text-zinc-700 transition group-hover:text-violet-400"
                  />

                </div>
              ))}

            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default About;