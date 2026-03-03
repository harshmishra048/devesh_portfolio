import React from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

import profile from "../Header/profile.jpeg";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const linkHover = {
  whileHover: { x: 6, transition: { duration: 0.2 } },
};

const footerLinks = {
  quick: ["About", "Portfolio", "Services", "Blog", "Contact"],
  resources: [
    "Authentication",
    "System Status",
    "Terms of Service",
    "Pricing",
    "Over Right",
  ],
  developers: [
    "Documentation",
    "Authentication",
    "API Reference",
    "Support",
    "Open Source",
  ],
};

export default function ProfessionalFooter() {
  return (
    <footer className="bg-[#1F2125] text-gray-300 relative overflow-hidden">
      {/* Gradient Glow */}
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent blur-3xl opacity-20" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="
          max-w-7xl mx-auto
          px-4 sm:px-6 lg:px-8
          py-12 sm:py-14 lg:py-16
          grid grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-10 sm:gap-12
          relative z-10
        "
      >
        {/* Profile Section */}
        <motion.div variants={itemVariants} className="space-y-5 sm:space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center text-white font-bold text-lg shadow-lg overflow-hidden">
              <img
                src={profile}
                alt=""
                className="rounded-full w-full h-full object-cover"
              />
            </div>

            <h3 className="text-base sm:text-lg font-semibold text-white tracking-wide">
              Devesh
            </h3>
          </div>

          <div className="flex gap-4 text-2xl sm:text-3xl">
            <a
              href="https://www.instagram.com/devesh.skillup/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors duration-300"
            >
              <FaInstagram />
            </a>
            <a
              href="https://x.com/DeveshPath2527"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors duration-300"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.linkedin.com/in/devesh-pathak-b77771316/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors duration-300"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={itemVariants}>
          <h4 className="text-pink-500 font-semibold mb-4 sm:mb-5 tracking-wide uppercase text-xs sm:text-sm">
            Quick Link
          </h4>

          <ul className="space-y-2.5 sm:space-y-3 text-sm">
            {footerLinks.quick.map((link, i) => (
              <motion.li key={i} {...linkHover}>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  {link}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Resources */}
        <motion.div variants={itemVariants}>
          <h4 className="text-pink-500 font-semibold mb-4 sm:mb-5 tracking-wide uppercase text-xs sm:text-sm">
            Resources
          </h4>

          <ul className="space-y-2.5 sm:space-y-3 text-sm">
            {footerLinks.resources.map((link, i) => (
              <motion.li key={i} {...linkHover}>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  {link}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Developers */}
        <motion.div variants={itemVariants}>
          <h4 className="text-pink-500 font-semibold mb-4 sm:mb-5 tracking-wide uppercase text-xs sm:text-sm">
            Developers
          </h4>

          <ul className="space-y-2.5 sm:space-y-3 text-sm">
            {footerLinks.developers.map((link, i) => (
              <motion.li key={i} {...linkHover}>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                >
                  {link}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="
          border-t border-white/10
          py-5 sm:py-6
          text-center
          text-xs sm:text-sm
          text-gray-400
          px-4
        "
      >
        © 2026. All rights reserved by Devesh Pathak
      </motion.div>
    </footer>
  );
}
