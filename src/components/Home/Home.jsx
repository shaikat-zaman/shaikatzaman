import React, { useLayoutEffect } from 'react';
import './Home.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

import MyPic from '../../assets/Mypic/My.jpg';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrollToPlugin);

const Home = () => {
  const rootRef = React.useRef(null);

  const scrollToNext = () => {
    gsap.to(window, {
      duration: 1.15,
      ease: 'power3.inOut',
      scrollTo: { y: '.next-section', offsetY: 0 },
      overwrite: 'auto',
    });
  };

  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      /* =====================================================
         SPLIT THE NAME INTO CHARACTERS
         (SplitText auto-manages an accessible aria-label on
         the word so screen readers still read it normally)
      ====================================================== */

      const nameSplit = new SplitText('.name-word', {
        type: 'chars',
        charsClass: 'name-char',
      });

      /* =====================================================
         SCROLL-CUE PROGRESS RING
      ====================================================== */

      const ringCircumference = 2 * Math.PI * 13;

      gsap.set('.scroll-ring-progress', {
        strokeDasharray: ringCircumference,
        strokeDashoffset: ringCircumference,
      });

      const setRingOffset = gsap.quickSetter(
        '.scroll-ring-progress',
        'strokeDashoffset'
      );

      /* =====================================================
         PAGE LOAD
      ====================================================== */

      const intro = gsap.timeline({
        defaults: {
          ease: 'power4.out',
        },
      });

      intro
        .set('.hero-photo', {
          scale: 1.14,
          filter: 'blur(20px)',
        })
        .fromTo(
          '.hero-photo-wrap',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.4,
            ease: 'expo.out',
          },
          0
        )
        .to(
          '.hero-photo',
          {
            scale: 1.02,
            filter: 'blur(0px)',
            duration: 1.25,
            ease: 'power2.out',
          },
          0.1
        )
        .fromTo(
          '.corner-draw',
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            duration: 0.9,
            stagger: 0.15,
            ease: 'power2.inOut',
          },
          0.4
        )
        .from(
          nameSplit.chars,
          {
            yPercent: 130,
            rotateX: -75,
            filter: 'blur(6px)',
            duration: 0.75,
            stagger: 0.015,
            ease: 'power4.out',
            transformOrigin: '50% 100%',
          },
          '-=1'
        )
        .from(
          '.hero-topbar span',
          {
            opacity: 0,
            y: -10,
            duration: 0.5,
            stagger: 0.08,
          },
          '-=0.5'
        )
        .from(
          '.hero-corner',
          {
            opacity: 0,
            y: 10,
            duration: 0.55,
            stagger: 0.07,
          },
          '-=0.4'
        )
        .from(
          '.hero-info',
          {
            opacity: 0,
            y: 18,
            duration: 0.6,
          },
          '-=0.45'
        )
        .from(
          '.hero-footer-info',
          {
            opacity: 0,
            y: 12,
            duration: 0.5,
          },
          '-=0.3'
        )
        .from(
          '.hero-scroll',
          {
            opacity: 0,
            y: 10,
            duration: 0.5,
          },
          '-=0.2'
        );

      /* =====================================================
         IDLE GHOST BREATH (very slow, subtle, not distracting)
      ====================================================== */

      let breathTween;

      if (!prefersReducedMotion) {
        breathTween = gsap.to('.hero-ghost', {
          opacity: '+=0.01',
          duration: 4.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 1.5,
        });
      }

      /* =====================================================
         MOUSE PARALLAX (quickTo = butter-smooth, GPU friendly)
      ====================================================== */

      let onMouseMove;
      let onMouseLeave;

      if (!prefersReducedMotion) {
        const xToPhoto = gsap.quickTo('.hero-photo', 'x', {
          duration: 1.1,
          ease: 'power3.out',
        });
        const yToPhoto = gsap.quickTo('.hero-photo', 'y', {
          duration: 1.1,
          ease: 'power3.out',
        });

        const xToWindow = gsap.quickTo('.hero-photo-window', 'x', {
          duration: 1.3,
          ease: 'power3.out',
        });
        const yToWindow = gsap.quickTo('.hero-photo-window', 'y', {
          duration: 1.3,
          ease: 'power3.out',
        });
        const rxToWindow = gsap.quickTo('.hero-photo-window', 'rotateX', {
          duration: 1.4,
          ease: 'power3.out',
        });
        const ryToWindow = gsap.quickTo('.hero-photo-window', 'rotateY', {
          duration: 1.4,
          ease: 'power3.out',
        });

        const xToName = gsap.quickTo('.hero-name', 'x', {
          duration: 1.2,
          ease: 'power3.out',
        });
        const yToName = gsap.quickTo('.hero-name', 'y', {
          duration: 1.2,
          ease: 'power3.out',
        });

        const xToGhost = gsap.quickTo('.hero-ghost', 'x', {
          duration: 1.5,
          ease: 'power3.out',
        });
        const yToGhost = gsap.quickTo('.hero-ghost', 'y', {
          duration: 1.5,
          ease: 'power3.out',
        });

        onMouseMove = (event) => {
          const rect = root.getBoundingClientRect();

          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;

          xToPhoto(x * 11);
          yToPhoto(y * 7);

          xToWindow(x * 7);
          yToWindow(y * 5);
          ryToWindow(x * 5);
          rxToWindow(y * -3.5);

          xToName(x * 4);
          yToName(y * 2);

          xToGhost(x * -18);
          yToGhost(y * -5);
        };

        onMouseLeave = () => {
          xToPhoto(0);
          yToPhoto(0);
          xToWindow(0);
          yToWindow(0);
          rxToWindow(0);
          ryToWindow(0);
          xToName(0);
          yToName(0);
          xToGhost(0);
          yToGhost(0);
        };

        root.addEventListener('mousemove', onMouseMove);
        root.addEventListener('mouseleave', onMouseLeave);
      }

      /* =====================================================
         DESKTOP
      ====================================================== */

      mm.add('(min-width: 901px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.hero-scroll-space',
            start: 'top top',
            end: '+=165%',
            scrub: 0.85,
            pin: '.hero',
            anticipatePin: 1,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
            onUpdate: (self) =>
              setRingOffset(ringCircumference * (1 - self.progress)),
          },
        });

        /* ---------------------------------------------
           PHASE 1 — NAME MOVES OUT
        ---------------------------------------------- */

        tl
          .to(
            '.name-word-one',
            { xPercent: -23, opacity: 0, duration: 0.75, ease: 'none' },
            0
          )
          .to(
            '.name-word-two',
            { xPercent: 22, opacity: 0, duration: 0.75, ease: 'none' },
            0
          )
          .to(
            '.name-word-three',
            { xPercent: -17, opacity: 0, duration: 0.75, ease: 'none' },
            0
          )

          /* photo moves into spotlight */
          .to(
            '.hero-photo-wrap',
            { xPercent: -8, scale: 1.1, duration: 0.9, ease: 'none' },
            0
          )
          .to(
            '.hero-photo',
            { scale: 1.07, duration: 0.9, ease: 'none' },
            0
          )

          /* rack-focus pull bridging phase 1 -> phase 2 */
          .to(
            '.hero-photo',
            { filter: 'blur(5px)', duration: 0.22, ease: 'none' },
            0.42
          )
          .to(
            '.hero-photo',
            { filter: 'blur(0px)', duration: 0.22, ease: 'none' },
            0.64
          )

          /* top / side info leaves */
          .to(
            '.hero-topbar, .hero-info, .hero-footer-info',
            { opacity: 0, duration: 0.45, ease: 'none' },
            0.2
          )

          /* ghost becomes stronger */
          .to(
            '.hero-ghost',
            {
              scale: 1.16,
              xPercent: -7,
              opacity: 0.028,
              duration: 0.9,
              ease: 'none',
            },
            0
          )

          /* ---------------------------------------------
             PHASE 2 — STATEMENT
          ---------------------------------------------- */

          .to('.hero-statement', { opacity: 1, duration: 0.12 }, 0.52)
          .fromTo(
            '.statement-one',
            { x: -70, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.42, ease: 'power3.out' },
            0.54
          )
          .fromTo(
            '.statement-two',
            { x: 70, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.42, ease: 'power3.out' },
            0.61
          )
          .fromTo(
            '.statement-three',
            { x: -45, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.42, ease: 'power3.out' },
            0.68
          )
          .fromTo(
            '.statement-sub',
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' },
            0.78
          )

          /* ---------------------------------------------
             PHASE 3 — CLEAN END
          ---------------------------------------------- */

          .to(
            '.hero-photo-wrap',
            { scale: 1.16, xPercent: -5, duration: 0.35, ease: 'none' },
            0.78
          );
      });

      /* =====================================================
         MOBILE
      ====================================================== */

      mm.add('(max-width: 900px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.hero-scroll-space',
            start: 'top top',
            end: '+=125%',
            scrub: 0.75,
            pin: '.hero',
            anticipatePin: 1,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
            onUpdate: (self) =>
              setRingOffset(ringCircumference * (1 - self.progress)),
          },
        });

        tl
          .to(
            '.name-word-one',
            { xPercent: -13, opacity: 0, duration: 0.72, ease: 'none' },
            0
          )
          .to(
            '.name-word-two',
            { xPercent: 13, opacity: 0, duration: 0.72, ease: 'none' },
            0
          )
          .to(
            '.name-word-three',
            { xPercent: -9, opacity: 0, duration: 0.72, ease: 'none' },
            0
          )
          .to(
            '.hero-photo-wrap',
            { xPercent: -5, scale: 1.07, duration: 0.9, ease: 'none' },
            0
          )
          .to(
            '.hero-photo',
            { scale: 1.065, duration: 0.9, ease: 'none' },
            0
          )
          .to(
            '.hero-photo',
            { filter: 'blur(4px)', duration: 0.2, ease: 'none' },
            0.44
          )
          .to(
            '.hero-photo',
            { filter: 'blur(0px)', duration: 0.2, ease: 'none' },
            0.65
          )
          .to(
            '.hero-topbar, .hero-info, .hero-footer-info',
            { opacity: 0, duration: 0.42, ease: 'none' },
            0.22
          )
          .to(
            '.hero-ghost',
            {
              scale: 1.09,
              xPercent: -5,
              opacity: 0.025,
              duration: 0.9,
              ease: 'none',
            },
            0
          )
          .to('.hero-statement', { opacity: 1, duration: 0.1 }, 0.54)
          .fromTo(
            '.statement-one',
            { x: -35, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.4 },
            0.56
          )
          .fromTo(
            '.statement-two',
            { x: 35, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.4 },
            0.63
          )
          .fromTo(
            '.statement-three',
            { x: -25, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.4 },
            0.7
          )
          .fromTo(
            '.statement-sub',
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.3 },
            0.79
          );
      });

      /* =====================================================
         NEXT SECTION — single, orchestrated reveal
      ====================================================== */

      gsap
        .timeline({
          scrollTrigger: {
            trigger: '.next-section',
            start: 'top 78%',
            once: true,
          },
          defaults: { ease: 'power4.out' },
        })
        .fromTo(
          '.next-label',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6 }
        )
        .fromTo(
          '.next-content h2',
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1 },
          '-=0.3'
        )
        .fromTo(
          '.next-content p',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.55'
        );

      /* Refresh ScrollTrigger after layout */
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        mm.revert();

        nameSplit.revert();

        if (breathTween) breathTween.kill();

        if (onMouseMove) {
          root.removeEventListener('mousemove', onMouseMove);
        }

        if (onMouseLeave) {
          root.removeEventListener('mouseleave', onMouseLeave);
        }
      };
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={rootRef}
      className="portfolio-home"
      id="home"
    >
      {/* =================================================
          HERO SCROLL SPACE
      ================================================== */}

      <section className="hero-scroll-space">

        <div className="hero">

          {/* subtle paper texture */}
          <div className="hero-paper" />

          {/* giant ghost text */}
          <div className="hero-ghost">
            SHAIKAT
          </div>

          {/* top bar */}
          <div className="hero-topbar">

            <span>
              SHAIKAT ZAMAN SHIPON
            </span>

            <span>
              PORTFOLIO / 2026
            </span>

          </div>

          {/* corner labels */}
          <div className="hero-corner hero-corner-left">
            <span>CREATIVE</span>
            <span>TECHNOLOGIST</span>
          </div>

          <div className="hero-corner hero-corner-right">
            <span>DHAKA</span>
            <span>BANGLADESH</span>
          </div>

          {/* PHOTO */}
          <div className="hero-photo-wrap">

            <div className="hero-photo-window">

              <img
                src={MyPic}
                alt="Shaikat Zaman Shipon"
                className="hero-photo"
              />

            </div>

            <svg
              className="photo-corner photo-corner-top"
              viewBox="0 0 42 42"
              aria-hidden="true"
            >
              <path className="corner-draw" d="M40 40 L40 2 L2 2" />
            </svg>

            <svg
              className="photo-corner photo-corner-bottom"
              viewBox="0 0 42 42"
              aria-hidden="true"
            >
              <path className="corner-draw" d="M2 2 L2 40 L40 40" />
            </svg>

          </div>

          {/* =================================================
              MAIN NAME
          ================================================== */}

          <div className="hero-name">

            <div className="name-mask">
              <div className="name-word name-word-one">
                SHAIKAT
              </div>
            </div>

            <div className="name-mask name-middle-mask">
              <div className="name-word name-word-two outline">
                ZAMAN
              </div>
            </div>

            <div className="name-mask">
              <div className="name-word name-word-three">
                SHIPON
              </div>
            </div>

          </div>

          {/* DESCRIPTION */}

          <div className="hero-info">

            <span>
              01 / ABOUT
            </span>

            <p>
              I design and build digital experiences
              where creativity, technology and AI
              come together.
            </p>

          </div>

          {/* ROLE */}

          <div className="hero-footer-info">

            <span className="footer-index">
              01
            </span>

            <span className="footer-line" />

            <span>
              REACT DEVELOPER
            </span>

          </div>

          {/* bottom corners */}

          <div className="hero-corner hero-corner-bottom-left">
            <span>SELECTED WORK</span>
          </div>

          <div className="hero-corner hero-corner-bottom-right">
            <span>OPEN TO OPPORTUNITIES</span>
          </div>

          {/* =================================================
              STATEMENT
          ================================================== */}

          <div className="hero-statement">

            <div className="statement-line statement-one">
              I BUILD
            </div>

            <div className="statement-line statement-two">
              <span className="statement-outline">
                DIGITAL
              </span>
            </div>

            <div className="statement-line statement-three">
              EXPERIENCES.
            </div>

            <div className="statement-sub">
              REACT · UI/UX · AI · FRONTEND
            </div>

          </div>

          {/* scroll cue */}

          <div
            className="hero-scroll"
            role="button"
            tabIndex={0}
            aria-label="Scroll to next section"
            onClick={scrollToNext}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                scrollToNext();
              }
            }}
          >

            <span>
              SCROLL
            </span>

            <span className="scroll-circle">

              <svg
                className="scroll-ring"
                viewBox="0 0 30 30"
                aria-hidden="true"
              >
                <circle className="scroll-ring-track" cx="15" cy="15" r="13" />
                <circle className="scroll-ring-progress" cx="15" cy="15" r="13" />
              </svg>

              <span className="scroll-arrow">↓</span>

            </span>

          </div>

        </div>

      </section>

      {/* =================================================
          NEXT SECTION
      ================================================== */}

      <section className="next-section">

        <div className="next-content">

          <span className="next-label">
            02 / INTRODUCTION
          </span>

          <h2>
            LESS NOISE.
            <br />
            <span>
              MORE INTENTION.
            </span>
          </h2>

          <p>
            Thoughtful interfaces, expressive
            interactions and technology built
            around people.
          </p>

        </div>

      </section>

    </main>
  );
};

export default Home;