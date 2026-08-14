import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="px-6 py-24">

      <div className="mx-auto max-w-5xl">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <p className="text-center text-sky-400">
            About Me
          </p>

          <h2 className="mt-2 text-center text-4xl font-bold">
            Who I Am
          </h2>

          <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60 p-8">

            <p className="text-lg leading-8 text-slate-300">
              I am a Computer Science & Engineering student with
              foundational technical skills and a passion for learning.
              I am interested in software development and building
              responsive, user-friendly web applications.
            </p>

            <p className="mt-5 text-lg leading-8 text-slate-400">
              My technical interests include Python, C, HTML, CSS,
              Django, MySQL, and web development. I enjoy solving
              problems, learning new technologies, and applying my
              knowledge to practical projects.
            </p>

            <p className="mt-5 text-lg leading-8 text-slate-400">
              I am eager to contribute to a dynamic technology team,
              strengthen my technical skills, and grow in the IT field.
            </p>

          </div>

        </motion.div>

      </div>
    </section>
  );
}