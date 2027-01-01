import {
  Users,
  CalendarDays,
  Presentation,
  Code2,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import Reveal from "../components/Reveal";

function Experience() {
  const responsibilities = [
    {
      icon: CalendarDays,
      title: "Event Organisation",
      description:
        "Supporting the planning and coordination of technical meetups and community events.",
    },
    {
      icon: Users,
      title: "Community Building",
      description:
        "Connecting with developers, students and technology enthusiasts.",
    },
    {
      icon: Presentation,
      title: "Creative Initiatives",
      description:
        "Contributing to presentations, promotional materials and event activities.",
    },
    {
      icon: Code2,
      title: "Technical Collaboration",
      description:
        "Encouraging technical learning, collaboration and knowledge sharing.",
    },
  ];

  return (
    <Reveal delay={0.1}>
      <section
        id="experience"
        className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-12 lg:py-32"
      >
        {/* Background */}
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-16">

            <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              <span className="h-px w-10 bg-violet-500" />
              Beyond Development
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Experience &
              <span className="block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Community.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
              Technology is not just about writing code.
              It's also about collaborating, sharing knowledge
              and building communities.
            </p>

          </div>

          {/* Experience Card */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101014] p-7 sm:p-10 lg:p-12">

            {/* Decorative glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-500/10 blur-[100px]" />

            <div className="relative">

              {/* Role Header */}
              <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-start">

                <div className="flex items-start gap-5">

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-400">
                    <Users size={30} />
                  </div>

                  <div>
                    <span className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-violet-400">
                      <Sparkles size={14} />
                      Community Leadership
                    </span>

                    <h3 className="text-2xl font-bold text-white sm:text-3xl">
                      Community Co-lead
                    </h3>

                    <p className="mt-2 text-lg font-medium text-violet-400">
                      Hustler Hive Nashik
                    </p>
                  </div>

                </div>

                <span className="w-fit rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-xs font-semibold text-green-400">
                  2026 – Present
                </span>

              </div>

              {/* Description */}
              <p className="relative mt-9 max-w-3xl text-base leading-8 text-zinc-400">
                Contributing to the developer ecosystem through
                community activities, technical events, creative
                initiatives and collaboration. Working alongside
                community members to create opportunities for
                students and technology enthusiasts to connect,
                learn and grow.
              </p>

              {/* Responsibilities */}
              <div className="mt-12">

                <h4 className="mb-6 text-sm font-semibold uppercase tracking-widest text-zinc-500">
                  Areas of Contribution
                </h4>

                <div className="grid gap-4 sm:grid-cols-2">

                  {responsibilities.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:bg-violet-500/[0.04]"
                      >

                        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 transition group-hover:bg-violet-500 group-hover:text-white">
                          <Icon size={22} />
                        </div>

                        <h5 className="text-lg font-semibold text-white">
                          {item.title}
                        </h5>

                        <p className="mt-3 text-sm leading-7 text-zinc-400">
                          {item.description}
                        </p>

                      </div>
                    );
                  })}

                </div>

              </div>

              {/* Community Highlight */}
              <div className="mt-10 flex flex-col justify-between gap-5 rounded-2xl border border-violet-400/20 bg-violet-500/[0.05] p-6 sm:flex-row sm:items-center">

                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                    My Community
                  </p>

                  <h4 className="mt-2 text-xl font-bold text-white">
                    Hustler Hive Nashik
                  </h4>

                  <p className="mt-2 text-sm text-zinc-400">
                    Building connections through technology.
                  </p>
                </div>

                <a
                  href="https://hustlerhive.tech/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 transition hover:text-violet-300"
                >
                  Connect
                  <ArrowUpRight size={17} />
                </a>

              </div>

            </div>

          </div>

        </div>
      </section>
    </Reveal>
  );
}

export default Experience;