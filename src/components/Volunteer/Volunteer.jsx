import React from 'react';
import './Volunteer.css';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { FaBusAlt, FaSmokingBan, FaHandHoldingHeart } from 'react-icons/fa';
import { BiDonateBlood } from 'react-icons/bi'; // ব্লাড ডোনেশনের জন্য আইকন ইমপোর্ট করা হলো

const Volunteer = () => {
  
  const volunteerData = [
    {
      id: 1,
      role: "Organising Committee Member",
      event: "Annual Educational Tour",
      organization: "Sherwood Int. Pvt. School & College",
      icon: <FaBusAlt />
    },
    {
      id: 2,
      role: "Publicity & Publications Editor",
      event: "Anti Smoking Organization",
      organization: "Bogura",
      icon: <FaSmokingBan />
    },
    {
      id: 3,
      role: "Publicity & Publications Editor",
      event: "Hand for Humanitarian Help",
      organization: "Sherwood Int. Pvt. School & College",
      icon: <FaHandHoldingHeart />
    },
    {
      id: 4,
      role: "Executive Member",
      event: "Blood donation Service",
      organization: "Tmss Public School And College", // নতুন এন্ট্রি
      icon: <BiDonateBlood />
    }
  ];

  return (
    <section className="volunteer-container" id="volunteer">
      
      {/* Background Blobs */}
      <div className="vol-blob vol-blob-1"></div>
      <div className="vol-blob vol-blob-2"></div>

      {/* Header Section */}
      <motion.div 
        className="volunteer-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="volunteer-title">Voluntary Works</h2>
        <p className="volunteer-desc">
          I strive to engage with various volunteer clubs at the university since my arrival, alongside my studies. I make efforts to allocate whatever time I can manage to assist and collaborate with people, participating in various social activities, all aimed at helping and maintaining the well-being of others.
        </p>
      </motion.div>

      {/* Grid Section */}
      <div className="vol-grid">
        {volunteerData.map((item, index) => (
          <Tilt key={item.id} tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02} transitionSpeed={1000}>
            <motion.div 
              className="vol-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="vol-icon-box">
                {item.icon}
              </div>
              
              <h3 className="vol-role">{item.role}</h3>
              
              {/* Event Name styling */}
              <span style={{color: '#cbd5e1', marginBottom: '8px', fontSize: '0.9rem'}}>
                {item.event}
              </span>

              <h4 className="vol-org">{item.organization}</h4>
              
              <div className="vol-line"></div>
            </motion.div>
          </Tilt>
        ))}
      </div>

    </section>
  );
};

export default Volunteer;