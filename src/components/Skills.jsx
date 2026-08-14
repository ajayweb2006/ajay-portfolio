import { motion } from "framer-motion";
import {
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiDjango,
  SiMysql,
} from "react-icons/si";

const technicalSkills = [
  { name: "C", icon: "C" },
  { name: "Python", icon: <FaPython /> },
  { name: "HTML", icon: <FaHtml5 /> },
  { name: "CSS", icon: <FaCss3Alt /> },
  { name: "Django", icon: <SiDjango /> },
  { name: "MySQL", icon: <SiMysql /> },
];

const tools = [
  "Git & GitHub",
  "VS Code",
  "MS Excel",
  "PowerPoint",
  "Canva",
];

const professionalSkills = [
  "Communication",
  "Problem Solving",
  "Decision Making",
  "Teamwork & Collaboration",
  "Time Management",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-900/40 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">

        <p className="text-center text-sky-400">
          My Skills
        </p>

        <h2 className="mt-2 text-center text-4xl font-bold">
          Skills & Technologies
        </h2>

        <h3 className="mt-12 text-xl font-semibold">
          Technical Skills
        </h3>

        <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-6">

          {technicalSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-950 p-6 transition hover:border-sky-400"
            >
              <div className="text-4xl text-sky-400">
                {skill.icon}
              </div>

              <p className="mt-4 text-sm font-medium text-slate-300">
                {skill.name}
              </p>
            </motion.div>
          ))}

        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">

          <div>
            <h3 className="text-xl font-semibold">
              Tools
            </h3>

            <div className="mt-5 flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold">
              Professional Skills
            </h3>

            <div className="mt-5 flex flex-wrap gap-3">
              {professionalSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-sky-400/20 bg-sky-400/5 px-4 py-2 text-sm text-sky-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}