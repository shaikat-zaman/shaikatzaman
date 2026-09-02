import React, { useLayoutEffect, useRef } from 'react';
import './Achievement.css';

import {
  FaTrophy,
  FaMedal,
  FaUniversity,
  FaMicroscope,
  FaPenNib,
  FaStar,
} from 'react-icons/fa';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Achievement = () => {
  const sectionRef = useRef(null);

  const achievements = [
    {
      id: 1,
      number: '01',
      title: 'Government Scholarship',
      tag: 'Class Five / Upazila Level',
      desc: 'Secured the 2nd Position at the Upazila level in Class Five and was awarded a Government Scholarship for academic excellence.',
      icon: <FaMedal />,
    },
    {
      id: 2,
      number: '02',
      title: 'National Biology Festival 2021',
      tag: 'Regional Phase / 2nd Position',
      desc: 'Secured the 2nd Position in the regional phase of the National Biology Festival 2021 organized by Higgsino Science Society.',
      icon: <FaMicroscope />,
    },
    {
      id: 3,
      number: '03',
      title: 'District Science Fair',
      tag: '1st Place',
      desc: 'Attained 1st Place in the district-level science fair, showcasing innovative scientific projects and problem-solving skills.',
      icon: <FaTrophy />,
    },
    {
      id: 4,
      number: '04',
      title: 'Consistent Academic Excellence',
      tag: 'PSC to University',
      desc: 'Alhamdulillah, currently studying in university after maintaining satisfactory results throughout PSC, JSC, SSC, and HSC.',
      icon: <FaUniversity />,
    },
    {
      id: 5,
      number: '05',
      title: 'Debate & Essay Competitions',
      tag: '1st Place / Multiple Events',
      desc: 'Achieved 1st Place in various classes for Essay Writing and Debate Competitions, demonstrating strong communication skills.',
      icon: <FaPenNib />,
    },
    {
      id: 6,
      number: '06',
      title: 'Primary School Scholarship',
      tag: 'Kindergarten Association',
      desc: 'Awarded scholarships in primary school for achieving outstanding marks in Kindergarten Association exams.',
      icon: <FaStar />,
    },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // ---------------------------------------------
      // Watermark animation
      // ---------------------------------------------
      gsap.from('.achievement-watermark', {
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

      // ---------------------------------------------
      // Kicker animation
      // ---------------------------------------------
      gsap.from('.achieve-kicker', {
        y: 35,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.achieve-header',
          start: 'top 82%',
          once: true,
        },
      });

      // ---------------------------------------------
      // Main title animation
      // ---------------------------------------------
      gsap.from('.achieve-title-line', {
        y: 100,
        opacity: 0,
        rotateX: -65,
        stagger: 0.1,
        duration: 1.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.achieve-header',
          start: 'top 82%',
          once: true,
        },
      });

      // ---------------------------------------------
      // Header paragraph
      // ---------------------------------------------
      gsap.from('.achieve-header-copy', {
        y: 35,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.achieve-header',
          start: 'top 75%',
          once: true,
        },
      });

      // ---------------------------------------------
      // Cards entrance
      // ---------------------------------------------
      gsap.from('.achieve-card', {
        y: 90,
        opacity: 0,
        rotateY: -10,
        scale: 0.96,
        stagger: 0.13,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.achieve-grid',
          start: 'top 82%',
          once: true,
        },
      });

      // ---------------------------------------------
      // Icons entrance
      // ---------------------------------------------
      gsap.from('.achieve-icon', {
        scale: 0.3,
        rotation: -25,
        opacity: 0,
        stagger: 0.12,
        duration: 0.75,
        ease: 'back.out(1.8)',
        scrollTrigger: {
          trigger: '.achieve-grid',
          start: 'top 78%',
          once: true,
        },
      });

      // ---------------------------------------------
      // Gold card lines
      // ---------------------------------------------
      gsap.from('.achieve-card-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        stagger: 0.12,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.achieve-grid',
          start: 'top 75%',
          once: true,
        },
      });

      // ---------------------------------------------
      // Background side text parallax
      // ---------------------------------------------
      gsap.to('.achievement-side-word', {
        yPercent: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      // ---------------------------------------------
      // Individual card parallax
      // ---------------------------------------------
      const cards = sectionRef.current.querySelectorAll('.achieve-card');

      cards.forEach((card, index) => {
        gsap.to(card, {
          y: index % 2 === 0 ? -15 : 15,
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
      className="achievement-container"
      id="achievement"
    >
      {/* ---------------------------------------------
          Editorial Background
      --------------------------------------------- */}
      <div className="achievement-watermark">
        ACHIEVE
      </div>

      <div className="achievement-side-number">
        07
      </div>

      <div className="achievement-side-word">
        EXCELLENCE
        <br />
        RECOGNITION
      </div>

      <div className="achievement-top-rule"></div>

      {/* ---------------------------------------------
          Header
      --------------------------------------------- */}
      <header className="achieve-header">
        <div className="achieve-kicker">
          ACADEMIC / COMPETITIONS / RECOGNITION
        </div>

        <h2 className="achieve-title">
          <span className="achieve-title-line">
            Academic
          </span>

          <span className="achieve-title-line achieve-title-outline">
            Achievements.
          </span>
        </h2>

        <p className="achieve-header-copy">
          Milestones gathered through academic excellence,
          scientific curiosity, competitions and a continuous
          willingness to learn, participate and improve.
        </p>
      </header>

      {/* ---------------------------------------------
          Achievement Grid
      --------------------------------------------- */}
      <div className="achieve-grid">
        {achievements.map((item) => (
          <article
            className="achieve-card"
            key={item.id}
          >
            {/* Card Top */}
            <div className="achieve-card-top">
              <span className="achieve-number">
                {item.number}
              </span>

              <div className="achieve-icon">
                {item.icon}
              </div>
            </div>

            {/* Card Content */}
            <div className="achieve-content">
              <span className="achieve-tag">
                {item.tag}
              </span>

              <h3>
                {item.title}
              </h3>

              <p>
                {item.desc}
              </p>
            </div>

            {/* Card Bottom */}
            <div className="achieve-card-bottom">
              <span>
                ACADEMIC MILESTONE
              </span>

              <span className="achieve-arrow">
                ↗
              </span>
            </div>

            {/* Gold Line */}
            <div className="achieve-card-line"></div>
          </article>
        ))}
      </div>

      {/* ---------------------------------------------
          Footer
      --------------------------------------------- */}
      <div className="achievement-footer">
        <span>DISCIPLINE</span>
        <span>CURIOSITY</span>
        <span>EXCELLENCE</span>
        <span>PROGRESS</span>
      </div>
    </section>
  );
};

export default Achievement;