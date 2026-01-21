import React from 'react';
import './Achievement.css';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { FaTrophy, FaMedal, FaUniversity, FaMicroscope, FaPenNib, FaStar } from 'react-icons/fa';

const Achievement = () => {
  
  const achievements = [
    {
      id: 1,
      title: "Government Scholarship",
      tag: "Class Five | Upazila Level",
      desc: "Secured the 2nd Position at the Upazila level in Class Five and was awarded a Government Scholarship for academic excellence.",
      icon: <FaMedal />
    },
    {
      id: 2,
      title: "National Biology Festival 2021",
      tag: "Regional Phase | 2nd Position",
      desc: "Secured the 2nd Position in the regional phase of the National Biology Festival 2021 organized by Higgsino Science Society.",
      icon: <FaMicroscope />
    },
    {
      id: 3,
      title: "District Science Fair",
      tag: "1st Place",
      desc: "Attained 1st Place in the district-level science fair, showcasing innovative scientific projects and problem-solving skills.",
      icon: <FaTrophy />
    },
    {
      id: 4,
      title: "Consistent Academic Excellence",
      tag: "PSC to University",
      desc: "Alhamdulillah, currently studying in university after maintaining satisfactory results throughout PSC, JSC, SSC, and HSC.",
      icon: <FaUniversity />
    },
    {
      id: 5,
      title: "Debate & Essay Competitions",
      tag: "1st Place | Multiple Events",
      desc: "Achieved 1st Place in various classes for Essay Writing and Debate Competitions, demonstrating strong communication skills.",
      icon: <FaPenNib />
    },
    {
      id: 6,
      title: "Primary School Scholarship",
      tag: "Kindergarten Association",
      desc: "Awarded scholarships in primary school for achieving outstanding marks in Kindergarten Association exams.",
      icon: <FaStar />
    }
  ];

  return (
    <section className="achievement-container" id="achievement">
      <div className="achieve-bg-glow"></div>

      {/* Header */}
      <motion.div 
        className="achieve-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="achieve-title">Academic Achievements</h2>
      </motion.div>

      {/* Grid */}
      <div className="achieve-grid">
        {achievements.map((item, index) => (
          <Tilt key={item.id} tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={1000}>
            <motion.div 
              className="achieve-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="achieve-icon">
                {item.icon}
              </div>
              
              <span className="achieve-tag">{item.tag}</span>
              
              <div className="achieve-info">
                <h3>{item.title}</h3>
                <p className="achieve-desc">{item.desc}</p>
              </div>
            </motion.div>
          </Tilt>
        ))}
      </div>

    </section>
  );
};

export default Achievement;