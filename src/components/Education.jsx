
import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="container-width">
        <div className="mb-14 text-center">
          <p className="mb-3 uppercase tracking-[4px] text-sky-400">Academic Background</p>
          <h2 className="text-4xl font-bold sm:text-5xl">
            My <span className="gradient-text">Education</span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card mx-auto max-w-3xl rounded-2xl p-8">

          <div className="flex gap-5">
            <GraduationCap className="shrink-0 text-sky-400" size={36} />
            <div>
              <h3 className="text-xl font-bold">
                Bachelor of Computer Applications (BCA)
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                Sangamner Nagarpalika Arts, D. J. Malpani Commerce
                & B. N. Sarda Science College
              </p>

              <p className="mt-2 text-sm text-gray-400">
                Savitribai Phule Pune University
              </p>

              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sky-300">
                  2021 – 2024
                </span>
                <span className="rounded-full bg-violet-500/10 px-4 py-2 text-violet-300">
                  CGPA: 6.66 / 10
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
