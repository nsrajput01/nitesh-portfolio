import { Award, ExternalLink } from "lucide-react";
import { certificates } from "../data/certificates";
import Reveal from "../components/Reveal";

export default function Achievements() {
  return (
    <Reveal delay={0.1}>
    <section id="achievements" className="py-24 px-6 bg-[#0c0c0c]">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12">
          <p className="text-blue-400 uppercase tracking-widest text-sm mb-3">
            My Accomplishments
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Certificates & <span className="text-blue-400">Achievements</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Certifications and milestones from my learning journey.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {certificates.map((certificate) => (
            <div
              key={certificate.id}
              className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden hover:border-blue-400/50 transition"
            >

              <img
                src={certificate.image}
                alt={certificate.title}
                className="w-full h-52 object-contain bg-white p-3"
              />

              <div className="p-6">

                <div className="flex items-center gap-2 mb-3">
                  <Award className="text-blue-400" size={20} />
                  <span className="text-gray-400 text-sm">
                    {certificate.date}
                  </span>
                </div>

                <h3 className="text-xl font-semibold mb-2">
                  {certificate.title}
                </h3>

                <p className="text-gray-400 text-sm mb-5">
                  {certificate.organization}
                </p>

                <a
                  href={certificate.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300"
                >
                  View Certificate
                  <ExternalLink size={16} />
                </a>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
    </Reveal>
  );
}