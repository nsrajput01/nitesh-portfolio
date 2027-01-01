import { FaGithub } from "react-icons/fa";
import {
  ExternalLink,
  GitBranch,
  Code2,
  Activity,
  ArrowUpRight,
} from "lucide-react";

import Reveal from "../components/Reveal";

const GITHUB_USERNAME = "nsrajput01";

export default function GitHubActivity() {
  return (
    <Reveal delay={0.1}>
      <section
        id="github"
        className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-12 lg:py-32"
      >
        {/* Background glow */}
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-14">
            <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              <span className="h-px w-10 bg-violet-500" />
              Open Source & Development
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              My GitHub
              <span className="block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Activity.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
              Every repository represents an experiment, a learning
              experience or a problem I wanted to solve.
            </p>
          </div>

          {/* Main card */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#101014]">

            {/* Profile header */}
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 p-7 sm:flex-row sm:items-center sm:p-9">

              <div className="flex items-center gap-5">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-400">
                  <FaGithub size={34} />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    Nitesh Singh
                  </h3>

                  <a
                    href={`https://github.com/${GITHUB_USERNAME}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-violet-400"
                  >
                    @{GITHUB_USERNAME}
                    <ExternalLink size={13} />
                  </a>
                </div>

              </div>

              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-black transition hover:-translate-y-1 hover:bg-violet-200"
              >
                <FaGithub size={18} />
                Visit GitHub
                <ArrowUpRight size={16} />
              </a>

            </div>

            {/* Activity information */}
            <div className="grid gap-4 p-6 sm:grid-cols-3 sm:p-9">

              {[
                {
                  icon: GitBranch,
                  title: "Repositories",
                  description: "Explore my development work.",
                },
                {
                  icon: Code2,
                  title: "Open Source",
                  description: "Code, experiments and projects.",
                },
                {
                  icon: Activity,
                  title: "Contributions",
                  description: "My ongoing coding journey.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-violet-500/40"
                  >
                    <Icon
                      size={23}
                      className="mb-4 text-violet-400"
                    />

                    <h4 className="font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm text-zinc-500">
                      {item.description}
                    </p>
                  </div>
                );
              })}

            </div>

            {/* Contribution graph */}
            <div className="mx-6 mb-7 rounded-2xl border border-white/10 bg-black/20 p-5 sm:mx-9 sm:p-7">

              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                <div>
                  <h4 className="font-semibold text-white">
                    Contribution Activity
                  </h4>

                  <p className="mt-1 text-xs text-zinc-500">
                    GitHub contribution history
                  </p>
                </div>

                <span className="rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1.5 text-xs text-green-400">
                  Live GitHub Data
                </span>

              </div>

              <div className="overflow-x-auto">
                <img
                  src={`https://ghchart.rshah.org/8b5cf6/${GITHUB_USERNAME}`}
                  alt={`GitHub contribution graph for ${GITHUB_USERNAME}`}
                  loading="lazy"
                  className="min-w-[650px] w-full rounded-lg"
                />
              </div>

              <p className="mt-4 text-xs text-zinc-500">
                Contribution graph provided by GitHub Chart.
                Data availability depends on the external service.
              </p>

            </div>

            {/* Bottom */}
            <div className="flex flex-col gap-4 border-t border-white/10 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">

              <p className="text-sm text-zinc-400">
                Building, learning and contributing one commit at a time.
              </p>

              <a
                href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 transition hover:text-violet-300"
              >
                Explore repositories
                <ArrowUpRight size={17} />
              </a>

            </div>

          </div>
        </div>
      </section>
    </Reveal>
  );
}