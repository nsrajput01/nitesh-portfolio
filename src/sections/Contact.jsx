import { Mail, MapPin, Send } from "lucide-react";
import {
  FaGithub,
  FaLinkedin
} from "react-icons/fa";
import Reveal from "../components/Reveal";

export default function Contact() {
  return (
    <Reveal delay={0.1}>
    <section id="contact" className="py-24 px-6 bg-[#080808]">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-blue-400 uppercase tracking-widest text-sm mb-3">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Let's <span className="text-blue-400">Connect</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Have a project idea, collaboration opportunity, or just want to
            connect? Feel free to reach out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          <div className="space-y-7">

            <div>
              <h3 className="text-2xl font-semibold mb-3">
                Let's work together
              </h3>

              <p className="text-gray-400 leading-7">
                I'm always interested in exploring new technologies,
                building meaningful projects, and collaborating with
                passionate people.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <Mail className="text-blue-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Email</p>
                <p className="text-white">niteshsingh3508@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <MapPin className="text-blue-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Location</p>
                <p className="text-white">Nashik, Maharashtra, India</p>
              </div>
            </div>

            <div className="flex gap-5 pt-3">
              <a href="https://github.com/nsrajput01" target="_blank" rel="noreferrer">
                <FaGithub className="hover:text-blue-400 transition" size={25} />
              </a>

              <a href="https://www.linkedin.com/in/nitesh-singh-a64291429" target="_blank" rel="noreferrer">
                <FaLinkedin className="hover:text-blue-400 transition" size={25} />
              </a>
            </div>

          </div>

          <div className="border border-white/10 rounded-2xl p-8 bg-white/[0.03]">

            <h3 className="text-xl font-semibold mb-6">
              Send me an email
            </h3>

            <a
              href="mailto:niteshsingh3508@gmail.com"
              className="w-full py-4 rounded-xl bg-blue-500 hover:bg-blue-600
              text-white font-semibold flex items-center justify-center gap-2 transition"
            >
              Contact Me
              <Send size={18} />
            </a>

          </div>

        </div>
      </div>
    </section>
    </Reveal>
  );
}