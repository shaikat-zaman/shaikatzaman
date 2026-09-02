import React, { useLayoutEffect, useRef } from 'react';
import './WorkExperience.css';

import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

import {
  FaArrowUpRightFromSquare,
} from 'react-icons/fa6';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import w1 from '../../assets/work/w1.jpg';
import w2 from '../../assets/work/w2.jpg';
import w3 from '../../assets/work/w3.png';

gsap.registerPlugin(ScrollTrigger);

const WorkExperience = () => {
  const sectionRef = useRef(null);

  const workData = [
    {
      id: 1,
      number: '01',
      role: 'Campus Ambassador',
      company: 'Oraimo Bangladesh',
      image: w1,
      type: 'BRAND / COMMUNITY',
    },
    {
      id: 2,
      number: '02',
      role: 'Former Seller Merchant',
      company: 'Daraz Bangladesh',
      image: w2,
      type: 'E-COMMERCE',
    },
    {
      id: 3,
      number: '03',
      role: 'Former Seller Merchant',
      company: 'Ajker Deal',
      image: w3,
      type: 'E-COMMERCE',
    },
  ];

  /* =====================================================
     SCROLL ANIMATION
  ====================================================== */

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      /* ===================================================
         WATERMARK
      ================================================== */

      gsap.to('.work-watermark', {
        xPercent: -8,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      /* ===================================================
         HEADER
      ================================================== */

      gsap.fromTo(
        '.work-header',
        {
          opacity: 0,
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.work-header',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.work-kicker',
        {
          opacity: 0,
          x: -25,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.work-header',
            start: 'top 84%',
            once: true,
          },
        }
      );

      /* ===================================================
         CARDS
      ================================================== */

      const cards =
        section.querySelectorAll(
          '.work-card'
        );

      cards.forEach((card, index) => {
        const direction =
          index % 2 === 0 ? -70 : 70;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: direction,
            y: 65,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1,
            ease: 'power4.out',
            delay: index * 0.12,
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      /* ===================================================
         IMAGE REVEAL
      ================================================== */

      section
        .querySelectorAll('.work-image')
        .forEach((image) => {
          gsap.fromTo(
            image,
            {
              scale: 1.14,
            },
            {
              scale: 1,
              duration: 1.4,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: image,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });

      /* ===================================================
         IMAGE PARALLAX
      ================================================== */

      section
        .querySelectorAll('.work-image')
        .forEach((image, index) => {
          gsap.to(image, {
            yPercent:
              index % 2 === 0 ? -4 : 4,
            ease: 'none',
            scrollTrigger: {
              trigger: image,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        });

      /* ===================================================
         NUMBER REVEAL
      ================================================== */

      gsap.utils
        .toArray('.work-number')
        .forEach((number, index) => {
          gsap.fromTo(
            number,
            {
              opacity: 0,
              scale: 0.5,
            },
            {
              opacity: 1,
              scale: 1,
              duration: 0.65,
              ease: 'back.out(1.7)',
              delay: index * 0.1,
              scrollTrigger: {
                trigger: number,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });

      /* ===================================================
         PROGRESS
      ================================================== */

      gsap.fromTo(
        '.work-progress-fill',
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

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="work-section"
      id="experience"
    >
      {/* =================================================
          BACKGROUND
      ================================================== */}

      <div className="work-grid-bg" />

      <div className="work-watermark">
        EXPERIENCE
      </div>

      <div className="work-section-number">
        04
      </div>

      {/* =================================================
          HEADER
      ================================================== */}

      <header className="work-header">

        <div className="work-kicker">

          <span className="work-kicker-line" />

          <span>
            WORK EXPERIENCE
          </span>

          <span className="work-kicker-count">
            04 / 05
          </span>

        </div>

        <div className="work-title-wrap">

          <span className="work-title-small">
            SELECTED EXPERIENCE
          </span>

          <h2 className="work-title">
            Where I've
            <br />
            <span>Worked.</span>
          </h2>

        </div>

        <p className="work-description">
          A selection of roles, collaborations
          and experiences that shaped how I
          understand technology, business and
          people.
        </p>

      </header>

      {/* =================================================
          EXPERIENCE GRID
      ================================================== */}

      <div className="work-grid">

        {workData.map((item, index) => (

          <Tilt
            key={item.id}
            tiltMaxAngleX={4}
            tiltMaxAngleY={4}
            perspective={1400}
            scale={1.015}
            transitionSpeed={1400}
            glareEnable
            glareMaxOpacity={0.02}
            glareColor="#ffffff"
          >

            <motion.article
              className={`work-card ${
                index === 1
                  ? 'work-card-featured'
                  : ''
              }`}
              whileHover={{
                y: -8,
              }}
              transition={{
                duration: 0.35,
              }}
            >

              {/* top */}

              <div className="work-card-top">

                <span className="work-number">
                  {item.number}
                </span>

                <span className="work-type">
                  {item.type}
                </span>

              </div>

              {/* image */}

              <div className="work-image-box">

                <img
                  src={item.image}
                  alt={item.company}
                  className="work-image"
                />

                <div className="work-image-overlay" />

                <div className="work-image-label">
                  EXPERIENCE / {item.number}
                </div>

              </div>

              {/* content */}

              <div className="work-content">

                <span className="work-role-label">
                  ROLE
                </span>

                <h3 className="work-role">
                  {item.role}
                </h3>

                <div className="work-company">
                  {item.company}
                </div>

              </div>

              {/* footer */}

              <div className="work-card-footer">

                <span>
                  PROFESSIONAL JOURNEY
                </span>

                <span className="work-arrow">
                  <FaArrowUpRightFromSquare />
                </span>

              </div>

            </motion.article>

          </Tilt>
        ))}

      </div>

      {/* =================================================
          BOTTOM PROGRESS
      ================================================== */}

      <div className="work-progress">

        <span>
          SCROLL
        </span>

        <div className="work-progress-track">
          <div className="work-progress-fill" />
        </div>

        <span>
          03 EXPERIENCES
        </span>

      </div>

    </section>
  );
};

export default WorkExperience;