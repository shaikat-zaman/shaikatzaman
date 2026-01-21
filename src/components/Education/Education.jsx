import React from 'react';
import './Education.css';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaUniversity, FaSchool } from 'react-icons/fa';

const Education = () => {
  // এডুকেশন ডাটা (এখানে তোমার তথ্যগুলো আপডেট করো)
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
      institution: "Tmss Public School And College,Bogura", // ⚠️ তোমার কলেজের নাম এখানে দাও
      year: "2020 - 2022", // সাল ঠিক করে নিও
      description: "Completed HSC in Science group with a focus on Physics, Mathematics, and Chemistry.",
      icon: <FaUniversity />
    },
    {
      id: 3,
      degree: "Secondary School Certificate (SSC)",
      institution: "Sherwood Int. School And College,Bogura", // ⚠️ তোমার স্কুলের নাম এখানে দাও
      year: "2018 - 2020", // সাল ঠিক করে নিও
      description: "Completed SSC with a strong foundation in Science and Mathematics.",
      icon: <FaSchool />
    }
  ];

  return (
    <section className="education-container" id="education">
      <motion.h2 
        className="edu-title"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Education Timeline
      </motion.h2>

      <div className="timeline">
        {educationData.map((item, index) => (
          <motion.div 
            key={item.id}
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="timeline-dot"></div>
            
            <div className="edu-card">
              <div style={{ fontSize: '2rem', color: '#a855f7', marginBottom: '10px' }}>
                {item.icon}
              </div>
              <h3 className="edu-degree">{item.degree}</h3>
              <span className="edu-institution">{item.institution}</span>
              <span className="edu-year">{item.year}</span>
              <p className="edu-desc">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;