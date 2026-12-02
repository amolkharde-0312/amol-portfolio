
import { motion } from "framer-motion";
import { Code2, Database, Laptop, Rocket } from "lucide-react";

const cards = [
  { icon: Code2, title: "Frontend Development", desc: "Responsive and modern user interfaces." },
  { icon: Database, title: "Backend Development", desc: "REST APIs and database integration." },
  { icon: Laptop, title: "Web Applications", desc: "Practical business web applications." },
  { icon: Rocket, title: "Continuous Learning", desc: "Improving skills with modern technologies." },
];

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-width">
        <div className="mb-14 text-center">
          <p className="mb-3 uppercase tracking-[4px] text-sky-400">Discover</p>
          <h2 className="text-4xl font-bold sm:text-5xl">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}>
            <h3 className="mb-5 text-2xl font-bold">
              Passionate Full Stack Developer
            </h3>

            <p className="leading-8 text-gray-400">
              I'm Amol Kharde, a developer based in Ahmedabad,
              Gujarat. I enjoy developing web applications
              using modern JavaScript technologies.
            </p>

            <p className="mt-4 leading-8 text-gray-400">
              My interests include React.js, Next.js, Node.js,
              Express.js and MongoDB. I enjoy problem-solving
              and building useful digital products.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {cards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card rounded-2xl p-5 transition hover:-translate-y-2">
                  <Icon className="mb-4 text-sky-400" size={28} />
                  <h4 className="mb-2 font-bold">{card.title}</h4>
                  <p className="text-sm leading-6 text-gray-400">{card.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
