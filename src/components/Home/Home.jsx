import React from 'react';
import './Home.css';
import Tilt from 'react-parallax-tilt';
import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import MyPic from '../../assets/Mypic/My.jpg';
// 👇 QuickNav ইমপোর্ট
import QuickNav from '../QuickNav/QuickNav'; 

const Home = () => {
  return (
    <section className="home-container" id="home">
      {/* Subtle Minimalist Spotlight Instead of Grid */}
      <div className="spotlight"></div>

      <div className="home-content">
        
        {/* Left Side: Text Section */}
        <div className="text-box">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="status-badge"
          >
            <span className="pulse-dot"></span> Available for new projects
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Shaikat Zaman<br/> <span className="text-metallic">Shipon</span>
          </motion.h1>

          <motion.div 
            className="description-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p className="subtitle">Crafting digital experiences through</p>
            <div className="typewriter-box">
              <Typewriter
                words={['Frontend Development', 'Interactive UI/UX', 'React & Motion', 'Minimalist Design']}
                loop={0}
                cursor
                cursorStyle='|'
                typeSpeed={60}
                deleteSpeed={40}
                delaySpeed={2000}
              />
            </div>
          </motion.div>

          <motion.div 
            className="action-area"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <QuickNav />
          </motion.div>
        </div>

        {/* Right Side: Sleek Matte 3D Card */}
        <div className="image-box">
          <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} perspective={1000} scale={1.02} transitionSpeed={2000}>
            <motion.div 
              className="profile-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="card-inner">
                <div className="image-wrapper">
                  <img 
                    src={MyPic} 
                    alt="Profile" 
                    className="profile-img" 
                  />
                </div>
                <div className="card-info">
                  <h3>Creative Technologist</h3>
                  <p>Ashulia, Dhaka</p>
                </div>
              </div>
            </motion.div>
          </Tilt>
        </div>

      </div>
    </section>
  );
};

export default Home;
