import React from "react";
import { motion } from "framer-motion";
import FeatureCard from "../FeatureCard/FeatureCard";
import { featuresData } from "../data/featuresData";

const WhatIDo = () => {
  return (
    <section
      id="features"
      className="bg-[##1F2125] px-4 sm:px-6 md:px-12 lg:px-20 py-16 sm:py-20 lg:py-24"
    >
      {/* Header */}
      <motion.div
        className="mb-10 sm:mb-14"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <p className="text-[#ff014f] uppercase tracking-widest text-xs sm:text-sm font-semibold mb-2">
          Features
        </p>

        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          What I Do
        </h2>
      </motion.div>

      {/* Cards */}
      <motion.div
        className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-6 sm:gap-8
        "
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
      >
        {featuresData.map((item) => (
          <motion.div
            key={item.id}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-full"
          >
            <FeatureCard
              icon={item.icon}
              title={item.title}
              description={item.description}
              active={item.active}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default WhatIDo;
