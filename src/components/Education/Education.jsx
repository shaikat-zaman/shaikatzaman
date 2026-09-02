import React, { useLayoutEffect, useRef } from 'react';
import './Education.css';

import { motion } from 'framer-motion';

import {
  FaGraduationCap,
  FaUniversity,
  FaSchool,
  FaArrowRight,
} from 'react-icons/fa';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
  const sectionRef = useRef(null);

  const educationData = [
    {
      id: 1,
      number: '01',
      degree: 'B.Sc. in Computer Science & Engineering',
      institution: 'Daffodil International University',
      year: '2023 — PRESENT',
      description:
        'Pursuing in-depth knowledge in Software Engineering, Algorithms, AI, and System Design. Maintaining a strong CGPA and actively exploring competitive programming.',
      icon: <FaGraduationCap />,
      status: 'CURRENT',
    },
    {
      id: 2,
      number: '02',
      degree: 'Higher Secondary Certificate',
      institution:
        'TMSS Public School And College, Bogura',
      year: '2020 — 2022',
      description:
        'Completed HSC in Science with a focus on Physics, Mathematics, and Chemistry.',
      icon: <FaUniversity />,
      status: 'COMPLETED',
    },
    {
      id: 3,
      number: '03',
      degree: 'Secondary School Certificate',
      institution:
        'Sherwood Int. School And College, Bogura',
      year: '2018 — 2020',
      description:
        'Completed SSC with a strong academic foundation in Science and Mathematics.',
      icon: <FaSchool />,
      status: 'COMPLETED',
    },
  ];

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const items =
        section.querySelectorAll(
          '.education-item'
        );

      const line =
        section.querySelector(
          '.education-line-fill'
        );

      const watermark =
        section.querySelector(
          '.education-watermark'
        );

      const heading =
        section.querySelector(
          '.education-heading'
        );

      /* ===================================================
         LINE
      ================================================== */

      gsap.fromTo(
        line,
        {
          scaleY: 0,
        },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            end: 'bottom 85%',
            scrub: 1,
          },
        }
      );

      /* ===================================================
         WATERMARK
      ================================================== */

      gsap.to(watermark, {
        xPercent: -8,
        scale: 1.08,
        opacity: 0.018,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      /* ===================================================
         HEADING
      ================================================== */

      gsap.fromTo(
        heading,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 82%',
            once: true,
          },
        }
      );

      /* ===================================================
         CARDS
      ================================================== */

      items.forEach((item, index) => {
        const direction =
          index % 2 === 0 ? -65 : 65;

        gsap.fromTo(
          item,
          {
            x: direction,
            y: 35,
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 84%',
              once: true,
            },
            delay: index * 0.08,
          }
        );
      });

      /* ===================================================
         ICONS
      ================================================== */

      gsap.utils
        .toArray('.education-icon')
        .forEach((icon, index) => {
          gsap.fromTo(
            icon,
            {
              scale: 0.5,
              opacity: 0,
              rotate: -20,
            },
            {
              scale: 1,
              opacity: 1,
              rotate: 0,
              duration: 0.7,
              ease: 'back.out(1.7)',
              scrollTrigger: {
                trigger: icon,
                start: 'top 88%',
                once: true,
              },
              delay: index * 0.12,
            }
          );
        });

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="education-section"
      id="education"
    >
      {/* =================================================
          BACKGROUND
      ================================================== */}

      <div className="education-grid" />

      <div className="education-watermark">
        EDUCATION
      </div>

      <div className="education-side-number">
        03
      </div>

      {/* =================================================
          HEADER
      ================================================== */}

      <header className="education-header">

        <div className="education-kicker">

          <span className="education-kicker-line" />

          <span>
            MY JOURNEY
          </span>

          <span className="education-kicker-number">
            03 / 05
          </span>

        </div>

        <div className="education-heading-wrap">

          <span className="education-heading-small">
            THE FOUNDATION
          </span>

          <h2 className="education-heading">
            Education
            <br />
            <span>Timeline.</span>
          </h2>

        </div>

        <p className="education-intro">
          A journey shaped by curiosity,
          discipline, technology and a constant
          desire to learn.
        </p>

      </header>

      {/* =================================================
          TIMELINE
      ================================================== */}

      <div className="education-timeline">

        {/* line */}

        <div className="education-line">

          <div className="education-line-base" />

          <div className="education-line-fill" />

        </div>

        {educationData.map(
          (item, index) => (
            <article
              key={item.id}
              className={`education-item ${
                index % 2 === 0
                  ? 'item-left'
                  : 'item-right'
              }`}
            >

              {/* timeline marker */}

              <div className="education-marker">

                <div className="education-marker-core" />

              </div>

              {/* content card */}

              <div className="education-card">

                <div className="education-card-top">

                  <span className="education-number">
                    {item.number}
                  </span>

                  <span
                    className={`education-status ${
                      item.status === 'CURRENT'
                        ? 'current'
                        : ''
                    }`}
                  >
                    {item.status}
                  </span>

                </div>

                <div className="education-icon">
                  {item.icon}
                </div>

                <span className="education-year">
                  {item.year}
                </span>

                <h3 className="education-degree">
                  {item.degree}
                </h3>

                <div className="education-institution">
                  {item.institution}
                </div>

                <div className="education-divider" />

                <p className="education-description">
                  {item.description}
                </p>

                <div className="education-card-bottom">

                  <span>
                    ACADEMIC JOURNEY
                  </span>

                  <span className="education-arrow">
                    <FaArrowRight />
                  </span>

                </div>

              </div>

            </article>
          )
        )}

      </div>

      {/* =================================================
          FOOTER
      ================================================== */}

      <div className="education-footer">

        <span>
          LEARNING NEVER STOPS
        </span>

        <span className="education-footer-line" />

        <span>
          SHAIKAT ZAMAN SHIPON
        </span>

      </div>

    </section>
  );
};

export default Education;