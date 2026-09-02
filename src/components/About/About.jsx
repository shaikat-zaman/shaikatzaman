import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import './About.css';

import {
  motion,
  AnimatePresence,
} from 'framer-motion';

import Tilt from 'react-parallax-tilt';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import img1 from '../../assets/about/s1.jpg';
import img2 from '../../assets/about/s2.jpg';
import img3 from '../../assets/about/s3.jpg';
import img4 from '../../assets/about/s4.jpg';
import img5 from '../../assets/about/s5.jpg';
import img6 from '../../assets/about/s6.jpg';
import img7 from '../../assets/about/s7.jpg';
import img9 from '../../assets/about/s9.jpg';
import img10 from '../../assets/about/s10.jpg';
import img11 from '../../assets/about/s11.jpg';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  const images = useMemo(
    () => [
      img1,
      img2,
      img3,
      img4,
      img5,
      img6,
      img7,
      img9,
      img10,
      img11,
    ],
    []
  );

  const [currentImageIndex, setCurrentImageIndex] =
    useState(0);

  /* =====================================================
     AUTO SLIDER
  ====================================================== */

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) =>
        prev === images.length - 1
          ? 0
          : prev + 1
      );
    }, 4500);

    return () => clearInterval(interval);
  }, [images.length]);

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === images.length - 1
        ? 0
        : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0
        ? images.length - 1
        : prev - 1
    );
  };

  /* =====================================================
     SCROLL ANIMATION
  ====================================================== */

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* ===================================================
         DESKTOP
      ================================================== */

      mm.add('(min-width: 901px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.05,
            invalidateOnRefresh: true,
          },
        });

        /*
          Main movement.
          Nothing is pushed far enough to disappear.
        */

        tl.to(
          '.about-watermark',
          {
            xPercent: -9,
            scale: 1.08,
            opacity: 0.02,
            ease: 'none',
            duration: 1,
          },
          0
        );

        tl.to(
          '.about-heading-block',
          {
            xPercent: -4,
            yPercent: -3,
            scale: 0.96,
            ease: 'none',
            duration: 1,
          },
          0
        );

        tl.to(
          '.about-intro',
          {
            y: -18,
            xPercent: -2,
            ease: 'none',
            duration: 1,
          },
          0.05
        );

        tl.to(
          '.about-body',
          {
            y: -26,
            xPercent: 2,
            ease: 'none',
            duration: 1,
          },
          0.08
        );

        tl.to(
          '.about-focus',
          {
            y: -28,
            ease: 'none',
            duration: 1,
          },
          0.12
        );

        /*
          LARGE IMAGE
        */

        tl.to(
          '.about-visual',
          {
            yPercent: -3,
            ease: 'none',
            duration: 1,
          },
          0
        );

        tl.to(
          '.gallery-shell',
          {
            scale: 1.07,
            xPercent: 1.5,
            rotate: 0.45,
            ease: 'none',
            duration: 1,
          },
          0
        );

        tl.to(
          '.gallery-image',
          {
            scale: 1.1,
            xPercent: -1.5,
            ease: 'none',
            duration: 1,
          },
          0
        );

        /*
          FLOATING NOTES
        */

        tl.to(
          '.note-top',
          {
            x: 20,
            y: -20,
            ease: 'none',
            duration: 1,
          },
          0.1
        );

        tl.to(
          '.note-bottom',
          {
            x: -18,
            y: 18,
            ease: 'none',
            duration: 1,
          },
          0.12
        );

        /*
          PROGRESS
        */

        tl.to(
          '.about-progress-fill',
          {
            scaleX: 1,
            ease: 'none',
            duration: 1,
          },
          0
        );

        /*
          Slight kicker movement
        */

        tl.to(
          '.about-kicker',
          {
            x: -18,
            ease: 'none',
            duration: 1,
          },
          0.1
        );
      });

      /* ===================================================
         MOBILE
      ================================================== */

      mm.add('(max-width: 900px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          '.about-watermark',
          {
            xPercent: -5,
            scale: 1.04,
            opacity: 0.018,
            ease: 'none',
            duration: 1,
          },
          0
        );

        tl.to(
          '.about-heading-block',
          {
            xPercent: -2,
            scale: 0.98,
            ease: 'none',
            duration: 1,
          },
          0
        );

        tl.to(
          '.about-intro',
          {
            y: -10,
            ease: 'none',
            duration: 1,
          },
          0.05
        );

        tl.to(
          '.about-body',
          {
            y: -14,
            ease: 'none',
            duration: 1,
          },
          0.08
        );

        tl.to(
          '.about-focus',
          {
            y: -16,
            ease: 'none',
            duration: 1,
          },
          0.12
        );

        /*
          Mobile image
        */

        tl.to(
          '.about-visual',
          {
            yPercent: -1.5,
            ease: 'none',
            duration: 1,
          },
          0
        );

        tl.to(
          '.gallery-shell',
          {
            scale: 1.035,
            ease: 'none',
            duration: 1,
          },
          0
        );

        tl.to(
          '.gallery-image',
          {
            scale: 1.07,
            ease: 'none',
            duration: 1,
          },
          0
        );

        tl.to(
          '.note-top',
          {
            x: 8,
            y: -10,
            ease: 'none',
            duration: 1,
          },
          0.1
        );

        tl.to(
          '.note-bottom',
          {
            x: -8,
            y: 10,
            ease: 'none',
            duration: 1,
          },
          0.12
        );

        tl.to(
          '.about-progress-fill',
          {
            scaleX: 1,
            ease: 'none',
            duration: 1,
          },
          0
        );
      });

      /*
        Refresh after layout.
      */

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        mm.revert();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const progress =
    ((currentImageIndex + 1) /
      images.length) *
    100;

  return (
    <section
      ref={sectionRef}
      className="about-section"
      id="about"
    >
      {/* =================================================
          STICKY SCENE
      ================================================== */}

      <div className="about-stage">

        {/* BACKGROUND */}

        <div className="about-grid" />

        <div className="about-watermark">
          ABOUT
        </div>

        <div className="about-side-number">
          02
        </div>

        {/* =================================================
            MAIN LAYOUT
        ================================================== */}

        <div className="about-layout">

          {/* =================================================
              LEFT
          ================================================== */}

          <div className="about-copy">

            <div className="about-kicker">
              <span className="kicker-line" />

              <span>
                WHO I AM
              </span>

              <span className="kicker-count">
                02 / 05
              </span>
            </div>

            <div className="about-heading-block">

              <span className="about-heading-small">
                A LITTLE
              </span>

              <h2 className="about-heading">
                ABOUT
                <br />
                <span>ME.</span>
              </h2>

            </div>

            <div className="about-intro">
              I’m{' '}
              <strong>
                Md. Shaikat Zaman Shipon
              </strong>
              , a Computer Science & Engineering
              student driven by curiosity,
              creativity, and a deep passion
              for technology.
            </div>

            <div className="about-body">

              <p>
                I enjoy exploring how ideas turn
                into intelligent systems and how
                code can shape meaningful digital
                experiences.
              </p>

              <p>
                I’m also the creator of{' '}
                <a
                  href="https://www.youtube.com/@factsofshaikatzaman"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-link"
                >
                  Facts of Shaikat Zaman

                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line
                      x1="10"
                      y1="14"
                      x2="21"
                      y2="3"
                    />
                  </svg>
                </a>
                , a platform where I share
                tech-based insights, creative
                experiments and thought-provoking
                content.
              </p>

              <p>
                My interests revolve around{' '}
                <span>
                  software development
                </span>
                , intelligent systems,
                automation, and modern web
                technologies.
              </p>

            </div>

            {/* =================================================
                FOCUS
            ================================================== */}

            <div className="about-focus">

              <span className="focus-heading">
                CURRENT FOCUS
              </span>

              <div className="focus-list">

                {[
                  'Problem Solving',
                  'Modern Web',
                  'Automation',
                ].map((item, index) => (

                  <motion.div
                    key={item}
                    className="focus-item"
                    initial={{
                      opacity: 0,
                      x: -18,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.1,
                      ease: [
                        0.22,
                        1,
                        0.36,
                        1,
                      ],
                    }}
                    viewport={{
                      once: true,
                      amount: 0.3,
                    }}
                  >
                    <span className="focus-index">
                      0{index + 1}
                    </span>

                    <span>
                      {item}
                    </span>
                  </motion.div>

                ))}

              </div>

            </div>

          </div>

          {/* =================================================
              RIGHT IMAGE
          ================================================== */}

          <div className="about-visual">

            <div className="visual-header">
              <span>
                PERSONAL ARCHIVE
              </span>

              <span>
                2026
              </span>
            </div>

            <Tilt
              tiltMaxAngleX={4}
              tiltMaxAngleY={4}
              perspective={1500}
              scale={1.012}
              transitionSpeed={1300}
              glareEnable
              glareMaxOpacity={0.025}
              glareColor="#ffffff"
            >

              <div className="gallery-shell">

                <div className="gallery-image-wrap">

                  <AnimatePresence mode="wait">

                    <motion.img
                      key={currentImageIndex}
                      src={
                        images[
                          currentImageIndex
                        ]
                      }
                      alt={`Shaikat Zaman ${
                        currentImageIndex + 1
                      }`}
                      className="gallery-image"

                      initial={{
                        opacity: 0,
                        scale: 1.08,
                        x: 20,
                      }}

                      animate={{
                        opacity: 1,
                        scale: 1,
                        x: 0,
                      }}

                      exit={{
                        opacity: 0,
                        scale: 1.025,
                        x: -20,
                      }}

                      transition={{
                        duration: 0.85,
                        ease: [
                          0.22,
                          1,
                          0.36,
                          1,
                        ],
                      }}
                    />

                  </AnimatePresence>

                  <div className="gallery-border" />

                  <div className="gallery-counter">

                    <span>
                      {String(
                        currentImageIndex + 1
                      ).padStart(2, '0')}
                    </span>

                    <span className="counter-muted">
                      /
                    </span>

                    <span className="counter-muted">
                      {String(
                        images.length
                      ).padStart(2, '0')}
                    </span>

                  </div>

                  <div className="gallery-caption">
                    PERSONAL ARCHIVE
                  </div>

                </div>

                <div className="gallery-footer">

                  <div className="progress-track">

                    <span
                      style={{
                        width:
                          `${progress}%`,
                      }}
                    />

                  </div>

                  <div className="gallery-buttons">

                    <button
                      type="button"
                      onClick={prevImage}
                      aria-label="Previous image"
                    >
                      ←
                    </button>

                    <button
                      type="button"
                      onClick={nextImage}
                      aria-label="Next image"
                    >
                      →
                    </button>

                  </div>

                </div>

              </div>

            </Tilt>

            {/* FLOATING */}

            <motion.div
              className="floating-note note-top"
              animate={{
                y: [0, -7, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <i />
              CURIOUS BY DEFAULT
            </motion.div>

            <motion.div
              className="floating-note note-bottom"
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              CREATIVITY × CODE
            </motion.div>

          </div>

        </div>

        {/* =================================================
            SCROLL PROGRESS
        ================================================== */}

        <div className="about-bottom-progress">

          <span>
            SCROLL
          </span>

          <div className="about-progress-track">
            <div className="about-progress-fill" />
          </div>

          <span>
            ABOUT
          </span>

        </div>

      </div>
    </section>
  );
};

export default About;