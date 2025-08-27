import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaTelegram, FaMapMarkerAlt, FaLinkedin, FaGithub, FaDownload } from 'react-icons/fa';
import './Contact.css';

const Contact: React.FC = () => {
  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "sargsyan.vlad@gmail.com",
      link: "mailto:sargsyan.vlad@gmail.com"
    },
    {
      icon: <FaTelegram />,
      title: "Telegram",
      value: "@sargsyanvlad",
      link: "https://t.me/sargsyanvlad"
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      value: "Armenia (Remote)",
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: <FaLinkedin />,
      title: "LinkedIn",
      link: "https://www.linkedin.com/in/vlad-sargsyan",
      color: "#0077b5"
    },
    {
      icon: <FaGithub />,
      title: "GitHub",
      link: "https://github.com/sargsyanvlad",
      color: "#333"
    },
    {
      icon: <FaDownload />,
      title: "Download Resume",
      link: "https://drive.google.com/file/d/1lwI1VoTH0z-IPyNUAun7IcYQZz8smOL0/view",
      color: "#667eea"
    }
  ];

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Let's discuss your next project or opportunity
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3>Let's Connect</h3>
            <p>
              I'm always interested in new opportunities and exciting projects. 
              Whether you have a question, want to discuss a potential collaboration, 
              or just want to say hello, feel free to reach out!
            </p>

            <div className="contact-details">
              {contactInfo.map((info, index) => (
                <motion.div 
                  key={info.title}
                  className="contact-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="contact-icon">
                    {info.icon}
                  </div>
                  <div className="contact-text">
                    <h4>{info.title}</h4>
                    {info.link ? (
                      <a href={info.link}>{info.value}</a>
                    ) : (
                      <span>{info.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="contact-form"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3>Follow Me</h3>
            <p>
              Connect with me on social platforms to stay updated with my latest projects, 
              insights, and professional journey. Let's build something amazing together!
            </p>
            
            <div className="social-links">
              <div className="social-grid">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.title}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    style={{ '--social-color': social.color } as React.CSSProperties}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'tween', duration: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, y: -5, transition: { duration: 0 } }}
                  >
                    {social.icon}
                    <span>{social.title}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 