import React, { useState } from 'react';
import './Navbar.css';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: 'home' },
    { name: 'About', href: 'about' },
    { name: 'Education', href: 'education' },
    { name: 'Training', href: 'training' },
    { name: 'Portfolio', href: 'portfolio' },
    { name: 'Skills', href: 'skills' },
    { name: 'Content Gallery', href: 'gallery' },
    { name: 'Volunteer', href: 'volunteer' },
    { name: 'Extra Curricular', href: 'extra-curricular' },
    { name: 'Work Experience', href: 'experience' },
    { name: 'Achievement', href: 'achievement' },
    { name: 'Contact', href: 'contact' },
  ];

  const closeMenu = () => {
    setIsOpen(false);
  };

  const handleNavClick = (e, id) => {
    e.preventDefault();

    closeMenu();

    const target = document.getElementById(id);

    if (target) {
      setTimeout(() => {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
    }
  };

  return (
    <>
      {/* =========================
          NAVBAR
      ========================== */}
      <nav className="navbar">
        <div className="nav-left">
          <a
            href="#home"
            className="logo"
            onClick={(e) => handleNavClick(e, 'home')}
          >
            Shaikat<span>Zaman</span>
          </a>

          <a
            href="#hire"
            className="hire-btn"
            onClick={(e) => handleNavClick(e, 'hire')}
          >
            <span>Hire Me</span>
            <span className="hire-arrow">↗</span>
          </a>
        </div>

        <button
          type="button"
          className={`menu-icon ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* =========================
          SIDEBAR MENU
      ========================== */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeMenu}
            />

            {/* Sidebar */}
            <motion.aside
              className="menu-sidebar"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Header */}
              <div className="sidebar-header">
                <span>INDEX</span>
                <span>12 SECTIONS</span>
              </div>

              {/* Links */}
              <ul className="sidebar-links">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{
                      opacity: 0,
                      x: 35,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    exit={{
                      opacity: 0,
                      x: 20,
                    }}
                    transition={{
                      delay: 0.08 + index * 0.045,
                      duration: 0.4,
                      ease: 'easeOut',
                    }}
                  >
                    <a
                      href={`#${link.href}`}
                      onClick={(e) =>
                        handleNavClick(e, link.href)
                      }
                    >
                      <span className="sidebar-index">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="sidebar-name">
                        {link.name}
                      </span>

                      <span className="sidebar-arrow">
                        ↗
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Footer */}
              <div className="sidebar-footer">
                <span>SHAIKAT ZAMAN SHIPON</span>
                <span>© 2026</span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;