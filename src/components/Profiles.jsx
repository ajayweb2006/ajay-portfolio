import { motion } from "framer-motion";
import {
  FiGithub,
  FiCode,
  FiExternalLink,
} from "react-icons/fi";

const profiles = [
  {
    name: "GitHub",
    username: "ajayweb2006",
    url: "https://github.com/ajayweb2006",
    icon: <FiGithub />,
  },
  {
    name: "LeetCode",
    username: "Ajay-M-A",
    url: "https://leetcode.com/u/Ajay-M-A/",
    icon: <FiCode />,
  },
  {
    name: "CodeChef",
    username: "ajay8147",
    url: "https://codechef.com/users/ajay8147",
    icon: <FiCode />,
  },
  {
    name: "HackerRank",
    username: "4PS23CB003",
    url: "https://hackerrank.com/profile/4PS23CB003",
    icon: <FiCode />,
  },
  {
    name: "Skillbout",
    username: "Profile",
    url: "https://skillboutvisualize.web.app/profile",
    icon: <FiExternalLink />,
  },
];

export default function Profiles() {
  return (
    <section className="px-6 py-24">

      <div className="mx-auto max-w-6xl">

        <p className="text-center text-sky-400">
          Coding Profiles
        </p>

        <h2 className="mt-2 text-center text-4xl font-bold">
          Find Me Online
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">

          {profiles.map((profile, index) => (
            <motion.a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -7 }}
              className="rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:border-sky-400"
            >

              <div className="text-3xl text-sky-400">
                {profile.icon}
              </div>

              <h3 className="mt-4 font-bold">
                {profile.name}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {profile.username}
              </p>

            </motion.a>
          ))}

        </div>

      </div>
    </section>
  );
}