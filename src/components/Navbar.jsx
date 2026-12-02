import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

const navAnimation = {
  whileHover: {
    scale: 1.12,
    y: -3,
    color: "#60A5FA",
  },
  transition: {
    type: "spring",
    stiffness: 400,
    damping: 12,
  },
};

const buttonAnimation = {
  whileHover: {
    scale: 1.08,
    y: -4,
    boxShadow: "0px 0px 22px rgba(59, 130, 246, 0.65)",
  },
  whileTap: {
    scale: 0.95,
  },
  transition: {
    type: "spring",
    stiffness: 400,
    damping: 12,
  },
};

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080b18]/90 backdrop-blur-xl">
      <div className="container-width flex h-20 items-center justify-between px-4">
        {/* Logo */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.08 }}
          transition={{ type: "spring", stiffness: 400 }}
          className="text-2xl font-black gradient-text"
        >
          AMOL.DEV
        </motion.a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          {links.map(([name, href]) => (
            <motion.a
              key={name}
              href={href}
              {...navAnimation}
              className="text-sm text-gray-300"
            >
              {name}
            </motion.a>
          ))}
        </div>

        {/* Let's Talk Button */}
        <motion.a
          href="#contact"
          {...buttonAnimation}
          className="hidden rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold lg:block"
        >
          Let's Talk
        </motion.a>

        {/* Mobile Menu Button */}
        <motion.button
          whileHover={{ scale: 1.15, rotate: 8 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400 }}
          onClick={() => setOpen(!open)}
          className="text-white lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </motion.button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-white/10 bg-[#080b18] lg:hidden"
          >
            <div className="flex flex-col gap-5 p-6">
              {links.map(([name, href], index) => (
                <motion.a
                  key={name}
                  href={href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{
                    x: 10,
                    color: "#60A5FA",
                  }}
                  className="text-gray-300"
                >
                  {name}
                </motion.a>
              ))}

              <motion.a
                href="#contact"
                onClick={() => setOpen(false)}
                {...buttonAnimation}
                className="mt-2 w-fit rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold"
              >
                Let's Talk
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
