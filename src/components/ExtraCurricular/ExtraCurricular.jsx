import React from 'react';
import './ExtraCurricular.css';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

// ⚠️ তোমার ছবিগুলো এখানে ইমপোর্ট করো (e1.jpg, e2.jpg...)
import e1 from '../../assets/extra/e1.png';
import e2 from '../../assets/extra/e2.png';
import e3 from '../../assets/extra/e3.png';
import e4 from '../../assets/extra/e4.png';
import e5 from '../../assets/extra/e5.png';
import e6 from '../../assets/extra/e6.png';
import e7 from '../../assets/extra/e7.png';
import e8 from '../../assets/extra/e8.png';
import e9 from '../../assets/extra/e9.png';
import e10 from '../../assets/extra/e10.png';

const ExtraCurricular = () => {
  
  // ছবির লিস্ট
  const images = [
  e1, e2, e3, e4, e5,
  e6, e7, e8, e9, e10
];
 // e4, e5... এখানে যোগ করো

  return (
    <section className="extra-container" id="extra-curricular">
      
      {/* Background Shapes */}
      <div className="extra-circle circle-1"></div>
      <div className="extra-circle circle-2"></div>

      {/* Header & Text Content */}
      <motion.div 
        className="extra-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="extra-title">Extra Curricular Activities</h2>
        
        <div className="extra-text-card">
          <p>
            I have been participating in various types of extracurricular activities since my primary school days, alongside my studies, such as <span style={{color: '#fbbf24', fontWeight: 'bold'}}>dramas, singing, and cultural events</span>. In addition, I have achieved recognition in various competitions like essay competitions, debate competitions, and active participation in contests.
          </p>
          <p>
            My keen interest was in participating in <span style={{color: '#f472b6', fontWeight: 'bold'}}>Science Fairs</span>; I have participated several times, starting from the district level to the divisional level with my team, and have achieved recognition. I feel enthusiastic about engaging in any extracurricular activity, including sports.
          </p>
          <p>
            I actively participate in various events during school and college annual functions. I believe it's crucial for every student to engage in various extracurricular activities alongside their studies, as it enhances their <span style={{color: '#fbbf24', fontWeight: 'bold'}}>leadership skills</span> and improves communication skills. Due to my active participation, my leadership skills have significantly improved.
          </p>
        </div>
      </motion.div>

      {/* Image Gallery */}
      <div className="extra-gallery">
        {images.map((img, index) => (
          <motion.div 
            key={index}
            className="gallery-item"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <img src={img} alt={`Activity ${index + 1}`} className="gallery-img" />
            
            {/* Optional Hover Overlay */}
            <div className="img-overlay">
              <span style={{color: 'white', fontSize: '0.9rem'}}>Activity Highlight</span>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default ExtraCurricular;