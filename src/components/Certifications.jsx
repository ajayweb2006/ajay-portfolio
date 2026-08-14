import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";

const certifications = [
  {
    title: "Networking Fundamentals",
    description:
      "Core networking concepts including TCP/IP, LAN/WAN, routing, switching, protocols, and practical networking knowledge.",
  },
  {
    title: "Artificial Intelligence",
    description:
      "AI fundamentals covering search algorithms, machine learning, problem-solving, and intelligent systems.",
  },
  {
    title: "Operating Systems",
    description:
      "Core operating system concepts including process management, memory management, scheduling, concurrency, and file systems.",
  },
];

export default function Certifications() {
  return (
    <section className="bg-slate-900/40 px-6 py-24">

      <div className="mx-auto max-w-6xl">

        <p className="text-center text-sky-400">
          Certifications
        </p>

        <h2 className="mt-2 text-center text-4xl font-bold">
          Courses & Certifications
        </h2>

        <div className="mt-12 grid gap-7 md:grid-cols-3">

          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="rounded-2xl border border-slate-800 bg-slate-950 p-7"
            >

              <FiAward className="text-4xl text-sky-400" />

              <h3 className="mt-5 text-xl font-bold">
                {cert.title}
              </h3>

              <p className="mt-1 text-sm text-sky-400">
                Coursera
              </p>

              <p className="mt-4 text-sm leading-6 text-slate-400">
                {cert.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}