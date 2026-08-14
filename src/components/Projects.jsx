import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const projects = [
      {
    title: "Digital Notice Board System",
    description:
      "A web-based notice board for real-time college announcements with role-based login for admins and students.",
    features: [
      "Admin and student role-based login",
      "Post, edit, and schedule notices",
      "Category-based notices",
      "Responsive desktop and mobile interface",
    ],
    technologies: [
      "Django",
      "Python",
      "HTML",
      "CSS",
    ],
    github: "https://github.com/ajayweb2006/Digital-notice-board.git",
  },
  {
    title: "Voting System",
    description:
      "A secure online voting platform using Django that allows registered voters to cast votes digitally while preventing duplicate voting.",
    features: [
      "Role-based authentication",
      "Admin dashboard",
      "Candidate management",
      "Real-time vote count",
      "One-vote-per-user validation",
      "Responsive voting interface",
    ],
    technologies: [
      "Django",
      "Python",
      "MySQL",
      "HTML",
      "CSS",
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-900/40 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">

        <p className="text-center text-sky-400">
          My Work
        </p>

        <h2 className="mt-2 text-center text-4xl font-bold">
          Featured Projects
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-2">

          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group rounded-2xl border border-slate-800 bg-slate-950 p-8"
            >

              <div className="flex items-start justify-between gap-4">

                <h3 className="text-2xl font-bold transition group-hover:text-sky-400">
                  {project.title}
                </h3>

                <div className="flex gap-3 text-xl text-slate-500">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sky-400"
                  >
                    <FiGithub />
                  </a>

                  <a
                    href="#"
                    className="hover:text-sky-400"
                  >
                    <FiExternalLink />
                  </a>
                </div>

              </div>

              <p className="mt-5 leading-7 text-slate-400">
                {project.description}
              </p>

              <h4 className="mt-7 font-semibold text-slate-200">
                Key Features
              </h4>

              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                {project.features.map((feature) => (
                  <li key={feature}>
                    • {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-slate-800 px-3 py-1 text-xs text-sky-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}