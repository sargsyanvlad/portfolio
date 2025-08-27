import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaNodeJs, FaJs, FaDatabase, FaCloud, FaDocker, 
  FaAws, FaGithub, FaServer, FaCode, FaTools 
} from 'react-icons/fa';
import { SiTypescript, SiExpress, SiMongodb, SiPostgresql, SiRedis } from 'react-icons/si';
import './Skills.css';

interface Skill {
  name: string;
  level: number;
  icon: React.ReactNode;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const Skills: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: "Programming Languages",
      icon: <FaCode />,
      skills: [
        { name: "JavaScript", level: 95, icon: <FaJs /> },
        { name: "TypeScript", level: 90, icon: <SiTypescript /> },
        { name: "Node.js", level: 95, icon: <FaNodeJs /> },
        { name: "Golang", level: 75, icon: <FaCode /> }
      ]
    },
    {
      title: "Backend & Frameworks",
      icon: <FaServer />,
      skills: [
        { name: "Express.js", level: 95, icon: <SiExpress /> },
        { name: "Moleculer", level: 85, icon: <FaServer /> },
        { name: "Microservices", level: 90, icon: <FaServer /> },
        { name: "gRPC", level: 80, icon: <FaCode /> }
      ]
    },
    {
      title: "Databases & Storage",
      icon: <FaDatabase />,
      skills: [
        { name: "MongoDB", level: 90, icon: <SiMongodb /> },
        { name: "PostgreSQL", level: 85, icon: <SiPostgresql /> },
        { name: "Redis", level: 80, icon: <SiRedis /> },
        { name: "AWS S3", level: 85, icon: <FaAws /> }
      ]
    },
    {
      title: "Data Structures & Programming Patterns",
      icon: <FaCode />,
      skills: [
        { name: "Algorithms", level: 85, icon: <FaCode /> },
        { name: "Data Structures", level: 90, icon: <FaCode /> },
        { name: "Design Patterns", level: 88, icon: <FaCode /> },
        { name: "SOLID Principles", level: 85, icon: <FaCode /> }
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: <FaCloud />,
      skills: [
        { name: "AWS Services", level: 90, icon: <FaAws /> },
        { name: "Docker", level: 85, icon: <FaDocker /> },
        { name: "Kafka", level: 75, icon: <FaCode /> },
        { name: "Git/GitLab", level: 90, icon: <FaGithub /> }
      ]
    }
  ];

  const softSkills: string[] = [
    "Team Leadership", "Problem Solving", "Critical Thinking", 
    "Agile/Scrum", "Code Review", "Technical Documentation",
    "System Architecture", "Performance Optimization", "TDD"
  ];

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle">
            Technologies and tools I work with to build amazing applications
          </p>
        </motion.div>

        <div className="skills-content">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div 
              key={category.title}
              className="skill-category"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="category-header">
                <div className="category-icon">
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>
              
              <div className="skills-grid">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div 
                    key={skill.name}
                    className="skill-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5 }}
                  >
                    <div className="skill-header">
                      <div className="skill-icon">
                        {skill.icon}
                      </div>
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    
                    <div className="skill-bar">
                      <motion.div 
                        className="skill-progress"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.5 + categoryIndex * 0.2 + skillIndex * 0.1 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="soft-skills"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <h3>Soft Skills & Methodologies</h3>
          <div className="soft-skills-grid">
            {softSkills.map((skill, index) => (
              <motion.div 
                key={skill}
                className="soft-skill-tag"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 + index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills; 