import { motion } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiDownload,
  FiArrowDown,
} from "react-icons/fi";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 text-lg font-medium text-sky-400">
            Hello, I'm
          </p>

          <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
            Ajay M A
            <span className="text-sky-400">.</span>
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-slate-300 md:text-3xl">
            Computer Science & Engineering Student
          </h2>

          <p className="mt-2 text-xl text-sky-400">
            Web Developer
          </p>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
            Computer Science & Engineering student with foundational
            technical skills and a passion for learning. Skilled in C,
            Python, HTML, CSS, Django, and web development.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="rounded-lg bg-sky-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3 font-semibold transition hover:border-sky-400 hover:text-sky-400"
            >
              <FiDownload />
              Download Resume
            </a>

          </div>

          <div className="mt-8 flex gap-5 text-2xl">

            <a
              href="https://github.com/ajayweb2006"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-sky-400"
            >
              <FiGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/ajay-m-a-597203299?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-sky-400"
            >
              <FiLinkedin />
            </a>

          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-sky-400/20 blur-3xl" />

            <img
              src="/profile.jpg"
              alt="Ajay M A"
              className="relative h-72 w-72 rounded-full border-4 border-sky-400/30 object-cover shadow-2xl md:h-96 md:w-96"
            />

          </div>
        </motion.div>

      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-slate-400"
      >
        <FiArrowDown size={24} />
      </a>
    </section>
  );
}