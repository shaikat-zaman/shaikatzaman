import React, { useLayoutEffect, useRef } from 'react';
import './ContentGallery.css';

import { motion } from 'framer-motion';
import { FaYoutube, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import Tilt from 'react-parallax-tilt';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ContentGallery = () => {
  const sectionRef = useRef(null);

  const videoIds = [
    '88sg7AhQ4Dk',
    '4oKhbcrMrYg',
    'XfnzifQTcoI',
    '85-hio3PfY8',
    'tgE5mQlldSk',
    '_JD7ItJ9M5A',
    'Zzj4FuR2njo',
  ];

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      /* =================================================
         WATERMARK PARALLAX
      ================================================== */

      gsap.to('.gallery-watermark', {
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

      /* =================================================
         HEADER
      ================================================== */

      gsap.fromTo(
        '.gallery-header',
        {
          opacity: 0,
          y: 55,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.gallery-header',
            start: 'top 84%',
            once: true,
          },
        }
      );

      /* =================================================
         KICKER
      ================================================== */

      gsap.fromTo(
        '.gallery-kicker',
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
            trigger: '.gallery-header',
            start: 'top 84%',
            once: true,
          },
        }
      );

      /* =================================================
         VIDEO CARDS
      ================================================== */

      const cards =
        section.querySelectorAll(
          '.video-card'
        );

      cards.forEach((card, index) => {
        const direction =
          index % 2 === 0 ? -55 : 55;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: direction,
            y: 55,
            scale: 0.94,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: 'power4.out',
            delay: (index % 3) * 0.08,
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      /* =================================================
         CARD PARALLAX
      ================================================== */

      section
        .querySelectorAll('.video-card')
        .forEach((card, index) => {
          gsap.to(card, {
            yPercent:
              index % 2 === 0 ? -2 : 2,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        });

      /* =================================================
         FOOTER
      ================================================== */

      gsap.fromTo(
        '.see-more-section',
        {
          opacity: 0,
          y: 45,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.see-more-section',
            start: 'top 88%',
            once: true,
          },
        }
      );

      /* =================================================
         PROGRESS
      ================================================= */

      gsap.fromTo(
        '.gallery-progress-fill',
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
      className="content-gallery"
      id="gallery"
    >
      {/* =================================================
          BACKGROUND
      ================================================== */}

      <div className="gallery-grid-bg" />

      <div className="gallery-watermark">
        CONTENT
      </div>

      <div className="gallery-side-number">
        06
      </div>

      {/* =================================================
          HEADER
      ================================================== */}

      <header className="gallery-header">

        <div className="gallery-kicker">

          <span className="gallery-kicker-line" />

          <span>
            CONTENT GALLERY
          </span>

          <span className="gallery-kicker-count">
            06 / 06
          </span>

        </div>

        <div className="gallery-title-wrap">

          <span className="gallery-title-small">
            IDEAS / EXPERIMENTS / INSIGHTS
          </span>

          <h2 className="gallery-title">
            My Content
            <br />
            <span>Gallery.</span>
          </h2>

        </div>

        <p className="gallery-description">
          A selection of videos, technology
          experiments and ideas from my
          creative journey.
        </p>

      </header>

      {/* =================================================
          VIDEO GRID
      ================================================== */}

      <div className="video-grid">

        {videoIds.map((id, index) => (
          <Tilt
            key={id}
            tiltMaxAngleX={4}
            tiltMaxAngleY={4}
            perspective={1400}
            scale={1.012}
            transitionSpeed={1400}
            glareEnable
            glareMaxOpacity={0.018}
            glareColor="#ffffff"
          >
            <motion.article
              className={`video-card ${
                index === 0
                  ? 'video-card-featured'
                  : ''
              }`}
              whileHover={{
                y: -7,
              }}
              transition={{
                duration: 0.35,
              }}
            >

              {/* top */}

              <div className="video-card-top">

                <span className="video-number">
                  {String(index + 1).padStart(
                    2,
                    '0'
                  )}
                </span>

                <span className="video-label">
                  YOUTUBE
                </span>

              </div>

              {/* video */}

              <div className="video-frame-wrap">

                <iframe
                  className="video-frame"
                  src={`https://www.youtube.com/embed/${id}`}
                  title={`Shaikat Zaman video ${index + 1}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />

                <div className="video-frame-border" />

                <div className="video-index">
                  VIDEO /{' '}
                  {String(index + 1).padStart(
                    2,
                    '0'
                  )}
                </div>

              </div>

              {/* footer */}

              <div className="video-card-footer">

                <span>
                  FACTS OF SHAIKAT ZAMAN
                </span>

                <span className="video-arrow">
                  <FaArrowUpRightFromSquare />
                </span>

              </div>

            </motion.article>
          </Tilt>
        ))}

      </div>

      {/* =================================================
          CHANNEL CTA
      ================================================== */}

      <motion.div
        className="see-more-section"
        whileHover={{
          y: -5,
        }}
        transition={{
          duration: 0.35,
        }}
      >

        <div className="see-more-left">

          <span className="see-more-kicker">
            WANT MORE?
          </span>

          <p className="see-more-text">
            Explore more tech experiments,
            insights and creative work.
          </p>

        </div>

        <a
          href="https://www.youtube.com/c/factsofshaikatzaman"
          target="_blank"
          rel="noopener noreferrer"
          className="youtube-btn"
        >
          <FaYoutube />

          <span>
            Visit My Channel
          </span>

          <span className="youtube-arrow">
            ↗
          </span>
        </a>

      </motion.div>

      {/* =================================================
          PROGRESS
      ================================================== */}

      <div className="gallery-progress">

        <span>
          SCROLL
        </span>

        <div className="gallery-progress-track">
          <div className="gallery-progress-fill" />
        </div>

        <span>
          07 VIDEOS
        </span>

      </div>

    </section>
  );
};

export default ContentGallery;