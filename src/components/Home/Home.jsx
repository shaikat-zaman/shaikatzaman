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
      {/* Background Elements */}
      <div className="bg-grid"></div>
      <div className="glow-orb"></div>

      <div className="home-content">
        
        {/* Left Side: Text Section */}
        <div className="text-box">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="welcome-badge"
          >
           Explore my digital Realm
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Shaikat Zaman Shipon
          </motion.h1>

          <motion.div 
            className="description-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span>I am a </span>
            <span className="typewriter-span">
              <Typewriter
                words={['React Developer', 'Vibe Coder', 'Prompt Engineer','UI/UX Designer']}
                loop={0}
                cursor
                cursorStyle='_'
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </motion.div>

          {/* 👇 Explore Button ডিলিট করে এখানে Spinner বসানো হলো 👇 */}
          <div className="spinner-wrapper-home">
             <QuickNav />
          </div>

        </div>

        {/* Right Side: 3D Card */}
        <div className="image-box">
          <Tilt tiltMaxAngleX={15} tiltMaxAngleY={15} perspective={1000} scale={1.05}>
            <motion.div 
              className="card-3d"
              initial={{ opacity: 0, rotateY: 90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="card-content">
                <div className="img-frame">
                  <img 
                    src={MyPic} 
                    alt="Profile" 
                    className="card-img" 
                  />
                </div>
                <h3 style={{color: 'white', fontSize: '1.5rem', marginTop: '20px'}}>Creative Technologist
</h3>
                <p style={{color: '#94a3b8'}}>Building user centered experiences</p>
              </div>
            </motion.div>
          </Tilt>
        </div>

      </div>
    </section>
  );
};

export default Home;