import { Award, ExternalLink, FileText } from "lucide-react";
import Reveal from "../components/Reveal";
import certificates from "../data/certificates";

function Achievement() {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden px-6 py-24 md:py-32"
    >
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">

        <Reveal>
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              Milestones & Recognition
            </span>

            <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
              My <span className="text-violet-400">Achievements</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-gray-400">
              Certifications and milestones from my learning journey.
            </p>
          </div>
        </Reveal>

        {certificates.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {certificates.map((certificate, index) => (
              <Reveal key={certificate.title} delay={index * 0.1}>
                <div className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/40">

                  <div className="flex h-52 items-center justify-center overflow-hidden bg-white/[0.04]">

                    {certificate.file.match(/\.(png|jpg|jpeg|webp)$/i) ? (
                      <img
                        src={certificate.file}
                        alt={certificate.title}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="text-center">
                        <FileText
                          size={55}
                          className="mx-auto text-violet-400"
                        />
                        <p className="mt-3 text-sm text-gray-400">
                          Certificate Document
                        </p>
                      </div>
                    )}

                  </div>

                  <div className="p-6">

                    <div className="mb-3 flex items-center gap-2 text-violet-400">
                      <Award size={18} />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        Certificate
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      {certificate.title}
                    </h3>

                    <p className="mt-2 text-sm text-gray-400">
                      {certificate.issuer}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {certificate.date}
                    </p>

                    <a
                      href={certificate.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
                    >
                      View Certificate
                      <ExternalLink size={16} />
                    </a>

                  </div>
                </div>
              </Reveal>
            ))}

          </div>
        ) : (
          <p className="text-center text-gray-400">
            Certificates will be added soon.
          </p>
        )}

      </div>
    </section>
  );
}

export default Achievement;