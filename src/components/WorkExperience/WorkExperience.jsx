import React from 'react';
import './WorkExperience.css';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

// ⚠️ তোমার ছবিগুলো এখানে ইমপোর্ট করো (folder: src/assets/work/)
// ছবিগুলোর নাম w1.jpg, w2.jpg, w3.jpg অথবা তোমার ফাইলের নাম অনুযায়ী দাও
import w1 from '../../assets/work/w1.jpg'; // Oraimo Image
import w2 from '../../assets/work/w2.jpg'; // Daraz Image
import w3 from '../../assets/work/w3.png'; // Ajker Deal Image

const WorkExperience = () => {
  
  const workData = [
    {
      id: 1,
      role: "Campus Ambassador",
      company: "Oraimo Bangladesh",
      image: w1
    },
    {
      id: 2,
      role: "Former Seller Merchant",
      company: "Daraz Bangladesh",
      image: w2
    },
    {
      id: 3,
      role: "Former Seller Merchant",
      company: "Ajker Deal",
      image: w3
    }
  ];

  return (
    <section className="work-container" id="experience">
      <div className="work-bg-glow"></div>

      {/* Header */}
      <motion.div 
        className="work-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="work-title">Work Experience</h2>
      </motion.div>

      {/* Experience Grid */}
      <div className="work-grid">
        {workData.map((item, index) => (
          <Tilt key={item.id} tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={1000}>
            <motion.div 
              className="work-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="work-img-box">
                <img src={item.image} alt={item.company} className="work-img" />
              </div>
              
              <h3 className="work-role">{item.role}</h3>
              <span className="work-company">{item.company}</span>
            </motion.div>
          </Tilt>
        ))}
      </div>

    </section>
  );
};

export default WorkExperience;