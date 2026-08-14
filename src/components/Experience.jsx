import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24">

      <div className="mx-auto max-w-5xl">

        <p className="text-center text-sky-400">
          Experience
        </p>

        <h2 className="mt-2 text-center text-4xl font-bold">
          Professional Experience
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/60 p-8"
        >

          <div className="flex flex-col gap-5 md:flex-row md:items-start">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-sky-400/10 text-sky-400">
              <FiBriefcase size={28} />
            </div>

            <div className="flex-1">

              <div className="flex flex-col justify-between gap-2 md:flex-row">

                <div>
                  <h3 className="text-2xl font-bold">
                    Employability Life – XPro Programme
                  </h3>

                  <p className="mt-1 text-sky-400">
                    Federation University, Australia
                  </p>
                </div>

                <span className="text-sm text-slate-500">
                  6 Weeks | 2025
                </span>

              </div>

              <ul className="mt-6 space-y-4 text-slate-400">

                <li>
                  • Gained hands-on experience in data preprocessing,
                  feature selection, and model evaluation using Python,
                  Pandas, Scikit-learn, and Matplotlib.
                </li>

                <li>
                  • Worked with real-world datasets to implement
                  end-to-end machine learning workflows.
                </li>

                <li>
                  • Improved understanding of data-driven decision-making
                  and model performance optimization.
                </li>

              </ul>

            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}