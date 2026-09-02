import React, { useLayoutEffect, useRef } from 'react';
import './Skills.css';

import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';

import {
  FaReact,
  FaJs,
  FaMobileAlt,
  FaRobot,
  FaVideo,
} from 'react-icons/fa';

import {
  SiTailwindcss,
  SiFramer,
  SiVite,
  SiMysql,
  SiArduino,
} from 'react-icons/si';

import { MdDesignServices } from 'react-icons/md';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef(null);

  const skillsData = [
    {
      name: 'React',
      icon: <FaReact />,
      color: '#61DAFB',
      category: 'FRONTEND',
    },
    {
      name: 'JavaScript',
      icon: <FaJs />,
      color: '#F7DF1E',
      category: 'LANGUAGE',
    },
    {
      name: 'Tailwind CSS',
      icon: <SiTailwindcss />,
      color: '#38B2AC',
      category: 'STYLING',
    },
    {
      name: 'Framer Motion',
      icon: <SiFramer />,
      color: '#0055FF',
      category: 'MOTION',
    },
    {
      name: 'Vite',
      icon: <SiVite />,
      color: '#646CFF',
      category: 'TOOLING',
    },
    {
      name: 'UI/UX Principles',
      icon: <MdDesignServices />,
      color: '#FF61F6',
      category: 'DESIGN',
    },
    {
      name: 'Responsive Design',
      icon: <FaMobileAlt />,
      color: '#4A90E2',
      category: 'DESIGN',
    },
    {
      name: 'Prompt Engineering',
      icon: <FaRobot />,
      color: '#10A37F',
      category: 'AI',
    },
    {
      name: 'Content Creation',
      icon: <FaVideo />,
      color: '#E1306C',
      category: 'CREATIVE',
    },
    {
      name: 'MySQL',
      icon: <SiMysql />,
      color: '#4479A1',
      category: 'DATABASE',
    },
    {
      name: 'Arduino',
      icon: <SiArduino />,
      color: '#00979D',
      category: 'HARDWARE',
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
         WATERMARK PARALLAX
      ================================================== */

      gsap.to(
        '.skills-watermark',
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
         HEADER
      ================================================== */

      gsap.fromTo(
        '.skills-header',
        {
          y: 55,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.skills-header',
            start: 'top 82%',
            once: true,
          },
        }
      );

      /* ===================================================
         KICKER
      ================================================== */

      gsap.fromTo(
        '.skills-kicker',
        {
          x: -25,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-header',
            start: 'top 82%',
            once: true,
          },
        }
      );

      /* ===================================================
         GRID REVEAL
      ================================================== */

      const cards =
        section.querySelectorAll(
          '.skill-card'
        );

      cards.forEach((card, index) => {
        const direction =
          index % 2 === 0 ? -45 : 45;

        gsap.fromTo(
          card,
          {
            x: direction,
            y: 45,
            opacity: 0,
            scale: 0.92,
          },
          {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'power4.out',
            delay: (index % 4) * 0.08,
            scrollTrigger: {
              trigger: card,
              start: 'top 91%',
              once: true,
            },
          }
        );
      });

      /* ===================================================
         ICON POP
      ================================================== */

      const icons =
        section.querySelectorAll(
          '.skill-icon'
        );

      icons.forEach((icon, index) => {
        gsap.fromTo(
          icon,
          {
            opacity: 0,
            scale: 0.55,
            rotate: -12,
          },
          {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 0.7,
            ease: 'back.out(1.8)',
            delay:
              (index % 4) * 0.08 + 0.05,
            scrollTrigger: {
              trigger: icon,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });

      /* ===================================================
         CARD TOP LINE
      ================================================== */

      gsap.utils
        .toArray('.skill-card-line')
        .forEach((line) => {
          gsap.fromTo(
            line,
            {
              scaleX: 0,
            },
            {
              scaleX: 1,
              duration: 0.75,
              ease: 'power3.out',
              transformOrigin:
                'left center',
              scrollTrigger: {
                trigger: line,
                start: 'top 92%',
                once: true,
              },
            }
          );
        });

      /* ===================================================
         PROGRESS
      ================================================== */

      gsap.fromTo(
        '.skills-progress-fill',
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
      className="skills-section"
      id="skills"
    >
      {/* =================================================
          BACKGROUND
      ================================================== */}

      <div className="skills-grid-bg" />

      <div className="skills-watermark">
        SKILLS
      </div>

      <div className="skills-side-number">
        05
      </div>

      {/* =================================================
          HEADER
      ================================================== */}

      <header className="skills-header">

        <div className="skills-kicker">

          <span className="skills-kicker-line" />

          <span>
            MY ARSENAL
          </span>

          <span className="skills-kicker-count">
            05 / 05
          </span>

        </div>

        <div className="skills-heading-wrap">

          <span className="skills-heading-small">
            TOOLS & TECHNOLOGIES
          </span>

          <h2 className="skills-title">
            Tech
            <br />
            <span>Stack.</span>
          </h2>

        </div>

        <p className="skills-desc">
          The tools, technologies and creative
          systems I use to turn ideas into
          digital experiences.
        </p>

      </header>

      {/* =================================================
          SKILLS GRID
      ================================================== */}

      <div className="skills-grid">

        {skillsData.map(
          (skill, index) => (
            <Tilt
              key={skill.name}
              tiltMaxAngleX={7}
              tiltMaxAngleY={7}
              perspective={1300}
              scale={1.018}
              transitionSpeed={1400}
              glareEnable
              glareMaxOpacity={0.018}
              glareColor="#ffffff"
            >
              <motion.article
                className="skill-card"
                style={{
                  '--skill-color':
                    skill.color,
                }}
                whileHover={{
                  y: -7,
                }}
                transition={{
                  duration: 0.35,
                  ease: 'easeOut',
                }}
              >

                {/* top line */}

                <div className="skill-card-line" />

                {/* top */}

                <div className="skill-card-top">

                  <span className="skill-number">
                    {String(
                      index + 1
                    ).padStart(2, '0')}
                  </span>

                  <span className="skill-category">
                    {skill.category}
                  </span>

                </div>

                {/* icon */}

                <div className="skill-icon">

                  {skill.icon}

                </div>

                {/* name */}

                <h3 className="skill-name">
                  {skill.name}
                </h3>

                {/* bottom */}

                <div className="skill-card-footer">

                  <span>
                    TECHNOLOGY
                  </span>

                  <span className="skill-arrow">
                    ↗
                  </span>

                </div>

              </motion.article>
            </Tilt>
          )
        )}

      </div>

      {/* =================================================
          BOTTOM PROGRESS
      ================================================== */}

      <div className="skills-progress">

        <span>
          SCROLL
        </span>

        <div className="skills-progress-track">

          <div className="skills-progress-fill" />

        </div>

        <span>
          11 SKILLS
        </span>

      </div>

    </section>
  );
};

export default Skills;