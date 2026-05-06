import React from 'react';
import './Education.css';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaUniversity, FaSchool } from 'react-icons/fa';

const Education = () => {
  const educationData = [
    {
      id: 1,
      degree: "B.Sc. in Computer Science & Engineering",
      institution: "Daffodil International University",
      year: "2023 - Present",
      description: "Pursuing in-depth knowledge in Software Engineering, Algorithms, AI, and System Design. Maintaining a strong CGPA and active in competitive programming.",
      icon: <FaGraduationCap />
    },
    {
      id: 2,
      degree: "Higher Secondary Certificate (HSC)",
      institution: "TMSS Public School And College, Bogura", 
      year: "2020 - 2022",
      description: "Completed HSC in Science group with a focus on Physics, Mathematics, and Chemistry.",
      icon: <FaUniversity />
    },
    {
      id: 3,
      degree: "Secondary School Certificate (SSC)",
      institution: "Sherwood Int. School And College, Bogura", 
      year: "2018 - 2020",
      description: "Completed SSC with a strong foundation in Science and Mathematics.",
      icon: <FaSchool />
    }
  ];

  return (
    <section className="education-container" id="education">
      {/* Background Ambient Glows */}
      <div className="edu-glow glow-top"></div>
      <div className="edu-glow glow-bottom"></div>

      <div className="edu-header">
        <motion.div 
          className="edu-badge-wrapper"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="pulse-dot"></span>
          <span className="edu-badge-text">My Journey</span>
        </motion.div>

        <motion.h2 
          className="edu-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Education <span className="text-gradient">Timeline</span>
        </motion.h2>
      </div>

      <div className="timeline">
        {educationData.map((item, index) => (
          <motion.div 
            key={item.id}
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <div className="timeline-dot">
              <div className="dot-inner"></div>
            </div>
            
            <div className="edu-card">
              {/* Card Top Border Accent */}
              <div className="card-accent-line"></div>
              
              <div className="edu-icon-wrapper">
                {item.icon}
              </div>
              
              <div className="edu-card-content">
                <span className="edu-year">{item.year}</span>
                <h3 className="edu-degree">{item.degree}</h3>
                <span className="edu-institution">{item.institution}</span>
                <div className="card-divider"></div>
                <p className="edu-desc">{item.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
