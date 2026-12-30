import {
  Users,
  CalendarDays,
  Presentation,
  Code2,
  ArrowUpRight
} from "lucide-react";
import Reveal from "../components/Reveal";
function Experience() {

  const experiences = [
    {
      role: "Community Co-lead",
      organization: "Hustler Hive",
      period: "2026 – Present",
      description:
        "Contributing to developer community activities, event co-lead, creative initiatives and technical collaboration.",
      responsibilities: [
        "Supporting community events and meetups",
        "Event planning and coordination",
        "Creating presentations and promotional materials",
        "Contributing to technical and creative activities",
        "Collaborating with community members"
      ],
      icon: <Users size={24} />
    },
    {
      role: "Event & Technical Contributor",
      organization: "Community Initiatives",
      period: "2026 – Present",
      description:
        "Participating in technology-focused initiatives and helping organize activities for student developers.",
      responsibilities: [
        "Event planning and coordination",
        "Technical presentations",
        "Creative content development",
        "Team collaboration"
      ],
      icon: <CalendarDays size={24} />
    }
  ];

  return (
    <Reveal delay={0.1}>
    <section id="experience" className="py-28 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-purple-400 uppercase tracking-widest text-sm font-semibold">
            My journey
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Experience & <span className="text-purple-500">Community</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Learning, collaborating and contributing through
            technology communities and practical experiences.
          </p>

          <div className="w-20 h-1 bg-purple-600 mx-auto mt-6 rounded-full"></div>

        </div>

        <div className="max-w-4xl mx-auto relative">

          <div className="absolute left-7 top-0 bottom-0 w-px bg-purple-500/30"></div>

          <div className="space-y-12">

            {experiences.map((item, index) => (

              <div key={index} className="relative pl-20">

                <div className="absolute left-0 top-0 w-14 h-14 rounded-full bg-purple-600/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
                  {item.icon}
                </div>

                <div className="p-7 rounded-2xl bg-[#111111] border border-white/10 hover:border-purple-500/50 transition">

                  <div className="flex flex-wrap justify-between gap-3">

                    <div>
                      <h3 className="text-xl font-bold">
                        {item.role}
                      </h3>

                      <p className="text-purple-400 mt-2">
                        {item.organization}
                      </p>
                    </div>

                    <span className="text-sm text-gray-500">
                      {item.period}
                    </span>

                  </div>

                  <p className="text-gray-400 mt-5 leading-7">
                    {item.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 mt-6">

                    {item.responsibilities.map((task, i) => (

                      <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
                        <ArrowUpRight size={15} className="text-purple-400" />
                        {task}
                      </div>

                    ))}

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
    </Reveal>
  );
}

export default Experience;