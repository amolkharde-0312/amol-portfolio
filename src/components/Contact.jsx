import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";

export default function Contact() {
  const email = "amolkharde0312@gmail.com";

  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

  return (
    <section
      id="contact"
      className="section-padding overflow-hidden bg-white/[0.02]"
    >
      <div className="container-width mx-auto px-4 text-center sm:px-6 lg:px-8">
        {/* Heading */}
        <p className="mb-3 text-sm uppercase tracking-[4px] text-sky-400">
          Get In Touch
        </p>

        <h2 className="text-3xl font-bold sm:text-5xl">
          Let's Work <span className="gradient-text">Together</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-400">
          I am interested in opportunities where I can contribute to building
          useful web applications and continue growing as a developer. Feel free
          to contact me.
        </p>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card mx-auto mt-10 max-w-xl rounded-2xl border border-white/10 p-5 sm:p-8"
        >
          {/* Email Address */}
          <a
            href={gmailLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-wrap items-center justify-center gap-2 break-all text-base font-semibold text-sky-400 transition hover:text-white sm:text-lg"
          >
            <Mail size={20} />
            {email}
          </a>

          {/* Phone Number */}
          <a
            href="tel:+917083890906"
            className="mt-6 flex items-center justify-center gap-3 text-lg font-semibold text-gray-300 transition hover:text-sky-400"
          >
            <Phone size={20} />
            +91 70838 90906
          </a>

          {/* WhatsApp Button */}
          <motion.a
            href="https://wa.me/917083890906"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.06, y: -3 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-7 py-3 font-semibold text-white shadow-lg shadow-green-600/20 transition-colors hover:bg-green-500"
          >
            <MessageCircle size={20} />
            Chat on WhatsApp
          </motion.a>

          {/* Social Links */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-white/10 pt-7">
            <a
              href="https://github.com/amolkharde-0312"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition hover:text-white"
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com/in/amol-kharde-407546317/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition hover:text-blue-400"
            >
              LinkedIn ↗
            </a>
          </div>

          {/* Location */}
          <p className="mt-7 flex items-center justify-center gap-2 text-sm text-gray-400">
            <MapPin size={17} />
            Ahmedabad, India
          </p>

          {/* Gmail Button */}
          <motion.a
            href={gmailLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -3 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3 font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30"
          >
            <Mail size={18} />
            Send an Email →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
