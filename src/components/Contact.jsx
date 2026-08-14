import { FiMail, FiGithub, FiLinkedin, FiPhone } from "react-icons/fi";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-900/40 px-6 py-24"
    >
      <div className="mx-auto max-w-4xl text-center">

        <p className="text-sky-400">
          Contact
        </p>

        <h2 className="mt-2 text-4xl font-bold">
          Let's Connect
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-slate-400">
          I'm interested in software development opportunities,
          internships, projects, and connecting with people in the
          technology field.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=shamajayma@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-sky-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            <FiMail />
            Email Me
          </a>
          <a
            href="tel:+918147784783"
            className="flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3 transition hover:border-sky-400 hover:text-sky-400"
          >
            <FiPhone />
            +91 81477 84783
          </a>
          <a
            href="https://github.com/ajayweb2006"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3 transition hover:border-sky-400 hover:text-sky-400"
          >
            <FiGithub />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/ajay-m-a-597203299?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3 transition hover:border-sky-400 hover:text-sky-400"
          >
            <FiLinkedin />
            LinkedIn
          </a>
        </div>

      </div>
    </section>
  );
}