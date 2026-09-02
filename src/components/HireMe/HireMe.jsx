import React, { useLayoutEffect, useRef } from 'react';
import './HireMe.css';

import {
  FaCode,
  FaRobot,
  FaVideo,
  FaPaperPlane,
} from 'react-icons/fa';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HireMe = () => {
  const sectionRef = useRef(null);

  const services = [
    {
      id: 1,
      number: '01',
      title: 'Web Development',
      label: 'FRONTEND / UI / INTERACTION',
      desc: 'Building modern, responsive, and interactive web interfaces using React, JavaScript, Tailwind CSS, and Framer Motion. I focus on performance, clean UI, and smooth user experience.',
      icon: <FaCode />,
    },
    {
      id: 2,
      number: '02',
      title: 'AI-Enhanced Workflows',
      label: 'AI / PROMPT ENGINEERING / PRODUCTIVITY',
      desc: 'Leveraging prompt engineering and modern AI tools to improve productivity, content creation, and user experiences. I focus on practical AI use rather than hype.',
      icon: <FaRobot />,
    },
    {
      id: 3,
      number: '03',
      title: 'Content Creation',
      label: 'VIDEO / VISUAL / DIGITAL STORYTELLING',
      desc: 'Creating engaging tech content, UI-focused visuals, short videos, and digital storytelling. I simplify complex technical ideas into clear and creative content.',
      icon: <FaVideo />,
    },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Background text
      gsap.from('.hire-watermark', {
        x: -140,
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
      gsap.from('.hire-kicker', {
        y: 35,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.hire-header',
          start: 'top 82%',
          once: true,
        },
      });

      // Title
      gsap.from('.hire-title-line', {
        y: 110,
        opacity: 0,
        rotateX: -65,
        stagger: 0.1,
        duration: 1.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.hire-header',
          start: 'top 82%',
          once: true,
        },
      });

      // Intro
      gsap.from('.hire-intro', {
        y: 40,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.hire-header',
          start: 'top 72%',
          once: true,
        },
      });

      // Service cards
      gsap.from('.service-card', {
        y: 100,
        opacity: 0,
        scale: 0.94,
        rotateY: -10,
        stagger: 0.15,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 82%',
          once: true,
        },
      });

      // Service icons
      gsap.from('.service-icon', {
        scale: 0.25,
        rotation: -25,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'back.out(1.8)',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 78%',
          once: true,
        },
      });

      // Card bottom lines
      gsap.from('.service-card-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        stagger: 0.12,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 74%',
          once: true,
        },
      });

      // CTA
      gsap.from('.hire-cta-box', {
        y: 80,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.hire-cta-box',
          start: 'top 84%',
          once: true,
        },
      });

      // CTA text
      gsap.from('.cta-kicker, .cta-title, .cta-copy, .email-btn', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.hire-cta-box',
          start: 'top 78%',
          once: true,
        },
      });

      // Side word parallax
      gsap.to('.hire-side-word', {
        yPercent: -17,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      // Card parallax
      const cards = sectionRef.current.querySelectorAll('.service-card');

      cards.forEach((card, index) => {
        gsap.to(card, {
          y: index % 2 === 0 ? -16 : 16,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hire-container"
      id="hire"
    >
      {/* Editorial Background */}
      <div className="hire-watermark">
        HIRE
      </div>

      <div className="hire-side-number">
        09
      </div>

      <div className="hire-side-word">
        LET'S
        <br />
        BUILD
      </div>

      <div className="hire-top-rule"></div>

      {/* Header */}
      <header className="hire-header">
        <div className="hire-kicker">
          SERVICES / COLLABORATION / AVAILABILITY
        </div>

        <h2 className="hire-title">
          <span className="hire-title-line">
            Let's Build
          </span>

          <span className="hire-title-line hire-title-outline">
            Something.
          </span>
        </h2>

        <p className="hire-intro">
          Looking for a creative frontend developer and UI-focused
          problem solver? I’m available for freelance projects,
          collaborations, and full-time roles. Let’s build clean,
          modern, and meaningful digital experiences together.
        </p>
      </header>

      {/* Services */}
      <div className="services-grid">
        {services.map((service) => (
          <article
            className="service-card"
            key={service.id}
          >
            <div className="service-top">
              <span className="service-number">
                {service.number}
              </span>

              <div className="service-icon">
                {service.icon}
              </div>
            </div>

            <div className="service-content">
              <span className="service-label">
                {service.label}
              </span>

              <h3>
                {service.title}
              </h3>

              <p>
                {service.desc}
              </p>
            </div>

            <div className="service-bottom">
              <span>
                AVAILABLE
              </span>

              <span className="service-arrow">
                ↗
              </span>
            </div>

            <div className="service-card-line"></div>
          </article>
        ))}
      </div>

      {/* CTA */}
      <div className="hire-cta-box">
        <div className="cta-kicker">
          NEXT PROJECT / LET'S TALK
        </div>

        <h3 className="cta-title">
          Have a project
          <br />
          in mind?
        </h3>

        <p className="cta-copy">
          Tell me about your idea, project or collaboration.
          Let's turn it into something useful, beautiful and
          memorable.
        </p>

        <a
          href="mailto:info.shaikatzaman@gmail.com"
          className="email-btn"
        >
          <FaPaperPlane />

          <span>
            Send Mail to Shaikat
          </span>

          <span className="email-btn-arrow">
            ↗
          </span>
        </a>
      </div>

      {/* Footer */}
      <div className="hire-footer">
        <span>WEB</span>
        <span>AI</span>
        <span>CONTENT</span>
        <span>COLLABORATION</span>
      </div>
    </section>
  );
};

export default HireMe;