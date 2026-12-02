  import { motion } from "framer-motion";

  const buttonAnimation = {
    whileHover: {
      scale: 1.12,
      y: -8,
      rotate: 2,
      boxShadow: "0px 0px 25px rgba(139, 92, 246, 0.8)",
    },
    transition: {
      type: "spring",
      stiffness: 500,
      damping: 12,
    },
  };

  export default function Hero() {
    return (
      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden px-4 pt-24 sm:px-6"
      >
        {/* Background Effects */}
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />

        {/* Hero Content */}
        <div className="container-width relative z-10 mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Developer Badge */}
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm text-sky-300">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Full Stack Developer
            </div>

            <p className="mb-4 text-lg text-gray-400">Hello, I'm</p>

            <h1 className="text-5xl font-black leading-tight sm:text-7xl lg:text-8xl">
              Amol <span className="gradient-text">Kharde.</span>
            </h1>

            <h2 className="mt-5 text-xl font-semibold text-gray-200 sm:text-4xl">
              Building Modern Web Experiences
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-lg sm:leading-8">
              I am a Full Stack Developer passionate about creating responsive web
              applications, intuitive user interfaces and scalable backend
              solutions.
            </p>

            {/* Animated Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">
              <motion.a
                href="#projects"
                {...buttonAnimation}
                className="inline-block cursor-pointer rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold shadow-lg shadow-blue-600/20 sm:px-7 sm:py-4 sm:text-base"
              >
                Explore Projects →
              </motion.a>
            </div>

            {/* Social Links */}
            <div className="mt-10 flex flex-wrap gap-6">
              <motion.a
                href="https://github.com/amolkharde-0312"
                target="_blank"
                rel="noreferrer"
                {...buttonAnimation}
                className="inline-block cursor-pointer text-sm text-gray-400 transition hover:text-white"
              >
                GitHub ↗
              </motion.a>

              <motion.a
                href="https://linkedin.com/in/amol-kharde-407546317/"
                target="_blank"
                rel="noreferrer"
                {...buttonAnimation}
                className="inline-block cursor-pointer text-sm text-gray-400 transition hover:text-blue-400"
              >
                LinkedIn ↗
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }
