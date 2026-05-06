import React, { useState, useEffect } from 'react';
import './About.css';
import { motion, AnimatePresence } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

// ⚠️ তোমার ইমপোর্ট করা ছবিগুলো
import img1 from '../../assets/about/s1.jpg'; 
import img2 from '../../assets/about/s2.jpg';
import img3 from '../../assets/about/s3.jpg';
import img4 from '../../assets/about/s4.jpg';
import img5 from '../../assets/about/s5.jpg';
import img6 from '../../assets/about/s6.jpg';
import img7 from '../../assets/about/s7.jpg';
import img9 from '../../assets/about/s9.jpg';
import img10 from '../../assets/about/s10.jpg';
import img11 from '../../assets/about/s11.jpg';

const About = () => {
  const images = [
    img1, img2, img3, img4, img5, 
    img6, img7, img9, img10, img11
  ]; 
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto Slider Logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3500); // 3.5 seconds for a smoother viewing experience

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="about-container" id="about">
      {/* Background ambient glows matching the Home page */}
      <div className="about-glow glow-left"></div>
      <div className="about-glow glow-right"></div>

      <div className="about-content-wrapper">
        
        {/* ===== LEFT SIDE: TEXT CONTENT ===== */}
        <motion.div 
          className="about-text-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Eyebrow Badge */}
          <div className="about-badge-wrapper">
            <span className="pulse-dot"></span>
            <span className="about-badge-text">Who I Am</span>
          </div>
          
          <h2 className="about-title">
            Designing the <span className="text-gradient">Future</span>
          </h2>

          <div className="about-description">
            <p>
              I’m <span className="highlight-text">Md. Shaikat Zaman Shipon</span>, a Computer Science & Engineering student driven by curiosity, creativity, and a deep passion for technology. I enjoy exploring how ideas turn into intelligent systems and how code can shape meaningful digital experiences.
            </p>
            <p>
              I’m also the creator of{' '}
              <a 
                href="https://www.youtube.com/@factsofshaikatzaman" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="youtube-link"
              >
                “Facts of Shaikat Zaman”
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              </a>
              , a platform where I share tech-based insights, creative experiments, and thought-provoking content. Through this journey, I aim to make technology more engaging, relatable, and impactful.
            </p>
            <p>
              My interests revolve around <span className="highlight-gold">software development</span>, intelligent systems, automation, and modern web technologies. I believe technology is not just about writing code—it’s about problem-solving, innovation, and shaping <span className="highlight-text">future-ready digital solutions</span>.
            </p>
          </div>

          {/* Mini Tech Stack / Focus Areas */}
          <div className="focus-areas">
            {['Problem Solving', 'Intelligent Systems', 'Modern Web', 'Automation'].map((skill, index) => (
              <span key={index} className="focus-chip">{skill}</span>
            ))}
          </div>
        </motion.div>

        {/* ===== RIGHT SIDE: IMAGE SLIDER ===== */}
        <motion.div 
          className="about-image-section"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} perspective={1000} scale={1.02} glareEnable={true} glareMaxOpacity={0.1} glareColor="#ff6d3a">
            <div className="about-image-card">
              
              {/* Card Window Header (Mac Style) */}
              <div className="card-top-bar">
                <span className="bar-dot red"></span>
                <span className="bar-dot yellow"></span>
                <span className="bar-dot green"></span>
                <span className="bar-label">shipon_gallery.exe</span>
              </div>

              {/* Slider Container */}
              <div className="slider-wrapper">
                <AnimatePresence mode='wait'>
                  <motion.img 
                    key={currentImageIndex} 
                    src={images[currentImageIndex]}
                    alt={`Shaikat Zaman - ${currentImageIndex + 1}`}
                    className="slider-img"
                    initial={{ opacity: 0, scale: 1.05, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
                    transition={{ duration: 0.4 }}
                  />
                </AnimatePresence>
                
                {/* Decorative UI overlay */}
                <div className="slider-overlay"></div>
              </div>

              {/* Slider Dots Indicator */}
              <div className="slider-indicators">
                {images.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`indicator-dot ${idx === currentImageIndex ? 'active' : ''}`}
                    onClick={() => setCurrentImageIndex(idx)}
                  />
                ))}
              </div>

            </div>
          </Tilt>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
