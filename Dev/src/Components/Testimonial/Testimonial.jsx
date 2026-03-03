import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Testimonial.css";

const testimonials = [
  {
    name: "Cara Delevingne",
    title: "Travel Mobile App Design",
    date: "Mar 4, 2015 – Aug 30, 2021",
    rating: 4,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    review:
      "Working with this creative professional was an exceptional experience. The attention to detail, smooth transitions, and visual storytelling truly elevated our brand presence.",
  },
  {
    name: "Alex Morgan",
    title: "Brand Identity & Motion Graphics",
    date: "Jan 10, 2019 – Dec 12, 2022",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    review:
      "The motion graphics and design quality were outstanding. Professional, creative, and always delivering beyond expectations.",
  },
  {
    name: "James Carter",
    title: "Cinematic Video Editing",
    date: "Feb 2020 – Present",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    review:
      "Incredible editing skills with a cinematic touch. Every frame tells a story. Highly recommended for premium creative projects.",
  },
];

export default function Testimonial() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const t = testimonials[current];

  return (
    <section id="testi" className="testimonial-section">
      <motion.div
        className="testimonial-header"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <span>WHAT CLIENTS SAY</span>
        <h2>Testimonial</h2>
      </motion.div>

      <div className="testimonial-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="testimonial-left"
            initial={{ opacity: 0, x: -100, rotateY: -15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            exit={{ opacity: 0, x: 100, rotateY: 15 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <motion.img
              src={t.image}
              alt={t.name}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2 }}
            />

            <div className="left-content">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {t.name}
              </motion.h3>
            </div>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={current + "content"}
            className="testimonial-right"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <div className="arrow-buttons">
              <button onClick={prevSlide}>←</button>
              <button onClick={nextSlide}>→</button>
            </div>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {t.title}
            </motion.h3>

            <motion.p
              className="date"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {t.date}
            </motion.p>

            <motion.div
              className="stars"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              {"★".repeat(t.rating)}
              {"☆".repeat(5 - t.rating)}
            </motion.div>

            <motion.p
              className="review"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {t.review}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
