import React from "react";
import "./Hero.css";
import TypingText from "../Effects/TypingText";
import heroImg from "./devesh.png";
import { motion } from "framer-motion";

function Hero() {
  return (
    <div className="flex">
      {/* LEFT CONTENT */}
      <motion.div
        className="first pl-10 pt-24 flex-[0.7]"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <motion.p
          className="text-[#707070] text-[16px] uppercase my-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          Welcome to my world
        </motion.p>

        <motion.h1
          className="text-white text-6xl font-bold my-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          Hi, I'm <span className="text-[#FF014F]">Devesh Pathak</span>
        </motion.h1>

        <motion.h2
          className="text-white text-5xl font-bold my-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
        >
          a <TypingText texts={["Founder & CEO", "Designer", "Video Editor"]} />
        </motion.h2>

        <motion.p
          className="text-[#aaa9a9] text-[16px] font-semibold w-[85%] leading-7 my-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          I am a multidisciplinary Developer, Designer, and Video Editor
          creating modern, performance-driven digital experiences. I blend clean
          code, intuitive design, and compelling visuals to deliver work that is
          both effective and memorable.
        </motion.p>
      </motion.div>

      {/* RIGHT IMAGE */}
      <motion.div
        className="second pr-5 pt-24 flex-[0.3] justify-center"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <motion.div
          className="img-bg"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        >
          <img src={heroImg} alt="devesh" />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Hero;
