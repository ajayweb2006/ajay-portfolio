import { motion } from "framer-motion";
import { FiBookOpen } from "react-icons/fi";

const education = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Science & Engineering",
    institution: "PES College of Engineering, Mandya",
    period: "July 2023 – May 2027",
    result: "CGPA: 7.65",
  },
  {
    degree: "Pre-University Certificate (PUC)",
    field: "State Board",
    institution: "Govt PU College, Ilawala",
    period: "",
    result: "88.33%",
  },
  {
    degree: "Secondary School Certificate (SSLC)",
    field: "State Board",
    institution: "Sri Morarji Desai Residential School, Nanjanagudu",
    period: "",
    result: "89.44%",
  },
];

export default function Education() {
  return (
    <section id="education" className="px-6 py-24">

      <div className="mx-auto max-w-5xl">

        <p className="text-center text-sky-400">
          Education
        </p>

        <h2 className="mt-2 text-center text-4xl font-bold">
          Academic Journey
        </h2>

        <div className="mt-12 space-y-6">

          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-7"
            >

              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-400/10 text-sky-400 sm:flex">
                <FiBookOpen size={24} />
              </div>

              <div className="flex-1">

                <div className="flex flex-col justify-between gap-2 md:flex-row">

                  <div>
                    <h3 className="text-xl font-bold">
                      {item.degree}
                    </h3>

                    <p className="mt-1 text-sky-400">
                      {item.field}
                    </p>
                  </div>

                  {item.period && (
                    <span className="text-sm text-slate-500">
                      {item.period}
                    </span>
                  )}

                </div>

                <p className="mt-3 text-slate-400">
                  {item.institution}
                </p>

                <p className="mt-2 font-semibold text-slate-300">
                  {item.result}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}