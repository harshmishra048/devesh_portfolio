import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./Header.css";
import profile from './profile.jpeg'

function Header() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const header = document.querySelector(".header");

    const handleScroll = () => {
      if (window.scrollY > 80) {
        header.classList.add("sticky");
        setIsSticky(true);
      } else {
        header.classList.remove("sticky");
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div
      className="header"
      initial={{ y: -80, opacity: 0 }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
    >
      <motion.div
        className="first min-w-[20%] justify-center align-middle flex"
        animate={isSticky ? { scale: 0.95 } : { scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="img-cont">
          <div className="img">
            <img src={profile} alt="" className="head-img"/>
          </div>
          <h1 className="text-2xl text-[#C4CFDE]">Devesh</h1>
        </div>
      </motion.div>

      <motion.div
        className="second min-w-[60%]"
        animate={isSticky ? { opacity: 0.9 } : { opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="nav-item">
          <a href="#">Home</a>
          <a href="#features">Features</a>
          <a href="#skills">Skills</a>
          <a href="#work">Portfolio</a>
          <a href="#resume">Resume</a>
          <a href="#testi">Testimonials</a>
          <a href="#contact">Contact</a>
        </div>
      </motion.div>

      <motion.div
        className="third min-w-[20%] justify-center align-middle flex"
        whileHover={{ y: -3 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <button className="hire-btn">
          <a href="#contact">Hire Me</a>
        </button>
      </motion.div>
    </motion.div>
  );
}

export default Header;
