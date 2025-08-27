import React from 'react';
import { motion } from 'framer-motion';
import { FaBuilding, FaCalendar, FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa';
import './Experience.css';

interface Project {
  name: string;
  description: string;
  period: string;
  responsibilities: string[];
}

interface Experience {
  company: string;
  position: string;
  period: string;
  location: string;
  projects: Project[];
  technologies: string[];
}

const Experience: React.FC = () => {
  const experiences: Experience[] = [
    {
      company: "EPAM",
      position: "Senior Software Engineer",
      period: "11/2022 - Present",
      location: "Remote",
      projects: [
        {
          name: "Burberry",
          description: "Retail/Distribution platform for British luxury fashion house Burberry",
          period: "Nov 2022 - Present",
          responsibilities: [
            "Development of microservices written in Node.JS for serverless AWS infrastructure",
            "Participating in solution design and architecture discussion sessions",
            "Active support & production issues investigation activities",
            "Code review activities, collaboration with own and adjacent teams",
            "Collaboration with SA/BA to define and closing gaps in solution design"
          ]
        },
        {
          name: "Hugo Boss",
          description: "Development of 'Custom Studio' software product for HUGO BOSS: a mix of custom frontend (ground up), headless backend (SaaS PlatformE) and integration interfaces.",
          period: "Feb 2025 - Till Now (7 months)",
          responsibilities: [
            "Designed and developed the backend architecture of applications from scratch, ensuring scalability and performance",
            "Implemented core functionalities and features to meet business requirements effectively",
            "Wrote clean, efficient, and maintainable code while adhering to best practices and coding standards",
            "Collaborated with cross-functional teams to integrate backend systems with frontend components and 3rd party APIs and Systems",
            "Conducted thorough testing, debugging, and optimization to ensure reliability and high performance",
            "Managed database design, development, and maintenance to support application needs",
            "Provided technical guidance and support for deployment and production environments"
          ]
        }
      ],
      technologies: ["AWS Services", "AWS Lambda", "AWS DynamoDB", "S3", "SQS", "SNQ", "Node.js", "TypeScript", "GitLab", "SaaS PlatformE", "Headless Backend", "Custom Frontend", "3rd Party APIs", "Database Design", "Performance Optimization"]
    },
    {
      company: "UST Global",
      position: "Node.js Developer",
      period: "11/2020 - 11/2022",
      location: "Remote",
      projects: [
        {
          name: "InCard",
          description: "Fintech platform providing e-commerce and money transfer solutions in EU and GB",
          period: "Nov 2020 - Nov 2022",
          responsibilities: [
            "Refactoring/Rebuilding of the existing project from scratch, moving from monolithic to microservice architecture",
            "Development of new and modifying existing services",
            "Creation of high-quality, easily maintained code",
            "Integration of 3rd party services (Visa, Mastercard, GPS, CurrencyCloud)",
            "Creating new Libraries for internal needs (metrics and health check statistics)"
          ]
        }
      ],
      technologies: ["AWS Services", "AWS ECR", "EKS", "S3", "Lambda", "SQS", "SNQ", "Node.js", "TypeScript", "PostgreSQL", "MongoDB", "Redis", "GitLab"]
    },
    {
      company: "AwwCor",
      position: "Back-end Software Engineer",
      period: "05/2019 - 11/2020",
      location: "Remote",
      projects: [
        {
          name: "Edetek/Conform",
          description: "Clinical data management and biostatistics platform",
          period: "May 2019 - Nov 2020",
          responsibilities: [
            "Working with large distributed systems",
            "Building end-to-end applications while engineering cloud infrastructure",
            "Building and managing infrastructure deployed in AWS",
            "Providing RESTful APIs"
          ]
        }
      ],
      technologies: ["AWS Services", "AWS EC2", "AWS Lambda", "Node.js", "TypeScript", "PostgreSQL", "AWS CodeCommit"]
    },
    {
      company: "DataOwl",
      position: "Back-end Software Engineer",
      period: "08/2017 - 04/2019",
      location: "Remote",
      projects: [
        {
          name: "DataOwl",
          description: "CRM and business operating solutions for cannabis dispensaries",
          period: "Aug 2017 - Apr 2019",
          responsibilities: [
            "Writing clean, structured, reliable code and understanding someone else's code",
            "Develop applications in accordance with given specifications",
            "Identify bottlenecks and bugs, devise solutions to mitigate and address issues",
            "Help maintain code quality, organization, and automatization"
          ]
        }
      ],
      technologies: ["Moleculer Microservices", "PostgreSQL", "Node.js", "Redis", "Nats", "WebSocket", "BitBucket", "Docker"]
    }
  ];

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            My journey through different companies and challenging projects
          </p>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.div 
              key={`${exp.company}-${exp.period}`}
              className={`experience-item ${index % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="experience-card">
                <div className="experience-header">
                  <div className="company-info">
                    <h3 className="company-name">{exp.company}</h3>
                    <h4 className="position">{exp.position}</h4>
                  </div>
                  <div className="experience-meta">
                    <div className="meta-item">
                      <FaCalendar />
                      <span>{exp.period}</span>
                    </div>
                    <div className="meta-item">
                      <FaMapMarkerAlt />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <div className="company-projects">
                  {exp.projects.map((project, projectIndex) => (
                    <div key={projectIndex} className="project-info">
                      <h5 className="project-name">
                        {project.name}
                        <FaExternalLinkAlt className="project-icon" />
                      </h5>
                      <p className="project-period">{project.period}</p>
                      <p className="project-description">{project.description}</p>
                      
                      <div className="responsibilities">
                        <h6>Key Responsibilities:</h6>
                        <ul>
                          {project.responsibilities.map((resp, respIndex) => (
                            <li key={respIndex}>{resp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}

                  <div className="technologies">
                    <h6>Technologies Used:</h6>
                    <div className="tech-tags">
                      {exp.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience; 