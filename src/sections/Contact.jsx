import { Mail, MapPin, ArrowUpRight, Send } from "lucide-react";
import {
  FaGithub,
  FaLinkedin
} from "react-icons/fa";
import Reveal from "../components/Reveal";

function Contact() {
  const contactLinks = [
    {
      icon: FaGithub,
      title: "GitHub",
      value: "nsrajput01",
      link: "https://github.com/nsrajput01",
    },
    {
      icon: FaLinkedin,
      title: "LinkedIn",
      value: "Connect with me",
      link: "https://www.linkedin.com/in/nitesh-singh-a64291429/",
    },
    {
      icon: Mail,
      title: "Email",
      value: "Send me an email",
      link: "mailto:YOUR_EMAIL@gmail.com",
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-24 md:py-32"
    >
      <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">

        <Reveal>
          <div className="mb-14 text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
              Get In Touch
            </span>

            <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
              Let's Work <span className="text-violet-400">Together</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
              Have an idea, opportunity or project in mind?
              I'd love to connect, collaborate and build something meaningful.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-12">

            <div className="mb-10 text-center">
              <h3 className="text-2xl font-bold text-white">
                Let's start a conversation.
              </h3>

              <p className="mt-3 text-gray-400">
                Feel free to reach out through any of these platforms.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.title}
                    href={item.link}
                    target={item.title === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-white/10 bg-black/20 p-6 transition duration-300 hover:-translate-y-2 hover:border-violet-500/40"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400">
                        <Icon size={23} />
                      </div>

                      <ArrowUpRight
                        size={20}
                        className="text-gray-500 transition group-hover:text-violet-400"
                      />
                    </div>

                    <h4 className="font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm text-gray-400">
                      {item.value}
                    </p>
                  </a>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-400">
              <MapPin size={17} className="text-violet-400" />
              Nashik, Maharashtra, India
            </div>

            <div className="mt-10 text-center">
              <a
                href="mailto:YOUR_EMAIL@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-7 py-4 font-semibold text-white transition hover:bg-violet-500"
              >
                <Send size={18} />
                Say Hello
              </a>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;