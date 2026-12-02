import { motion } from "framer-motion";

const quickLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080b18] px-4 py-10 sm:px-6">
      <div className="container-width mx-auto">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Logo & Description */}
          <div className="text-center md:text-left">
            <a href="#home" className="text-3xl font-black gradient-text">
              AMOL.DEV
            </a>

            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-400">
              Building modern, responsive and user-friendly web experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex max-w-md flex-wrap justify-center gap-x-5 gap-y-3">
            {quickLinks.map(([name, href]) => (
              <a
                key={name}
                href={href}
                className="text-sm text-gray-400 transition-colors duration-300 hover:text-sky-400"
              >
                {name}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            <motion.a
              href="https://github.com/amolkharde-0312"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.1 }}
              className="text-sm font-medium text-gray-400 transition hover:text-white"
            >
              GitHub ↗
            </motion.a>

            <motion.a
              href="https://linkedin.com/in/amol-kharde-407546317/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.1 }}
              className="text-sm font-medium text-gray-400 transition hover:text-blue-400"
            >
              LinkedIn ↗
            </motion.a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="text-xs text-gray-500 sm:text-sm">
            © {new Date().getFullYear()} Amol Kharde. All Rights Reserved.
          </p>

          <a
            href="#home"
            className="mt-3 inline-block text-xs text-sky-400 transition hover:text-white"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
