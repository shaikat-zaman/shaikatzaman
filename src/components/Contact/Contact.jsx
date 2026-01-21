import React from 'react';
import './Contact.css';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { FaFacebookF, FaFacebookSquare, FaYoutube, FaLinkedinIn, FaGithub, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {

  const socials = [
    { name: 'Email', icon: <FaEnvelope />, link: 'mailto:info.shaikatzaman@gmail.com', color: '#ea4335' },
    { name: 'LinkedIn', icon: <FaLinkedinIn />, link: 'https://www.linkedin.com/in/shaikatzamanshipon/', color: '#0077b5' },
    { name: 'GitHub', icon: <FaGithub />, link: 'https://github.com/shaikat-zaman', color: '#fff' },
    { name: 'YouTube', icon: <FaYoutube />, link: 'https://www.youtube.com/@factsofshaikatzaman/featured', color: '#ff0000' },
    { name: 'Facebook', icon: <FaFacebookF />, link: 'https://www.facebook.com/shaikatzamanshipon?mibextid=ZbWKwL', color: '#1877f2' },
    { name: 'FB Page', icon: <FaFacebookSquare />, link: 'https://www.facebook.com/factsofShaikatzaman?mibextid=ZbWKwL', color: '#1877f2' },
  ];

  return (
    <section className="contact-container" id="contact">
      <div className="contact-glow"></div>

      {/* Header */}
      <motion.div 
        className="contact-header"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="contact-title">Get In Touch</h2>
      </motion.div>

      <div className="contact-wrapper">
        
        {/* Left Side: Form CTA & Socials */}
        <motion.div 
          className="contact-info-section"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Google Form CTA */}
          <div className="form-card">
            <p className="form-text">
              Please fill out the form to suit your needs, and I'll reach out to you shortly.
            </p>
            <a 
              href="https://forms.gle/PQfqZrFHEK1Lf2ic7" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="form-btn"
            >
              Fill Out Form 📝
            </a>
          </div>

          {/* Social Links Grid */}
          <div className="social-grid">
            {socials.map((social, index) => (
              <Tilt key={index} tiltMaxAngleX={15} tiltMaxAngleY={15} scale={1.1}>
                <a 
                  href={social.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-card"
                  style={{ '--color': social.color }}
                >
                  <div className="social-icon">{social.icon}</div>
                  <span className="social-name">{social.name}</span>
                </a>
              </Tilt>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Map & Address */}
        <motion.div 
          className="map-section"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Address Box */}
          <div className="address-box">
            <div className="address-icon"><FaMapMarkerAlt /></div>
            <div className="address-text">
              <h4>Location</h4>
              <p>Daffodil Smart City, Savar, Dhaka, Bangladesh.</p>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="map-frame-container">
            <iframe 
              className="google-map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3648.3582572745776!2d90.3179589760714!3d23.876913584000306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c23dd12bbc75%3A0x313d214552eabe56!2sDaffodil%20Smart%20City!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd" 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;