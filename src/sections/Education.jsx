import { GraduationCap, BookOpen, Award } from "lucide-react";
import Reveal from "../components/Reveal";
function Education() {

  const education = [
    {
      degree: "Bachelor of Technology",
      field: "Computer Science Engineering",
      specialization: "Artificial Intelligence & Machine Learning",
      institution: "Sandip University",
      score: "CGPA: 7.65",
      period: "2025 – Present",
      icon: <GraduationCap size={26} />,
      description:
        "Pursuing undergraduate studies with an interest in software development, artificial intelligence, machine learning and emerging technologies."
    }
  ];

  return (
    <Reveal delay={0.1}>
    <section id="education" className="py-28 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-purple-400 uppercase tracking-widest text-sm font-semibold">
            Academic background
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            My <span className="text-purple-500">Education</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            My academic journey and educational foundation.
          </p>

          <div className="w-20 h-1 bg-purple-600 mx-auto mt-6 rounded-full"></div>

        </div>

        <div className="max-w-4xl mx-auto space-y-7">

          {education.map((item, index) => (

            <div
              key={index}
              className="p-8 rounded-2xl bg-[#111111] border border-white/10 hover:border-purple-500/50 transition"
            >

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

                <div className="flex items-center gap-4">

                  <div className="p-4 rounded-xl bg-purple-500/10 text-purple-400">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold">
                      {item.degree}
                    </h3>

                    <p className="text-purple-400 mt-1">
                      {item.institution}
                    </p>
                  </div>

                </div>

                <span className="text-sm text-gray-400 bg-white/5 px-4 py-2 rounded-full w-fit">
                  {item.period}
                </span>

              </div>

              <div className="mt-8 pt-6 border-t border-white/10">

                <p className="text-gray-300 font-medium">
                  {item.field}
                </p>

                <p className="text-gray-400 mt-2">
                  Specialization: {item.specialization}
                </p>

                <p className="text-gray-400 mt-5 leading-7">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-4 mt-7">

                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-purple-500/10 text-purple-400">
                    <Award size={19} />
                    <span className="text-sm font-medium">
                      {item.score}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 text-gray-300">
                    <BookOpen size={19} />
                    <span className="text-sm">
                      Undergraduate
                    </span>
                  </div>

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

export default Education;