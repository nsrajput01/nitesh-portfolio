import { Code2, Brain, Lightbulb, GraduationCap } from "lucide-react";
import Reveal from "../components/Reveal";
function About() {

  const highlights = [
    {
      icon: <Code2 size={25} />,
      title: "Software Development",
      description: "Building practical applications and solving real-world problems."
    },
    {
      icon: <Brain size={25} />,
      title: "AI & Machine Learning",
      description: "Exploring intelligent systems, computer vision and automation."
    },
    {
      icon: <Lightbulb size={25} />,
      title: "Problem Solving",
      description: "Turning ideas into useful and meaningful digital solutions."
    },
    {
      icon: <GraduationCap size={25} />,
      title: "Continuous Learning",
      description: "Improving my technical knowledge through projects and experimentation."
    }
  ];

  return (
    <Reveal>
    <section id="about" className="py-28 px-6 relative">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">

          <p className="text-purple-400 uppercase tracking-widest text-sm font-semibold">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            About <span className="text-purple-500">Me</span>
          </h2>

          <div className="w-20 h-1 bg-purple-600 mx-auto mt-5 rounded-full"></div>

        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>

            <h3 className="text-3xl font-bold mb-6">
              Passionate about technology,
              <span className="text-purple-400"> innovation & development.</span>
            </h3>

            <p className="text-gray-400 leading-8 mb-5">
              I'm Nitesh Singh, a Computer Science Engineering student
              specializing in Artificial Intelligence and Machine Learning
              at Sandip University.
            </p>

            <p className="text-gray-400 leading-8 mb-5">
              My interest lies in developing software applications,
              exploring artificial intelligence and building solutions
              that solve practical problems.
            </p>

            <p className="text-gray-400 leading-8 mb-8">
              Through my projects, I have explored Python development,
              computer vision, web technologies, database management
              and embedded systems. I believe in learning by building
              and continuously improving my technical skills.
            </p>

            {/* Education Details */}
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.03]">

              <div className="flex items-center gap-4">

                <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                  <GraduationCap size={28} />
                </div>

                <div>
                  <h4 className="font-semibold text-white">
                    B.Tech – Computer Science Engineering
                  </h4>

                  <p className="text-gray-400 text-sm mt-1">
                    Sandip University | AI & ML
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="grid sm:grid-cols-2 gap-5">

            {highlights.map((item, index) => (

              <div
                key={index}
                className="p-7 rounded-2xl bg-[#111111] border border-white/10 hover:border-purple-500/50 hover:-translate-y-2 transition duration-300"
              >

                <div className="text-purple-400 mb-5">
                  {item.icon}
                </div>

                <h4 className="text-lg font-semibold mb-3">
                  {item.title}
                </h4>

                <p className="text-gray-400 text-sm leading-7">
                  {item.description}
                </p>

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