
import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container-width">
        <div className="mb-14 text-center">
          <p className="mb-3 uppercase tracking-[4px] text-sky-400">Career Journey</p>
          <h2 className="text-4xl font-bold sm:text-5xl">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl p-8 sm:p-10">

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <BriefcaseBusiness className="mb-3 text-sky-400" size={28} />
              <h3 className="text-2xl font-bold">Full Stack Developer</h3>
              <p className="mt-2 text-lg text-sky-400">Zyden IT Solution</p>
              <p className="mt-2 text-sm text-gray-400">Ahmedabad, Gujarat</p>
            </div>

            <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-sky-300">
              Oct 2025 – Present
            </span>
          </div>

          <p className="mt-7 leading-8 text-gray-400">
            Working on a School ERP Management System,
            developing backend functionality using Node.js,
            Express.js, MongoDB and REST APIs.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {["Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs"].map(skill => (
              <span key={skill} className="rounded-full bg-white/5 px-4 py-2 text-xs text-gray-300">
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
