import React from "react";
import { motion } from "framer-motion";

const FeatureCard = ({ icon: Icon, title, description, active }) => {
  return (
    <motion.div
      className={`group relative rounded-2xl
      p-6 sm:p-7 lg:p-8
      h-full
      bg-linear-to-b from-[#1b1e23] to-[#14161a]
      border border-white/5
      transition-all duration-300
      hover:-translate-y-2 hover:border-[#ff014f]/50
      hover:shadow-[0_20px_40px_-15px_rgba(255,1,79,0.25)]
      ${active ? "ring-1 ring-[#ff014f]/40" : ""}`}
      /* Scroll animation */
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true }}
      /* Hover micro-interaction */
      whileHover={{ scale: 1.02 }}
    >
      {/* Icon */}
      <motion.div
        className="mb-5 sm:mb-6 text-[#ff014f]"
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
      >
        <Icon size={28} className="sm:w-8 sm:h-8" />
      </motion.div>

      {/* Title */}
      <motion.h3
        className="text-white text-base sm:text-lg font-semibold mb-3 sm:mb-4 leading-snug"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        viewport={{ once: true }}
      >
        {title}
      </motion.h3>

      {/* Description */}
      <motion.p
        className="text-[#b3b3b3] text-sm leading-6"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        viewport={{ once: true }}
      >
        {description}
      </motion.p>

      {/* Arrow */}
      <span
        className="
        absolute bottom-3 sm:bottom-2
        left-6 sm:left-8
        text-[#ff014f]
        opacity-0 group-hover:opacity-100
        transition
        text-sm sm:text-base
        "
      >
        →
      </span>
    </motion.div>
  );
};

export default FeatureCard;
