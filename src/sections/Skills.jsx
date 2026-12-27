import {
  Code2,
  Monitor,
  BrainCircuit,
  Database,
  Wrench,
  Cpu
} from "lucide-react";
import Reveal from "../components/Reveal";

function Skills() {

  const skillCategories = [
    {
      icon: <Code2 size={26} />,
      title: "Programming Languages",
      description: "Languages I use for programming and problem solving.",
      skills: ["Python", "Java", "C", "C++"]
    },
    {
      icon: <Monitor size={26} />,
      title: "Frontend Development",
      description: "Building responsive and interactive user interfaces.",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"]
    },
    {
      icon: <BrainCircuit size={26} />,
      title: "AI & Machine Learning",
      description: "Exploring intelligent systems and computer vision.",
      skills: ["Machine Learning", "OpenCV", "YOLO", "Computer Vision"]
    },
    {
      icon: <Database size={26} />,
      title: "Backend & Database",
      description: "Developing application logic and managing data.",
      skills: ["Python Flask", "Django", "SQLite", "MySQL"]
    },
    {
      icon: <Cpu size={26} />,
      title: "Embedded Systems",
      description: "Working with microcontrollers and hardware projects.",
      skills: ["Arduino", "ESP8266", "ESP32", "Sensors"]
    },
    {
      icon: <Wrench size={26} />,
      title: "Tools & Platforms",
      description: "Tools used throughout my development workflow.",
      skills: ["Git", "GitHub", "VS Code", "Vercel", "Arduino IDE"]
    }
  ];

  return (
    <Reveal delay={0.1}>
    <section id="skills" className="py-28 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="text-purple-400 uppercase tracking-widest text-sm font-semibold">
            What I work with
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Technical <span className="text-purple-500">Skills</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Technologies, programming languages and tools I explore
            and use to build software applications and practical projects.
          </p>

          <div className="w-20 h-1 bg-purple-600 mx-auto mt-6 rounded-full"></div>

        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {skillCategories.map((category, index) => (

            <div
              key={index}
              className="group p-7 rounded-2xl bg-[#111111] border border-white/10 hover:border-purple-500/50 hover:-translate-y-2 transition duration-300"
            >

              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition">
                {category.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mt-6 mb-3">
                {category.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7 mb-6">
                {category.description}
              </p>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-2">

                {category.skills.map((skill, skillIndex) => (

                  <span
                    key={skillIndex}
                    className="px-3 py-2 text-xs rounded-lg bg-white/[0.05] border border-white/10 text-gray-300 hover:text-purple-400 hover:border-purple-500/40 transition"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
    </Reveal>
  );
}

export default Skills;