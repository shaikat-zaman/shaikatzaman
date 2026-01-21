import React from 'react';
import './HireMe.css';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { FaCode, FaRobot, FaVideo, FaPaperPlane } from 'react-icons/fa';

const HireMe = () => {

  const services = [
    {
      id: 1,
      title: "Web Development",
      desc: "Building modern, responsive, and interactive web interfaces using React, JavaScript, Tailwind CSS, and Framer Motion,I focus on performance, clean UI, and smooth user experience.",
      icon: <FaCode />
    },
    {
      id: 2,
      title: "AI-Enhanced Workflows",
      desc: "Leveraging prompt engineering and modern AI tools to enhance productivity, content creation, and user experiences,I focus on practical AI use not hype.",
      icon: <FaRobot />
    },
    {
      id: 3,
      title: "Content Creation",
      desc: "Creating engaging tech content, UI-focused visuals, short videos, and digital storytelling.I simplify complex technical ideas into clear, creative content.",
      icon: <FaVideo />
    }
  ];

  return (
    <section className="hire-container" id="hire">
      <div className="hire-bg-pattern"></div>

      {/* Header */}
      <motion.div 
        className="hire-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="hire-title">Hire Me</h2>
        <p className="hire-intro">
          Looking for a creative frontend developer and UI-focused problem solver?
I’m available for freelance projects, collaborations, and full-time roles.
Let’s build clean, modern, and meaningful digital experiences together.
        </p>
      </motion.div>

      {/* Services Grid */}
      <div className="services-grid">
        {services.map((service, index) => (
          <Tilt key={service.id} tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02}>
            <motion.div 
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </motion.div>
          </Tilt>
        ))}
      </div>

      {/* Email CTA Section */}
      <motion.div 
        className="hire-cta-box"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h3 className="cta-text">Have a project in mind?</h3>
        
        {/* Mail Button */}
        <a 
          href="mailto:info.shaikatzaman@gmail.com" 
          className="email-btn"
        >
          <FaPaperPlane />
          Send Mail to Shaikat
        </a>
      </motion.div>

    </section>
  );
};

export default HireMe;