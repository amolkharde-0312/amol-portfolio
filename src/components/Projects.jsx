import { motion } from "framer-motion";

const projects = [
  {
    number: "01",
    title: "School ERP Management System",
    image: "/projects/School%20ERP%20Admin%20Dashboard.png",
    description:
      "A school management backend with student, parent, staff, admission and transport modules.",
    tech: ["Node.js", "Express.js", "MongoDB", "Mongoose"],
    status: "Backend APIs Completed",
    github: "",
    demo: "",
  },
  {
    number: "02",
    title: "Dev Tinder",
    image: "",
    description:
      "A networking platform featuring user authentication, developer profiles and connection requests.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux Toolkit"],
    status: "Personal Project",
    github: "",
    demo: "",
  },
  {
    number: "03",
    title: "Netflix GPT Clone",
    image: "/projects/Top-New-Films-on-Netflix.png",
    description:
      "A Netflix-inspired movie browsing application with TMDB API integration.",
    tech: ["React.js", "JavaScript", "Tailwind CSS", "TMDB API"],
    status: "Personal Project",
    github: "",
    demo: "",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-padding overflow-hidden bg-white/[0.02]"
    >
      <div className="container-width mx-auto w-full px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-xs uppercase tracking-[4px] text-sky-400 sm:text-sm">
            My Work
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-7">
          {projects.map((project, index) => (
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                y: -8,
                scale: 1.02,
                boxShadow: "0px 0px 25px rgba(59, 130, 246, 0.2)",
              }}
              className="glass-card min-w-0 rounded-xl border border-white/10 p-4 sm:p-5"
            >
              {/* Image Area - Fixed Height for All Projects */}
              <div className="mb-4 aspect-video w-full">
                {project.image && (
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    className="h-full w-full rounded-lg border border-white/10 object-cover"
                  />
                )}
              </div>

              {/* Project Number & Status */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold tracking-[3px] text-sky-400">
                  PROJECT {project.number}
                </span>

                <span className="rounded-full bg-blue-500/10 px-2.5 py-1.5 text-[10px] text-sky-300 sm:text-xs">
                  {project.status}
                </span>
              </div>

              {/* Title */}
              <h3 className="mb-3 break-words text-lg font-bold sm:text-xl">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-6 text-gray-400">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="my-5 flex flex-wrap gap-2">
                {project.tech.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-white/5 px-2.5 py-1.5 text-[11px] text-gray-300 transition-colors hover:bg-blue-500/20 hover:text-sky-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-4 border-t border-white/10 pt-4">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-sky-400 transition-colors hover:text-white"
                  >
                    GitHub ↗
                  </a>
                ) : (
                  <span className="text-xs text-gray-500">
                    GitHub link pending
                  </span>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-sky-400 transition-colors hover:text-white"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
