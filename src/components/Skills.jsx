import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript ES6+",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Material UI",
      "Redux Toolkit",
    ],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "Mongoose"],
  },
  {
    title: "Development Tools",
    skills: ["Git", "GitHub", "Postman", "VS Code"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-white/[0.02]">
      <div className="container-width">
        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 uppercase tracking-[4px] text-sky-400">
            My Expertise
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            Technical <span className="gradient-text">Skills</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-gray-400">
            Technologies and tools I use to build modern web applications.
          </p>
        </div>

        {/* Skills Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400/40"
            >
              <h3 className="mb-6 text-xl font-bold text-sky-400">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-200 transition hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white"
                  >
                    {skill}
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
