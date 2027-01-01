import { GraduationCap, BookOpen, Award, Sparkles } from "lucide-react";
import Reveal from "../components/Reveal";

function Education() {
  return (
    <section id="education" className="relative overflow-hidden px-6 py-24 md:py-32">
      <div className="absolute top-20 left-0 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}
        <Reveal>
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              Academic Background
            </span>

            <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
              My <span className="text-violet-400">Education</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-gray-400">
              Building a strong foundation in computer science and exploring
              the possibilities of artificial intelligence.
            </p>
          </div>
        </Reveal>

        {/* Education Card */}
        <Reveal delay={0.15}>
          <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-500 hover:border-violet-500/40 md:p-10">

            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-violet-500/10 blur-[80px] transition-all duration-500 group-hover:bg-violet-500/20" />

            <div className="relative">

              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

                <div className="flex items-center gap-5">
                  <div className="rounded-2xl border border-violet-500/20 bg-violet-500/10 p-4 text-violet-400">
                    <GraduationCap size={32} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white md:text-2xl">
                      Bachelor of Technology
                    </h3>

                    <p className="mt-2 font-medium text-violet-400">
                      Sandip University
                    </p>
                  </div>
                </div>

                <span className="w-fit rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
                  2025 – Present
                </span>

              </div>

              <div className="my-8 h-px bg-white/10" />

              <div className="grid gap-6 md:grid-cols-2">

                <div className="rounded-2xl border border-white/5 bg-black/20 p-5">
                  <div className="mb-3 flex items-center gap-3 text-violet-400">
                    <BookOpen size={20} />
                    <span className="text-sm font-semibold uppercase tracking-wider">
                      Specialization
                    </span>
                  </div>

                  <p className="text-lg font-semibold text-white">
                    Computer Science Engineering
                  </p>

                  <p className="mt-2 text-gray-400">
                    Artificial Intelligence & Machine Learning
                  </p>
                </div>

                <div className="rounded-2xl border border-white/5 bg-black/20 p-5">
                  <div className="mb-3 flex items-center gap-3 text-violet-400">
                    <Award size={20} />
                    <span className="text-sm font-semibold uppercase tracking-wider">
                      Academic Performance
                    </span>
                  </div>

                  <p className="text-3xl font-bold text-white">
                    7.65
                  </p>

                  <p className="mt-2 text-gray-400">
                    Current CGPA
                  </p>
                </div>

              </div>

              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-violet-500/10 bg-violet-500/5 p-5">
                <Sparkles className="mt-1 shrink-0 text-violet-400" size={20} />

                <p className="leading-7 text-gray-300">
                  Exploring software development, artificial intelligence,
                  machine learning and emerging technologies while developing
                  practical technical skills.
                </p>
              </div>

            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}

export default Education;