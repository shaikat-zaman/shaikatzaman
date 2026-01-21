import React from 'react';
import './Skills.css';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';

// নতুন আইকনগুলো ইমপোর্ট করা হলো
import { FaReact, FaJs, FaFigma, FaMobileAlt, FaNetworkWired, FaRobot, FaVideo } from 'react-icons/fa';
import { SiTailwindcss, SiFramer, SiVite, SiMysql, SiArduino } from 'react-icons/si';
import { MdDesignServices } from 'react-icons/md';

const Skills = () => {
  // স্কিল ডাটাবেস আপডেট করা হয়েছে
  const skillsData = [
    // --- Core Skills ---
    { name: 'React', icon: <FaReact />, color: '#61DAFB' },
    { name: 'JavaScript', icon: <FaJs />, color: '#F7DF1E' },
    { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#38B2AC' },
    { name: 'Framer Motion', icon: <SiFramer />, color: '#0055FF' },
    
    { name: 'Vite', icon: <SiVite />, color: '#646CFF' },
    { name: 'UI/UX Principles', icon: <MdDesignServices />, color: '#FF61F6' },
    { name: 'Responsive Design', icon: <FaMobileAlt />, color: '#4A90E2' },
   
    { name: 'Prompt Eng.', icon: <FaRobot />, color: '#10A37F' },
    { name: 'Content Creation', icon: <FaVideo />, color: '#E1306C' },
    
    // --- Other Experience ---
    { name: 'MySQL ', icon: <SiMysql />, color: '#4479A1' },
    { name: 'Arduino', icon: <SiArduino />, color: '#00979D' },
  ];

  return (
    <section className="skills-container" id="skills">
      
      {/* Title Animation */}
      <motion.h1 
        className="section-title"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        My Tech Arsenal
      </motion.h1>

      {/* Skills Grid */}
      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <Tilt key={index} tiltMaxAngleX={15} tiltMaxAngleY={15} perspective={1000} scale={1.05}>
            <motion.div 
              className="skill-card"
              style={{ '--color': skill.color }} // ডায়নামিক কালার পাস করা হচ্ছে CSS এ
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="skill-icon" style={{ color: skill.color }}>
                {skill.icon}
              </div>
              <h3 className="skill-name">{skill.name}</h3>
            </motion.div>
          </Tilt>
        ))}
      </div>
    </section>
  );
};

export default Skills;