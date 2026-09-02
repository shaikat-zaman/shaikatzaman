import React, { useLayoutEffect, useRef } from 'react';
import './Volunteer.css';

import { FaBusAlt, FaSmokingBan, FaHandHoldingHeart } from 'react-icons/fa';
import { BiDonateBlood } from 'react-icons/bi';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Volunteer = () => {
  const sectionRef = useRef(null);

  const volunteerData = [
    {
      id: 1,
      number: '01',
      role: 'Organising Committee Member',
      event: 'Annual Educational Tour',
      organization: 'Sherwood Int. Pvt. School & College',
      icon: <FaBusAlt />,
    },
    {
      id: 2,
      number: '02',
      role: 'Publicity & Publications Editor',
      event: 'Anti Smoking Organization',
      organization: 'Bogura',
      icon: <FaSmokingBan />,
    },
    {
      id: 3,
      number: '03',
      role: 'Publicity & Publications Editor',
      event: 'Hand for Humanitarian Help',
      organization: 'Sherwood Int. Pvt. School & College',
      icon: <FaHandHoldingHeart />,
    },
    {
      id: 4,
      number: '04',
      role: 'Executive Member',
      event: 'Blood Donation Service',
      organization: 'TMSS Public School And College',
      icon: <BiDonateBlood />,
    },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.vol-card');
      const icons = gsap.utils.toArray('.vol-icon');
      const lines = gsap.utils.toArray('.vol-card-line');

      gsap.from('.vol-watermark', {
        x: -120,
        opacity: 0,
        duration: 1.6,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.vol-kicker', {
        y: 35,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.volunteer-header',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.volunteer-title .title-line', {
        y: 100,
        opacity: 0,
        rotateX: -70,
        transformOrigin: '50% 100%',
        stagger: 0.1,
        duration: 1.15,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.volunteer-header',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.volunteer-desc', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.volunteer-desc',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from(cards, {
        y: 100,
        opacity: 0,
        rotateY: -12,
        stagger: 0.16,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.vol-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from(icons, {
        scale: 0.3,
        rotation: -30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'back.out(1.8)',
        scrollTrigger: {
          trigger: '.vol-grid',
          start: 'top 75%',
          once: true,
        },
      });

      gsap.from(lines, {
        scaleX: 0,
        transformOrigin: 'left center',
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.vol-grid',
          start: 'top 72%',
          once: true,
        },
      });

      gsap.to('.vol-side-word', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      cards.forEach((card, index) => {
        gsap.to(card, {
          y: index % 2 === 0 ? -16 : 16,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="volunteer-container"
      id="volunteer"
    >
      {/* Background editorial elements */}
      <div className="vol-watermark">VOLUNTEER</div>

      <div className="vol-side-number">05</div>

      <div className="vol-side-word">
        SOCIAL<br />
        IMPACT
      </div>

      <div className="vol-top-rule"></div>

      {/* Header */}
      <div className="volunteer-header">
        <div className="vol-kicker">
          VOLUNTARY WORK / SOCIAL CONTRIBUTION
        </div>

        <h2 className="volunteer-title">
          <span className="title-line">Voluntary</span>
          <span className="title-line title-outline">Works.</span>
        </h2>

        <p className="volunteer-desc">
          I strive to engage with various volunteer clubs alongside my
          academic journey. I make efforts to dedicate whatever time I can
          manage to assist and collaborate with people, participating in
          social activities that focus on helping others and contributing
          positively to the community.
        </p>
      </div>

      {/* Cards */}
      <div className="vol-grid">
        {volunteerData.map((item, index) => (
          <article
            className={`vol-card ${
              index % 2 === 0 ? 'vol-card-left' : 'vol-card-right'
            }`}
            key={item.id}
          >
            <div className="vol-card-top">
              <span className="vol-number">{item.number}</span>

              <div className="vol-icon">
                {item.icon}
              </div>
            </div>

            <div className="vol-card-content">
              <div className="vol-event">{item.event}</div>

              <h3 className="vol-role">{item.role}</h3>

              <p className="vol-org">{item.organization}</p>
            </div>

            <div className="vol-card-bottom">
              <span className="vol-small-label">
                COMMUNITY / SERVICE
              </span>

              <span className="vol-arrow">↗</span>
            </div>

            <div className="vol-card-line"></div>
          </article>
        ))}
      </div>

      <div className="volunteer-footer">
        <span>COMMUNITY</span>
        <span>COLLABORATION</span>
        <span>HUMANITY</span>
      </div>
    </section>
  );
};

export default Volunteer;