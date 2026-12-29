import { FaGithub } from "react-icons/fa";
import Reveal from "../components/Reveal";
export default function GitHubActivity() {
  return (
    <Reveal delay={0.1}>
    <section id="github" className="py-24 px-6 bg-[#0c0c0c]">

      <div className="max-w-6xl mx-auto">

        <div className="mb-12">
          <p className="text-blue-400 uppercase tracking-widest text-sm mb-3">
            Open Source & Development
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            GitHub <span className="text-blue-400">Activity</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Explore my coding journey, repositories, and contributions.
          </p>
        </div>

        <div className="border border-white/10 bg-white/[0.03] rounded-2xl p-6">

          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold">Nitesh Singh</h3>
              <p className="text-gray-400 text-sm">@nsrajput01</p>
            </div>

            <a
              href="https://github.com/nsrajput01"
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 hover:text-blue-300"
            >
              <FaGithub size={30} />
            </a>
          </div>

          <div className="overflow-x-auto">
            <img
              src="https://ghchart.rshah.org/nsrajput01"
              alt="GitHub contribution graph for Nitesh Singh"
              className="w-full min-w-[650px]"
              loading="lazy"
            />
          </div>

          <div className="text-center mt-8">
            <a
              href="https://github.com/nsrajput01"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition text-white"
            >
              <FaGithub />
              Visit My GitHub
            </a>
          </div>

        </div>
      </div>
    </section>
    </Reveal>
  );
}