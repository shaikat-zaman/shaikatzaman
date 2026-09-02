import React, { useLayoutEffect, useRef } from 'react';
import './ExtraCurricular.css';

import {
  FaArrowUpRightFromSquare,
} from 'react-icons/fa6';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import e1 from '../../assets/extra/e1.png';
import e2 from '../../assets/extra/e2.png';
import e3 from '../../assets/extra/e3.png';
import e4 from '../../assets/extra/e4.png';
import e5 from '../../assets/extra/e5.png';
import e6 from '../../assets/extra/e6.png';
import e7 from '../../assets/extra/e7.png';
import e8 from '../../assets/extra/e8.png';
import e9 from '../../assets/extra/e9.png';
import e10 from '../../assets/extra/e10.png';

gsap.registerPlugin(ScrollTrigger);

const ExtraCurricular = () => {
  const sectionRef = useRef(null);

  const images = [
    e1, e2, e3, e4, e5,
    e6, e7, e8, e9, e10,
  ];

  const highlights = [
    {
      number: '01',
      title: 'Cultural Events',
      text: 'Dramas, singing and different cultural programmes have been a regular part of my journey.',
    },
    {
      number: '02',
      title: 'Science Fairs',
      text: 'Participated in science fairs from district level to divisional level as part of a team.',
    },
    {
      number: '03',
      title: 'Competitions',
      text: 'Actively participated in essay, debate and other academic and creative competitions.',
    },
    {
      number: '04',
      title: 'Leadership',
      text: 'School and college activities helped me build confidence, communication and leadership skills.',
    },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.extra-kicker', {
        y: 35,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.extra-header',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.extra-title-line', {
        y: 110,
        opacity: 0,
        rotateX: -65,
        stagger: 0.1,
        duration: 1.15,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.extra-header',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.extra-intro', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.extra-intro',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.highlight-item', {
        y: 65,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.highlights-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.gallery-item', {
        y: 90,
        opacity: 0,
        scale: 0.92,
        stagger: 0.09,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.extra-gallery',
          start: 'top 83%',
          once: true,
        },
      });

      gsap.from('.gallery-image', {
        scale: 1.2,
        duration: 1.4,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.extra-gallery',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.to('.extra-watermark', {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      gsap.to('.extra-side-word', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      document.querySelectorAll('.gallery-item').forEach((item, index) => {
        gsap.to(item, {
          y: index % 2 === 0 ? -14 : 14,
          ease: 'none',
          scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.15,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="extra-container"
      id="extra-curricular"
    >
      <div className="extra-watermark">EXTRA</div>

      <div className="extra-side-number">06</div>

      <div className="extra-side-word">
        CULTURE<br />
        &amp; CREATIVITY
      </div>

      <div className="extra-top-rule"></div>

      <header className="extra-header">
        <div className="extra-kicker">
          EXTRA CURRICULAR / BEYOND THE CLASSROOM
        </div>

        <h2 className="extra-title">
          <span className="extra-title-line">Beyond</span>
          <span className="extra-title-line extra-title-outline">
            The Classroom.
          </span>
        </h2>

        <div className="extra-intro">
          <p>
            I have been participating in various extracurricular activities
            since my primary school days alongside my studies. My journey has
            included dramas, singing, cultural programmes, competitions,
            science fairs and different social and creative events.
          </p>

          <p>
            My strong interest in science fairs led me to participate with my
            team from district level to divisional level, where we earned
            recognition. I also actively participate in school and college
            annual functions and different events.
          </p>

          <p>
            These experiences have helped me develop my{' '}
            <strong>leadership</strong>,{' '}
            <strong>communication</strong>, teamwork and confidence while
            encouraging me to stay involved in new challenges.
          </p>
        </div>
      </header>

      <div className="highlights-grid">
        {highlights.map((item) => (
          <article className="highlight-item" key={item.number}>
            <div className="highlight-top">
              <span>{item.number}</span>
              <FaArrowUpRightFromSquare />
            </div>

            <h3>{item.title}</h3>

            <p>{item.text}</p>

            <div className="highlight-line"></div>
          </article>
        ))}
      </div>

      <div className="gallery-heading">
        <span>01 / VISUAL ARCHIVE</span>
        <h3>Moments beyond academics.</h3>
      </div>

      <div className="extra-gallery">
        {images.map((img, index) => (
          <article
            className={`gallery-item gallery-item-${index + 1}`}
            key={index}
          >
            <div className="gallery-index">
              {String(index + 1).padStart(2, '0')}
            </div>

            <div className="gallery-image-wrap">
              <img
                src={img}
                alt={`Extracurricular activity ${index + 1}`}
                className="gallery-image"
              />
            </div>

            <div className="gallery-caption">
              <span>ACTIVITY HIGHLIGHT</span>
              <span>↗</span>
            </div>
          </article>
        ))}
      </div>

      <div className="extra-footer">
        <span>PARTICIPATION</span>
        <span>LEADERSHIP</span>
        <span>CREATIVITY</span>
        <span>TEAMWORK</span>
      </div>
    </section>
  );
};

export default ExtraCurricular;