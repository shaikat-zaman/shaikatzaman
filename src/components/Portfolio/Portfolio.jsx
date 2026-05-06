import React from 'react';
import './Portfolio.css';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

import p1 from '../../assets/projects/p1.png';
import p2 from '../../assets/projects/p2.png';
import p3 from '../../assets/projects/p3.png';
import p4 from '../../assets/projects/p4.png';
import p5 from '../../assets/projects/p5.png';
import p6 from '../../assets/projects/p6.png';
import p7 from '../../assets/projects/p7.png';
import p8 from '../../assets/projects/p8.png';
import p9 from '../../assets/projects/p9.png';
import p10 from '../../assets/projects/p10.png';
import p11 from '../../assets/projects/p11.png';
import p12 from '../../assets/projects/p12.png';
import p13 from '../../assets/projects/p13.png';
import p14 from '../../assets/projects/p14.png';
import p15 from '../../assets/projects/p15.png';

const Portfolio = () => {
  const projectsData = [
    {
      id: 1, img: p1,
      title: "AI-Based Mental Support Chat System",
      desc: "An intelligent chat-based system designed to provide mental support using AI-driven logic.",
      tech: ["Python", "AI", "NLP"],
      gitLink: "https://github.com/shaikat-zaman"
    },
    {
      id: 2, img: p4,
      title: "Campus Mail Hub",
      desc: "A centralized communication platform for managing campus-wide messaging efficiently.",
      tech: ["Node.js", "Express", "MongoDB"],
      gitLink: "https://github.com/shaikat-zaman"
    },
    {
      id: 3, img: p6,
      title: "DIU Smart Transport Management System",
      desc: "A database-driven system for managing university transport, booking, and verification.",
      tech: ["Node.js", "MySQL", "Express"],
      gitLink: "https://github.com/shaikat-zaman"
    },
    {
      id: 4, img: p9,
      title: "Compiler Phase Solver",
      desc: "An academic tool that visualizes and solves different phases of a compiler.",
      tech: ["C", "Compiler Design"],
      gitLink: "https://github.com/shaikat-zaman"
    },
    {
      id: 5, img: p3,
      title: "Result Scraper Tool",
      desc: "An automated tool for scraping and displaying academic results efficiently.",
      tech: ["Python", "Web Scraping"],
      gitLink: "https://github.com/shaikat-zaman"
    },
    {
      id: 6, img: p6,
      title: "DIU Smart Transport Management System",
      desc: "A database-driven system for managing university transport, booking, and verification.",
      tech: ["Node.js", "MySQL", "Express"],
      gitLink: "https://github.com/shaikat-zaman"
    },
    {
      id: 7, img: p7,
      title: "DIU Smart Transport Management System",
      desc: "A database-driven system for managing university transport, booking, and verification.",
      tech: ["Node.js", "MySQL", "Express"],
      gitLink: "https://github.com/shaikat-zaman"
    },
    {
      id: 8, img: p8,
      title: "DIU Smart Transport Management System",
      desc: "A database-driven system for managing university transport, booking, and verification.",
      tech: ["Node.js", "MySQL", "Express"],
      gitLink: "https://github.com/shaikat-zaman"
    },
    {
      id: 9, img: p9,
      title: "Compiler Phase Solver",
      desc: "An academic tool that visualizes and solves different phases of a compiler.",
      tech: ["C", "Compiler Design"],
      gitLink: "https://github.com/shaikat-zaman"
    },
    {
      id: 10, img: p10,
      title: "Compiler Phase Solver",
      desc: "An academic tool that visualizes and solves different phases of a compiler.",
      tech: ["C", "Compiler Design"],
      gitLink: "https://github.com/shaikat-zaman"
    },
    {
      id: 11, img: p11,
      title: "Compiler Phase Solver",
      desc: "An academic tool that visualizes and solves different phases of a compiler.",
      tech: ["C", "Compiler Design"],
      gitLink: "https://github.com/shaikat-zaman"
    },
    {
      id: 12, img: p12,
      title: "Compiler Phase Solver",
      desc: "An academic tool that visualizes and solves different phases of a compiler.",
      tech: ["C", "Compiler Design"],
      gitLink: "https://github.com/shaikat-zaman"
    },
    {
      id: 13, img: p13,
      title: "DIU DealZone - Campus Buy & Sell",
      desc: "A full-featured online marketplace for Daffodil International University students to buy, sell and exchange products securely.",
      tech: ["React", "Node.js", "MySQL", "Express"],
      gitLink: "https://github.com/shaikat-zaman",
      liveLink: "https://diudealz.shaikatzaman.com.bd/"
    },
    {
      id: 14, img: p14,
      title: "DIU DealZone Admin Panel",
      desc: "Admin panel for managing users, products, orders, approvals, reviews, and system settings of DIU DealZone.",
      tech: ["React", "Node.js", "MySQL", "Express"],
      gitLink: "https://github.com/shaikat-zaman",
      liveLink: "https://diudealz.shaikatzaman.com.bd/"
    },
    {
      id: 15, img: p15,
      title: "DealZone Product Listing & Orders",
      desc: "Product listing, order placement, messaging, and review system integrated into DIU DealZone platform.",
      tech: ["React", "Node.js", "MySQL", "Express"],
      gitLink: "https://github.com/shaikat-zaman",
      liveLink: "https://diudealz.shaikatzaman.com.bd/"
    }
  ];

  return (
    <section className="portfolio-container" id="portfolio">
      
      {/* Background Ambient Glows */}
      <div className="port-glow glow-top-left"></div>
      <div className="port-glow glow-bottom-right"></div>

      {/* Header & Intro Text Block */}
      <motion.div 
        className="portfolio-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Animated Badge */}
        <div className="portfolio-badge-wrapper">
          <span className="pulse-dot"></span>
          <span className="portfolio-badge-text">Featured Work</span>
        </div>

        <h2 className="portfolio-title">
          My <span className="text-gradient">Portfolio & Projects</span>
        </h2>
        
        {/* Glass Intro Card */}
        <div className="portfolio-intro-card">
          <p>
            I have developed multiple academic and personal projects focused on real-world problem solving using modern technologies. My work includes web applications, backend systems, AI-based solutions, database-driven platforms, and automation tools.
          </p>
          <p>
            Alongside development, I actively create technology-focused content on my YouTube platform, where I share insights, experiments, and simplified explanations related to digital tools and emerging technologies. This experience has strengthened my ability to communicate technical concepts clearly and creatively.
          </p>
        </div>
      </motion.div>

      {/* Projects Grid Display */}
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <Tilt key={project.id} tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02} perspective={1000}>
            <motion.div 
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: "easeOut" }}
              viewport={{ once: true, margin: "-50px" }}
            >
              {/* Project Image */}
              <div className="project-img-wrapper">
                <img src={project.img} alt={project.title} className="project-img" />
                <div className="img-overlay-darken"></div>
              </div>

              {/* Overlay Content (Hover করলে আসবে) */}
              <div className="project-overlay">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                
                {/* Tech Stack Tags */}
                <div className="tech-stack">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>

                {/* Links Icons */}
                <div className="project-links">
                  <a href={project.gitLink} target="_blank" rel="noopener noreferrer" className="link-icon" aria-label="GitHub Repository">
                    <FaGithub />
                  </a>
                  {/* কন্ডিশনাল রেন্ডারিং: যদি liveLink থাকে, তবেই দেখাবে */}
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="link-icon" aria-label="Live Project">
                      <FaExternalLinkAlt />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </Tilt>
        ))}
      </div>

    </section>
  );
};

export default Portfolio;
