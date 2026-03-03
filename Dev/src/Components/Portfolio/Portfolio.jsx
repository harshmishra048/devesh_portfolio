import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Portfolio.css";

/* ===============================
   PROJECTS
================================ */

const projects = [
  {
    id: 1,
    title: "Documentary Style",
    type: "video",
    url: "https://youtube.com/shorts/M91zIBR4MXk?si=NSY3itaF4kUtMcxq",
  },
  {
    id: 2,
    title: "Documentary Style",
    type: "video",
    url: "https://youtube.com/shorts/Xvjk-YQM580",
  },
  {
    id: 3,
    title: "Promotional Video",
    type: "video",
    url: "https://youtube.com/shorts/yvxzWhK1T2o",
  },
  {
    id: 4,
    title: "Documentary Edits",
    type: "video",
    url: "https://youtube.com/shorts/Tm-k77soEUI?si=v8Qw_mZ-pI_Gomkb",
  },
  {
    id: 5,
    title: "Story Telling & Motion Graphics",
    type: "video",
    url: "https://youtube.com/shorts/vsxQUyz7n3s?si=xbSJTFeegF0hMITH",
  },
  {
    id: 6,
    title: "Digital Marketing",
    type: "video",
    url: "https://youtu.be/DjVAMBV3SwY",
  },
  {
    id: 7,
    title: "Real E-state Reel",
    type: "video",
    url: "https://youtube.com/shorts/LFz33ZMehmc",
  },
  {
    id: 8,
    title: "Ads & Branding",
    type: "video",
    url: "https://youtube.com/shorts/GdcxWHjCV30",
  },
  {
    id: 9,
    title: "Podcast Reel",
    type: "video",
    url: "https://youtube.com/shorts/aTT7uh4HUnw",
  },
  {
    id: 10,
    title: "GYM Promotional Reel",
    type: "video",
    url: "https://youtube.com/shorts/b6KEaOfVjz0",
  },
];

/* ===============================
   YOUTUBE HELPER
================================ */

const getYouTubeId = (url) => {
  const reg = /(?:youtube\.com\/(?:shorts\/|watch\?v=)|youtu\.be\/)([^&?/]+)/;
  const match = url.match(reg);
  return match ? match[1] : null;
};

export default function Portfolio() {
  const railRef = useRef(null);
  const [preview, setPreview] = useState(null);

  /* ===== SMART SCROLL ===== */
  const scroll = (direction) => {
    const rail = railRef.current;
    if (!rail) return;

    // move almost full viewport width (Apple behaviour)
    const moveAmount = rail.clientWidth * 0.85;

    rail.scrollBy({
      left: direction === "left" ? -moveAmount : moveAmount,
      behavior: "smooth",
    });
  };

  return (
    <section id="work" className="py-20">
      {/* TITLE */}
      <div className="text-center mb-16">
        <p className="text-[#ff014f] uppercase tracking-widest text-sm mb-3">
          A collection of my latest creative projects.
        </p>
        <h2 className="text-white text-4xl md:text-5xl font-bold">My Portfolio</h2>
      </div>

      {/* ================= SLIDER ================= */}

      <div className="relative">
        {/* LEFT ARROW */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20
          w-12 h-12 rounded-full bg-black/60 backdrop-blur
          text-white text-2xl flex items-center justify-center
          hover:bg-black transition"
        >
          ‹
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20
          w-12 h-12 rounded-full bg-black/60 backdrop-blur
          text-white text-2xl flex items-center justify-center
          hover:bg-black transition"
        >
          ›
        </button>

        {/* TRACK */}
        <div
          ref={railRef}
          className="flex gap-10 overflow-x-scroll scroll-smooth px-16"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {projects.map((project) => (
            <Card key={project.id} project={project} setPreview={setPreview} />
          ))}
        </div>
      </div>

      {/* ================= MODAL ================= */}

      <AnimatePresence>
        {preview && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            onClick={() => setPreview(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-[90%] md:w-[70%] aspect-video bg-black rounded-xl overflow-hidden"
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              onClick={(e) => e.stopPropagation()}
            >
              {preview.type === "video" ? (
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${getYouTubeId(
                    preview.url,
                  )}?autoplay=1`}
                  allow="autoplay"
                  allowFullScreen
                />
              ) : (
                <img
                  src={preview.url}
                  className="w-full h-full object-contain"
                  alt=""
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ================= CARD ================= */

const Card = ({ project, setPreview }) => {
  const videoId = project.type === "video" ? getYouTubeId(project.url) : null;

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="flex-shrink-0 w-[280px] md:w-[320px]
      bg-neutral-900 rounded-xl overflow-hidden shadow-lg
      cursor-pointer group"
      onClick={() => setPreview(project)}
    >
      <div className="aspect-[4/5] relative overflow-hidden">
        <img
          src={
            project.type === "video"
              ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
              : project.url
          }
          className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
          alt=""
        />

        {project.type === "video" && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition">
            <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center text-xl">
              ▶
            </div>
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="text-sm text-gray-400">{project.desc}</p>
      </div>
    </motion.div>
  );
};
