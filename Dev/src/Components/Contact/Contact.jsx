import { motion, AnimatePresence } from "framer-motion";
import "./Contact.css";
import { FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import profile from '../Header/profile.jpeg'

export default function Contact() {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        "service_l7yzkfp",
        "template_v4s2g2i",
        form.current,
        "bWlPB7WXcJtU0WVnC",
      )
      .then(
        () => {
          setIsSending(false);
          setIsSuccess(true);
          form.current.reset();

          setTimeout(() => {
            setIsSuccess(false);
          }, 4000);
        },
        (error) => {
          setIsSending(false);
          console.log(error.text);
        },
      );
  };

  return (
    <section id="contact" className="contact-section">
      <motion.div
        className="contact-header"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <span>CONTACT</span>
        <h2>Contact With Me</h2>
      </motion.div>

      <div className="contact-container">
        {/* LEFT CARD */}
        <motion.div
          className="contact-left"
          initial={{ opacity: 0, x: -100, rotateY: -10 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <motion.img
            src={profile}
            alt="profile"
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1 }}
            className="object-cover object-top"
          />

          <h3>Devesh Pathak</h3>
          <p className="role">Video Editor & Graphic Designer</p>

          <p className="desc">
            I am available for freelance work. Let’s create something visually
            powerful and meaningful together.
          </p>

          <div className="contact-info">
            <p>
              Phone: <strong>+91 96918 48115</strong>
            </p>
            <p>
              Email: <strong>pathakdevesh2003@gmail.com</strong>
            </p>
          </div>

          <div className="socials">
            <a
              href="https://www.instagram.com/devesh.skillup/"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://x.com/DeveshPath2527"
              target="_blank"
              rel="noreferrer"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.linkedin.com/in/devesh-pathak-b77771316/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          className="contact-right"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <form ref={form} onSubmit={sendEmail}>
            <motion.div
              className="form-row"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <input
                type="text"
                name="user_name"
                placeholder="Your Name"
                required
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                required
              />
            </motion.div>

            <motion.input
              type="email"
              name="user_email"
              placeholder="Email"
              required
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            />

            <motion.input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            />

            <motion.textarea
              name="message"
              placeholder="Your Message"
              rows="6"
              required
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            />

            <motion.button
              type="submit"
              disabled={isSending}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isSending ? "Sending..." : "SEND MESSAGE"}
            </motion.button>

            {/* SUCCESS MESSAGE */}
            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  className="success-message"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.div
                    className="success-check"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    ✓
                  </motion.div>
                  <p>Message sent successfully! I’ll contact you soon.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
