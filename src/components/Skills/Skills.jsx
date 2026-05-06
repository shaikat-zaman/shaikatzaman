import React from 'react';
import './Skills.css';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';

// আইকনগুলো ইমপোর্ট করা হলো
import { FaReact, FaJs, FaMobileAlt, FaRobot, FaVideo } from 'react-icons/fa';
import { SiTailwindcss, SiFramer, SiVite, SiMysql, SiArduino } from 'react-icons/si';
import { MdDesignServices } from 'react-icons/md';

const Skills = () => {
  // স্কিল ডাটাবেস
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
    { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' },
    { name: 'Arduino', icon: <SiArduino />, color: '#00979D' },
  ];

  return (
    <section className="skills-container" id="skills">
      
      {/* Background Ambient Glows */}
      <div className="skills-glow glow-top"></div>
      <div className="skills-glow glow-bottom"></div>

      {/* Header Section */}
      <motion.div 
        className="skills-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {/* Animated Badge */}
        <div className="skills-badge-wrapper">
          <span className="pulse-dot"></span>
          <span className="skills-badge-text">My Arsenal</span>
        </div>

        <h2 className="skills-title">
          Tech <span className="text-gradient">Stack</span>
        </h2>
        <p className="skills-desc">
          Tools, technologies, and frameworks I use to bring digital ideas to life.
        </p>
      </motion.div>

      {/* Skills Grid */}
      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <Tilt key={index} tiltMaxAngleX={15} tiltMaxAngleY={15} perspective={1000} scale={1.05}>
            <motion.div 
              className="skill-card"
              style={{ '--color': skill.color }} // ডায়নামিক ব্র্যান্ড কালার
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, delay: (index % 5) * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="skill-icon">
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
