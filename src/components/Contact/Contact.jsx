import React, { useLayoutEffect, useRef } from 'react';
import './Contact.css';

import {
  FaFacebookF,
  FaFacebookSquare,
  FaYoutube,
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaMapMarkerAlt,
} from 'react-icons/fa';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);

  const socials = [
    {
      name: 'Email',
      icon: <FaEnvelope />,
      link: 'mailto:info.shaikatzaman@gmail.com',
      color: '#ea4335',
    },
    {
      name: 'LinkedIn',
      icon: <FaLinkedinIn />,
      link: 'https://www.linkedin.com/in/shaikatzamanshipon/',
      color: '#0077b5',
    },
    {
      name: 'GitHub',
      icon: <FaGithub />,
      link: 'https://github.com/shaikat-zaman',
      color: '#171717',
    },
    {
      name: 'YouTube',
      icon: <FaYoutube />,
      link: 'https://www.youtube.com/@factsofshaikatzaman/featured',
      color: '#ff0000',
    },
    {
      name: 'Facebook',
      icon: <FaFacebookF />,
      link: 'https://www.facebook.com/shaikatzamanshipon?mibextid=ZbWKwL',
      color: '#1877f2',
    },
    {
      name: 'FB Page',
      icon: <FaFacebookSquare />,
      link: 'https://www.facebook.com/factsofShaikatzaman?mibextid=ZbWKwL',
      color: '#1877f2',
    },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Background watermark
      gsap.from('.contact-watermark', {
        x: -130,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      // Kicker
      gsap.from('.contact-kicker', {
        y: 35,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-header',
          start: 'top 82%',
          once: true,
        },
      });

      // Title
      gsap.from('.contact-title-line', {
        y: 105,
        opacity: 0,
        rotateX: -65,
        stagger: 0.1,
        duration: 1.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.contact-header',
          start: 'top 82%',
          once: true,
        },
      });

      // Header text
      gsap.from('.contact-header-copy', {
        y: 35,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-header',
          start: 'top 75%',
          once: true,
        },
      });

      // Left section
      gsap.from('.contact-left', {
        x: -90,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.contact-wrapper',
          start: 'top 82%',
          once: true,
        },
      });

      // Right section
      gsap.from('.contact-right', {
        x: 90,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.contact-wrapper',
          start: 'top 82%',
          once: true,
        },
      });

      // Form card
      gsap.from('.form-card', {
        y: 55,
        opacity: 0,
        scale: 0.96,
        duration: 0.9,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.form-card',
          start: 'top 85%',
          once: true,
        },
      });

      // Social cards
      gsap.from('.social-card', {
        y: 55,
        opacity: 0,
        scale: 0.92,
        stagger: 0.09,
        duration: 0.8,
        ease: 'back.out(1.3)',
        scrollTrigger: {
          trigger: '.social-grid',
          start: 'top 84%',
          once: true,
        },
      });

      // Address
      gsap.from('.address-box', {
        y: 45,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.address-box',
          start: 'top 86%',
          once: true,
        },
      });

      // Map
      gsap.from('.map-frame-container', {
        y: 65,
        opacity: 0,
        scale: 0.96,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.map-frame-container',
          start: 'top 88%',
          once: true,
        },
      });

      // Footer progress
      gsap.from('.contact-progress-fill', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-progress',
          start: 'top 90%',
          once: true,
        },
      });

      // Side word parallax
      gsap.to('.contact-side-word', {
        yPercent: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      // Map decoration parallax
      gsap.to('.contact-map-orbit', {
        y: -30,
        rotation: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: '.contact-right',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="contact-container"
      id="contact"
    >
      {/* Editorial Background */}
      <div className="contact-watermark">
        CONTACT
      </div>

      <div className="contact-side-number">
        08
      </div>

      <div className="contact-side-word">
        LET'S
        <br />
        CONNECT
      </div>

      <div className="contact-top-rule"></div>

      {/* Header */}
      <header className="contact-header">
        <div className="contact-kicker">
          CONTACT / AVAILABILITY / CONNECTION
        </div>

        <h2 className="contact-title">
          <span className="contact-title-line">
            Let's Get
          </span>

          <span className="contact-title-line contact-title-outline">
            In Touch.
          </span>
        </h2>

        <p className="contact-header-copy">
          Have a project, collaboration, creative idea or simply
          want to connect? Drop me a message through the form or
          reach me directly through any of the platforms below.
        </p>
      </header>

      {/* Main */}
      <div className="contact-wrapper">

        {/* LEFT */}
        <div className="contact-left">

          {/* Form CTA */}
          <div className="form-card">
            <div className="form-card-top">
              <span>01 / DIRECT MESSAGE</span>

              <span className="contact-external-arrow">
                ↗
              </span>
            </div>

            <h3>
              Tell me what
              <br />
              you're building.
            </h3>

            <p className="form-text">
              Please fill out the form to suit your needs, and
              I'll reach out to you shortly.
            </p>

            <a
              href="https://forms.gle/PQfqZrFHEK1Lf2ic7"
              target="_blank"
              rel="noopener noreferrer"
              className="form-btn"
            >
              <span>Fill Out Form</span>

              <span className="form-btn-arrow">
                ↗
              </span>
            </a>
          </div>

          {/* Socials */}
          <div className="social-heading">
            <span>02 / FIND ME ONLINE</span>
          </div>

          <div className="social-grid">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card"
                style={{
                  '--social-color': social.color,
                }}
              >
                <div className="social-icon">
                  {social.icon}
                </div>

                <div className="social-card-bottom">
                  <span className="social-name">
                    {social.name}
                  </span>

                  <span className="social-arrow">
                    ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="contact-right">

          <div className="location-label">
            <span>03 / CURRENT LOCATION</span>
          </div>

          {/* Address */}
          <div className="address-box">

            <div className="address-icon">
              <FaMapMarkerAlt />
            </div>

            <div className="address-text">
              <span>BASED IN</span>

              <h4>
                Dhaka, Bangladesh
              </h4>

              <p>
                Daffodil Smart City, Savar,
                <br />
                Dhaka, Bangladesh.
              </p>
            </div>

            <div className="address-arrow">
              ↗
            </div>
          </div>

          {/* Map */}
          <div className="map-frame-container">

            <div className="map-label">
              MAP / DHAKA
            </div>

            <div className="contact-map-orbit"></div>

            <iframe
              className="google-map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3648.3582572745776!2d90.3179589760714!3d23.876913584000306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c23dd12bbc75%3A0x313d214552eabe56!2sDaffodil%20Smart%20City!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd"
              title="Daffodil Smart City Map"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="contact-bottom">

        <div className="contact-progress">
          <div className="contact-progress-fill"></div>
        </div>

        <div className="contact-footer-row">
          <span>
            OPEN FOR OPPORTUNITIES
          </span>

          <span>
            LET'S CREATE SOMETHING MEANINGFUL.
          </span>

          <span>
            © 2026
          </span>
        </div>
      </div>
    </section>
  );
};

export default Contact;