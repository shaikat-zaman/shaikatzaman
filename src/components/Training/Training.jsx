import React from 'react';
import './Training.css';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

// Icons Import
import { FaDatabase, FaYoutube, FaNewspaper, FaShieldAlt, FaHeartbeat, FaBullhorn, FaPalette, FaChartLine } from 'react-icons/fa';

const Training = () => {
  const certificates = [
    {
      id: 1,
      title: "Data Science & Machine Learning",
      issuer: "Skills Jobs",
      icon: <FaDatabase />
    },
    {
      id: 2,
      title: "YouTubing & Content Creation",
      issuer: "10 Minute School & a2i",
      icon: <FaYoutube />
    },
    {
      id: 3,
      title: "Digital Journalism",
      issuer: "Reuters & Meta",
      icon: <FaNewspaper />
    },
    {
      id: 4,
      title: "Digital Security Essentials",
      issuer: "Digital Security Agency, Govt. of Bangladesh",
      icon: <FaShieldAlt />
    },
    {
      id: 5,
      title: "Covid-19 Awareness & Prevention",
      issuer: "BRAC & a2i",
      icon: <FaHeartbeat />
    },
    {
      id: 6,
      title: "Digital Marketing: Campaign Planning",
      issuer: "10 Minute School & a2i",
      icon: <FaBullhorn />
    },
    {
      id: 7,
      title: "Graphics Design",
      issuer: "Pentanik IT",
      icon: <FaPalette />
    },
    {
      id: 8,
      title: "Google Analytics",
      issuer: "10 Minute School & a2i",
      icon: <FaChartLine />
    }
  ];

  return (
    <section className="training-container" id="training">
      {/* Background Glow Elements */}
      <div className="training-glow glow-left"></div>
      <div className="training-glow glow-right"></div>

      {/* Header Section */}
      <motion.div 
        className="training-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {/* Animated Badge */}
        <div className="training-badge-wrapper">
          <span className="pulse-dot"></span>
          <span className="training-badge-text">Certifications</span>
        </div>

        <h2 className="training-title">
          Technical <span className="text-gradient">Training</span>
        </h2>
        <p className="training-desc">
          I have participated in several training programs and earned certificates that have greatly enriched my skill set and knowledge base. These experiences have provided me with hands-on experience in various aspects of the Digital World.
        </p>
      </motion.div>

      {/* Certificates Grid */}
      <div className="cert-grid">
        {certificates.map((cert, index) => (
          <Tilt key={cert.id} tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2500}>
            <motion.div 
              className="cert-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="cert-icon">
                {cert.icon}
              </div>
              <div className="cert-info">
                <h3>{cert.title}</h3>
                <div className="cert-issuer">
                  <span className="issuer-line"></span>
                  {cert.issuer}
                </div>
              </div>
            </motion.div>
          </Tilt>
        ))}
      </div>

    </section>
  );
};

export default Training;
