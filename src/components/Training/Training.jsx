import React, { useLayoutEffect, useRef } from 'react';
import './Training.css';

import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

import {
  FaDatabase,
  FaYoutube,
  FaNewspaper,
  FaShieldAlt,
  FaHeartbeat,
  FaBullhorn,
  FaPalette,
  FaChartLine,
} from 'react-icons/fa';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Training = () => {
  const sectionRef = useRef(null);

  const certificates = [
    {
      id: 1,
      number: '01',
      title: 'Data Science & Machine Learning',
      issuer: 'Skills Jobs',
      icon: <FaDatabase />,
    },
    {
      id: 2,
      number: '02',
      title: 'YouTubing & Content Creation',
      issuer: '10 Minute School & a2i',
      icon: <FaYoutube />,
    },
    {
      id: 3,
      number: '03',
      title: 'Digital Journalism',
      issuer: 'Reuters & Meta',
      icon: <FaNewspaper />,
    },
    {
      id: 4,
      number: '04',
      title: 'Digital Security Essentials',
      issuer:
        'Digital Security Agency, Govt. of Bangladesh',
      icon: <FaShieldAlt />,
    },
    {
      id: 5,
      number: '05',
      title: 'Covid-19 Awareness & Prevention',
      issuer: 'BRAC & a2i',
      icon: <FaHeartbeat />,
    },
    {
      id: 6,
      number: '06',
      title: 'Digital Marketing: Campaign Planning',
      issuer: '10 Minute School & a2i',
      icon: <FaBullhorn />,
    },
    {
      id: 7,
      number: '07',
      title: 'Graphics Design',
      issuer: 'Pentanik IT',
      icon: <FaPalette />,
    },
    {
      id: 8,
      number: '08',
      title: 'Google Analytics',
      issuer: '10 Minute School & a2i',
      icon: <FaChartLine />,
    },
  ];

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      /* ===================================================
         HEADER REVEAL
      ================================================== */

      gsap.fromTo(
        '.training-header',
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.training-header',
            start: 'top 82%',
            once: true,
          },
        }
      );

      /* ===================================================
         WATERMARK PARALLAX
      ================================================== */

      gsap.to(
        '.training-watermark',
        {
          xPercent: -9,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );

      /* ===================================================
         CARD REVEAL
      ================================================== */

      const cards =
        section.querySelectorAll(
          '.training-card'
        );

      cards.forEach((card, index) => {
        const direction =
          index % 2 === 0 ? -50 : 50;

        gsap.fromTo(
          card,
          {
            x: direction,
            y: 55,
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power4.out',
            delay: index * 0.08,
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      /* ===================================================
         ICON REVEAL
      ================================================== */

      const icons =
        section.querySelectorAll(
          '.training-icon'
        );

      icons.forEach((icon, index) => {
        gsap.fromTo(
          icon,
          {
            scale: 0.5,
            rotation: -15,
            opacity: 0,
          },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'back.out(1.8)',
            delay: index * 0.06,
            scrollTrigger: {
              trigger: icon,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      /* ===================================================
         CARD INDEX REVEAL
      ================================================== */

      gsap.utils
        .toArray('.training-number')
        .forEach((number) => {
          gsap.fromTo(
            number,
            {
              opacity: 0,
              x: -10,
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.45,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: number,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });

      /* ===================================================
         SCROLL PROGRESS LINE
      ================================================== */

      gsap.fromTo(
        '.training-progress-fill',
        {
          scaleX: 0,
        },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom 80%',
            scrub: 1,
          },
        }
      );

      /* ===================================================
         REFRESH
      ================================================== */

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="training-section"
      id="training"
    >
      {/* =================================================
          BACKGROUND
      ================================================== */}

      <div className="training-grid" />

      <div className="training-watermark">
        TRAINING
      </div>

      <div className="training-number-side">
        04
      </div>

      {/* =================================================
          HEADER
      ================================================== */}

      <div className="training-header">

        <div className="training-kicker">

          <span className="training-kicker-line" />

          <span>
            CERTIFICATIONS
          </span>

          <span className="training-kicker-count">
            04 / 05
          </span>

        </div>

        <div className="training-heading-wrap">

          <span className="training-heading-small">
            CONTINUOUS LEARNING
          </span>

          <h2 className="training-title">
            Technical
            <br />
            <span>Training.</span>
          </h2>

        </div>

        <p className="training-desc">
          A collection of training programs and
          certifications that expanded my skills
          across technology, creativity, security,
          analytics and the digital world.
        </p>

      </div>

      {/* =================================================
          GRID
      ================================================== */}

      <div className="training-grid-list">

        {certificates.map(
          (cert, index) => (
            <Tilt
              key={cert.id}
              tiltMaxAngleX={4}
              tiltMaxAngleY={4}
              perspective={1300}
              scale={1.015}
              transitionSpeed={1400}
              glareEnable
              glareMaxOpacity={0.025}
              glareColor="#ffffff"
            >
              <motion.article
                className="training-card"
                whileHover={{
                  y: -7,
                }}
                transition={{
                  duration: 0.35,
                  ease: 'easeOut',
                }}
              >

                {/* top */}

                <div className="training-card-top">

                  <span className="training-number">
                    {cert.number}
                  </span>

                  <span className="training-tag">
                    CERTIFICATE
                  </span>

                </div>

                {/* icon */}

                <div className="training-icon">
                  {cert.icon}
                </div>

                {/* title */}

                <h3 className="training-card-title">
                  {cert.title}
                </h3>

                {/* issuer */}

                <div className="training-issuer">

                  <span className="issuer-line" />

                  <span>
                    {cert.issuer}
                  </span>

                </div>

                {/* bottom */}

                <div className="training-card-bottom">

                  <span>
                    PROFESSIONAL DEVELOPMENT
                  </span>

                  <span className="training-arrow">
                    ↗
                  </span>

                </div>

              </motion.article>
            </Tilt>
          )
        )}

      </div>

      {/* =================================================
          PROGRESS
      ================================================== */}

      <div className="training-progress">

        <span>
          SCROLL
        </span>

        <div className="training-progress-track">

          <div className="training-progress-fill" />

        </div>

        <span>
          08 CERTIFICATIONS
        </span>

      </div>

    </section>
  );
};

export default Training;