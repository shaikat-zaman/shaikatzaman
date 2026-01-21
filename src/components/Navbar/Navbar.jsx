import React, { useState } from 'react';
import './Navbar.css';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Training', href: '#training' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Skills', href: '#skills' },
    { name: 'Content Gallery', href: '#gallery' },
    { name: 'Volunteer', href: '#volunteer' },
    { name: 'Extra Curricular', href: '#extra-curricular' },
    { name: 'Work Experience', href: '#experience' },
    { name: 'Achievement', href: '#achievement' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Navbar */}
     <nav className="navbar">
  <div className="nav-left">
    <a href="#home" className="logo">
  Shaikat<span>Zaman</span>
</a>


    {/* Hire Me Button */}
    <a href="#hire" className="hire-btn">
      Hire Me
    </a>
  </div>

  
        <div className="menu-icon" onClick={toggleMenu}>
          <FaBars />
        </div>
      </nav>

      {/* Smart Slide-in Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Background dim (click to close) */}
            <motion.div
              className="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
            />

            {/* Sidebar */}
            <motion.aside
              className="menu-sidebar"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
              {/* Close Button */}
              <button className="close-btn" onClick={toggleMenu}>
                <FaTimes />
              </button>

              <ul className="sidebar-links">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <a href={link.href} onClick={toggleMenu}>
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
