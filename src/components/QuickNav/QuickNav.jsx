import React, { useState } from 'react';
import './QuickNav.css';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHome, FaUser, FaTools, FaGraduationCap, FaBriefcase, FaEnvelope } from 'react-icons/fa';

const QuickNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { name: 'Home', icon: <FaHome />, link: '#home' },
    { name: 'About', icon: <FaUser />, link: '#about' },
    { name: 'Skills', icon: <FaTools />, link: '#skills' },
    { name: 'Education', icon: <FaGraduationCap />, link: '#education' },
    { name: 'Portfolio', icon: <FaBriefcase />, link: '#portfolio' },
    { name: 'Contact', icon: <FaEnvelope />, link: '#contact' },
  ];

  return (
    <div 
      className="quick-spinner-wrapper"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onClick={toggleMenu} // মোবাইলের জন্য ট্যাপ
    >
      {/* 3D Animated Spinner */}
      <div className="spinner-3d">
        <div className="ring ring-outer"></div>
        <div className="ring ring-inner"></div>
        <div className="core-dot"></div>
      </div>

      {/* Menu Links */}
      <AnimatePresence>
        {isOpen && (
          <div className="nav-list">
            {menuItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                className="nav-item"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.05 }}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.name}</span>
              </motion.a>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuickNav;