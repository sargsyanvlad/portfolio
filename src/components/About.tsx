import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About: React.FC = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Get to know me better
          </p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3>Who I Am</h3>
            <p>
              I'm a passionate Senior Software Engineer with over 7 years of experience
              in building scalable, high-performance applications. I specialize in
              backend development using Node.js and TypeScript, with extensive
              experience in cloud technologies and microservices architecture.
            </p>

            <p>
              Throughout my career, I've worked on diverse projects ranging from
              fintech platforms to e-commerce solutions, always focusing on writing
              clean, maintainable code and implementing best practices.
            </p>

            <div className="key-points">
              <div className="point">
                <h4>🎯 Problem Solver</h4>
                <p>I love tackling complex technical challenges and finding elegant solutions.</p>
              </div>
              <div className="point">
                <h4>🚀 Performance Focused</h4>
                <p>I prioritize performance and scalability in every project I work on.</p>
              </div>
              <div className="point">
                <h4>🔄 Continuous Learner</h4>
                <p>Always staying updated with the latest technologies and best practices.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-stats"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="stats-grid">
              <motion.div
                className="stat-item"
                initial={{ opacity: 0, scale: 1 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.06, delay: 0.06 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <h3>7+</h3>
                <p>Years Experience</p>
              </motion.div>

              <motion.div
                className="stat-item"
                initial={{ opacity: 0, scale: 1 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.06, delay: 0.07 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <h3>20+</h3>
                <p>Projects Completed</p>
              </motion.div>

              <motion.div
                className="stat-item"
                initial={{ opacity: 0, scale: 1 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.06, delay: 0.08 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <h3>15+</h3>
                <p>Technologies</p>
              </motion.div>

              <motion.div
                className="stat-item"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.06, delay: 0.09 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <h3>100%</h3>
                <p>Client Satisfaction</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
