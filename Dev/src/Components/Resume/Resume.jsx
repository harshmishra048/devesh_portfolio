import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ================= MAIN RESUME ================= */

const Resume = () => {
  const [activeTab, setActiveTab] = useState("education");

  const tabs = [
    { id: "education", label: "Education" },
    { id: "skills", label: "Professional Skills" },
    { id: "experience", label: "Experience" },
  ];

  return (
    <section
      id="resume"
      className="bg-[#1F2125] px-4 sm:px-6 md:px-12 lg:px-20 py-16 sm:py-20 lg:py-24"
    >
      {/* Heading */}
      <motion.div
        className="text-center mb-10 sm:mb-14"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p className="text-[#ff014f] uppercase tracking-widest text-xs sm:text-sm mb-3">
          4+ Years of Experience
        </p>
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          My Resume
        </h2>
      </motion.div>

      {/* Tabs */}
      <motion.div
        className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10 sm:mb-14"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all
              ${
                activeTab === tab.id
                  ? "bg-[#1b1e23] text-[#ff014f] shadow-lg"
                  : "bg-[#14161a] text-gray-400 hover:text-white"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </motion.div>

      {/* Animated Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          {activeTab === "education" && <Education />}
          {activeTab === "skills" && <Skills />}
          {activeTab === "experience" && <Experience />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default Resume;

/* ================= EDUCATION ================= */

const Education = () => (
  <motion.div
    className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
    initial="hidden"
    animate="visible"
    variants={{
      visible: { transition: { staggerChildren: 0.15 } },
    }}
  >
    <TimelineCard
      year="2024 – 2028"
      title="B Tech in Computer Science & Engineering"
      place="A k S University Satna , (M.P) "
      desc="Pursuing a degree in Computer Science while actively developing creative expertise in video editing, graphic design, and visual storytelling. Combining technical knowledge with artistic skills to create impactful digital experiences."
    />
    <TimelineCard
      year="2019 – 2022"
      title="Higher School Education"
      place="Excellence Venkat Hr. Sec. School no-1 Satna (M.P.)"
      desc="Built a strong academic foundation while developing early interests in creativity, design, and digital media that inspired my path toward visual storytelling."
    />
    <TimelineCard
      year="2010 – 2018"
      title="Primary School Education"
      place="Chanakya Public School"
      desc="Where my curiosity and creativity first began, forming the base for my passion in visual arts and digital design."
    />
  </motion.div>
);

/* ================= SKILLS ================= */

const Skills = () => {
  const skills = [
    { name: "Photoshop", value: 100 },
    { name: "Figma", value: 95 },
    { name: "Premier Pro", value: 100 },
    { name: "Illustrator", value: 70 },
    { name: "After Effects", value: 100 },
    { name: "Da Vinci", value: 67 },
    { name: "Canva", value: 84 },
    { name: "Filmora", value: 100 },
  ];

  return (
    <div
      id="skills"
      className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10"
    >
      {skills.map((skill, index) => (
        <div key={index}>
          <div className="flex justify-between mb-2 text-xs sm:text-sm">
            <span className="text-white">{skill.name}</span>
            <span className="text-gray-400">{skill.value}%</span>
          </div>
          <div className="h-2 bg-[#1b1e23] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-linear-to-r from-[#ff014f] to-[#ff6a00]"
              initial={{ width: 0 }}
              animate={{ width: `${skill.value}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

/* ================= EXPERIENCE ================= */

const Experience = () => (
  <motion.div
    className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
    initial="hidden"
    animate="visible"
    variants={{
      visible: { transition: { staggerChildren: 0.15 } },
    }}
  >
    <TimelineCard
      year="2 Years"
      title="Video Editor"
      place="Free-Lancing"
      desc="Edited 100+ videos including reels, YouTube content, and promotional ads. Helped brands improve audience engagement through hook-based editing and pacing strategies."
    />
    <TimelineCard
      year="2 Years"
      title="Graphic Design"
      place="Self - Learned"
      desc="Self-taught graphic designer with 2 years of hands-on experience in branding, social media creatives, posters, and visual identity design."
    />
    <TimelineCard
      year="2 Years"
      title="Motion Graphics"
      place="Self - Learned"
      desc="Self-taught motion graphics artist with 2 years of experience creating engaging animations, dynamic transitions, and visually compelling content."
    />
  </motion.div>
);

/* ================= TIMELINE CARD ================= */

const TimelineCard = ({ year, title, place, desc }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 30 },
      visible: { opacity: 1, y: 0 },
    }}
    className="bg-linear-to-b from-[#1b1e23] to-[#14161a]
    border border-white/5 rounded-2xl
    p-5 sm:p-6
    hover:-translate-y-1 transition duration-300"
  >
    <span className="text-[#ff014f] text-xs sm:text-sm">{year}</span>
    <h3 className="text-white text-base sm:text-lg font-semibold mt-2 leading-snug">
      {title}
    </h3>
    <p className="text-gray-400 text-xs sm:text-sm mb-3">{place}</p>
    <p className="text-gray-500 text-xs sm:text-sm leading-6">{desc}</p>
  </motion.div>
);
