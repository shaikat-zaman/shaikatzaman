import React, { useState, useEffect } from 'react';
import './About.css';
import { motion, AnimatePresence } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

// ⚠️ ১ থেকে ১১ পর্যন্ত ছবি ইমপোর্ট করা হলো
import img1 from '../../assets/about/s1.jpg'; 
import img2 from '../../assets/about/s2.jpg';
import img3 from '../../assets/about/s3.jpg';
import img4 from '../../assets/about/s4.jpg';
import img5 from '../../assets/about/s5.jpg';
import img6 from '../../assets/about/s6.jpg';
import img7 from '../../assets/about/s7.jpg';
// img8 মিসিং ছিল, তাই বাদ রাখা হয়েছে (তোমার কোড অনুযায়ী)
import img9 from '../../assets/about/s9.jpg';
import img10 from '../../assets/about/s10.jpg';
import img11 from '../../assets/about/s11.jpg';

const About = () => {
  // ইমেজের লিস্ট
  const images = [
    img1, img2, img3, img4, img5, 
    img6, img7, img9, img10, img11
  ]; 
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // অটোমেটিক স্লাইডার লজিক (প্রতি ৩ সেকেন্ডে বদলাবে)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // 3000ms = 3 seconds

    return () => clearInterval(interval); // ক্লিনআপ
  }, [images.length]);


  return (
    <section className="about-container" id="about">
      <div className="about-bg-glow"></div>

      <div className="about-content-wrapper">
        
        {/* Left Side: Text Content */}
        <motion.div 
          className="about-text-section"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="about-badge">Who I Am</div>
          
          

          <div className="about-description">
            <p>
              I’m <span className="highlight-text">Md. Shaikat Zaman Shipon</span>, a Computer Science & Engineering student driven by curiosity, creativity, and a deep passion for technology. I enjoy exploring how ideas turn into intelligent systems and how code can shape meaningful digital experiences.
            </p>
            <p>
              I’m also the creator of{' '}
              {/* 👇 এখানে লিংক যুক্ত করা হয়েছে 👇 */}
              <a 
                href="https://www.youtube.com/@factsofshaikatzaman" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="highlight-secondary"
                style={{ textDecoration: 'none', cursor: 'pointer' }}
              >
                “Facts of Shaikat Zaman”
              </a>
              , a platform where I share tech-based insights, creative experiments, and thought-provoking content. Through this journey, I aim to make technology more engaging, relatable, and impactful for everyone.
            </p>
            <p>
              My interests revolve around <span className="highlight-text">software development</span>, intelligent systems, databases, automation, and modern web technologies. I love building projects, experimenting with new tools, and pushing my limits to learn something new every day.
            </p>
            <p>
              I believe technology is not just about writing code—it’s about problem-solving, innovation, and creativity. With a growth mindset and a passion for continuous learning, I’m shaping my path toward creating smart, <span className="highlight-secondary">future-ready digital solutions</span>. This journey is fueled by imagination, persistence, and the excitement of building what’s next.
            </p>
          </div>
        </motion.div>

        {/* Right Side: Auto Sliding Image */}
        <motion.div 
          className="about-image-section"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* 3D Tilt Effect on the image frame */}
          <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} perspective={1000} scale={1.02}>
            <div className="image-frame">
              <div className="slider-container">
                <AnimatePresence mode='wait'>
                  <motion.img 
                    key={currentImageIndex} 
                    src={images[currentImageIndex]}
                    alt="Shaikat Zaman"
                    className="slider-image"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                  />
                </AnimatePresence>
              </div>
            </div>
          </Tilt>
        </motion.div>

      </div>
    </section>
  );
};

export default About;