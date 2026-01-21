import React from 'react';
import './ContentGallery.css';
import { motion } from 'framer-motion';
import { FaYoutube, FaPlayCircle } from 'react-icons/fa';
import Tilt from 'react-parallax-tilt';

const ContentGallery = () => {
  
  // তোমার দেওয়া ভিডিওগুলোর ID লিস্ট
  const videoIds = [
    "88sg7AhQ4Dk", // Video 1
    "4oKhbcrMrYg", // Video 2
    "XfnzifQTcoI", // Video 3
    "85-hio3PfY8", // Video 4
    "tgE5mQlldSk", // Video 6 (ডুপ্লিকেট বাদ দিয়ে)
    "_JD7ItJ9M5A", // Video 7
    "Zzj4FuR2njo"  // Video 8
  ];

  return (
    <section className="gallery-container" id="gallery">
      
      {/* Title */}
      <motion.h2 
        className="gallery-title"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        My Content Gallery 🎥
      </motion.h2>

      {/* Video Grid */}
      <div className="video-grid">
        {videoIds.map((id, index) => (
          <Tilt key={index} tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2000}>
            <motion.div 
              className="video-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <iframe
                className="video-frame"
                src={`https://www.youtube.com/embed/${id}`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </motion.div>
          </Tilt>
        ))}
      </div>

      {/* Footer Link Section */}
      <motion.div 
        className="see-more-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="see-more-text">Want to see more tech experiments & insights?</p>
        <a 
          href="https://www.youtube.com/c/factsofshaikatzaman" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="youtube-btn"
        >
          <FaYoutube size={24} />
          Visit My Channel
        </a>
      </motion.div>

    </section>
  );
};

export default ContentGallery;