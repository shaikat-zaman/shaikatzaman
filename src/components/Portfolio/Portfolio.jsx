import React, { useLayoutEffect, useRef } from 'react';
import './Portfolio.css';

import {
  FaGithub,
  FaExternalLinkAlt,
  FaReact,
  FaPython,
  FaNodeJs,
  FaDatabase,
  FaRobot,
  FaCode,
  FaGlobe,
} from 'react-icons/fa';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import p1 from '../../assets/projects/p1.png';
import p2 from '../../assets/projects/p2.png';
import p3 from '../../assets/projects/p3.png';
import p4 from '../../assets/projects/p4.png';
import p5 from '../../assets/projects/p5.png';
import p6 from '../../assets/projects/p6.png';
import p7 from '../../assets/projects/p7.png';
import p8 from '../../assets/projects/p8.png';
import p9 from '../../assets/projects/p9.png';
import p10 from '../../assets/projects/p10.png';
import p11 from '../../assets/projects/p11.png';
import p12 from '../../assets/projects/p12.png';
import p13 from '../../assets/projects/p13.png';
import p14 from '../../assets/projects/p14.png';
import p15 from '../../assets/projects/p15.png';

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const sectionRef = useRef(null);

  const projects = [
    {
      id: 'dealzone',
      number: '01',
      type: 'FULL-STACK PLATFORM',
      title: 'DIU DealZone',
      shortTitle: 'Campus Buy & Sell',
      desc:
        'A full-featured marketplace built for Daffodil International University students to buy, sell and exchange products through a structured digital platform.',
      longDesc:
        'The project combines frontend interfaces, backend services, database-driven workflows, product management, messaging and review functionality into one connected campus marketplace.',
      image: p13,
      gallery: [p13, p14, p15],
      tech: ['React', 'Node.js', 'Express', 'MySQL'],
      github: 'https://github.com/shaikat-zaman',
      live: 'https://diudealz.shaikatzaman.com.bd/',
      featured: true,
      colorClass: 'project-gold',
      icon: <FaReact />,
    },

    {
      id: 'class-plan',
      number: '02',
      type: 'LIVE WEB PLATFORM',
      title: 'DIU Class Plan',
      shortTitle: 'Student Routine Platform',
      desc:
        'A dedicated routine-viewing platform created for DIU students to access their class schedules in a simple and organized way.',
      longDesc:
        'Designed around fast access, clear schedule presentation and a focused student experience.',
      tech: ['React', 'JavaScript', 'Web UI'],
      live: 'https://routine.bchat.tech/',
      liveOnly: true,
      colorClass: 'project-blue',
      icon: <FaGlobe />,
    },

    {
      id: 'bchat',
      number: '03',
      type: 'DIGITAL PLATFORM',
      title: 'BChat',
      shortTitle: 'Connected Digital Ecosystem',
      desc:
        'A large-scale digital platform bringing communication, social interaction and a broad set of connected services together in one environment.',
      longDesc:
        'The platform is designed around a unified user experience where identity, communication and multiple digital services can coexist in a single ecosystem.',
      tech: ['React', 'Node.js', 'MySQL', 'JavaScript'],
      live: 'https://bchat.tech/',
      liveOnly: true,
      colorClass: 'project-violet',
      icon: <FaCode />,
    },

    {
      id: 'mental-support',
      number: '04',
      type: 'AI / NLP',
      title: 'AI-Based Mental Support Chat System',
      shortTitle: 'AI Conversational System',
      desc:
        'An intelligent chat-based system designed to provide supportive interactions using AI-driven logic and natural language processing.',
      image: p1,
      tech: ['Python', 'AI', 'NLP'],
      github: 'https://github.com/shaikat-zaman',
      colorClass: 'project-green',
      icon: <FaRobot />,
    },

    {
      id: 'campus-mail',
      number: '05',
      type: 'WEB APPLICATION',
      title: 'Campus Mail Hub',
      shortTitle: 'Campus Communication',
      desc:
        'A centralized communication platform designed to make campus-wide messaging and information exchange more organized.',
      image: p4,
      tech: ['Node.js', 'Express', 'MySQL'],
      github: 'https://github.com/shaikat-zaman',
      colorClass: 'project-orange',
      icon: <FaNodeJs />,
    },

    {
      id: 'transport',
      number: '06',
      type: 'DATABASE SYSTEM',
      title: 'DIU Smart Transport Management System',
      shortTitle: 'University Transport',
      desc:
        'A database-driven university transport solution covering booking, management and verification workflows.',
      image: p6,
      tech: ['Node.js', 'Express', 'MySQL'],
      github: 'https://github.com/shaikat-zaman',
      colorClass: 'project-red',
      icon: <FaDatabase />,
    },

    {
      id: 'result-scraper',
      number: '07',
      type: 'AUTOMATION TOOL',
      title: 'Result Scraper Tool',
      shortTitle: 'Academic Automation',
      desc:
        'An automated utility for collecting, processing and presenting academic result information efficiently.',
      image: p3,
      tech: ['Python', 'Web Scraping'],
      github: 'https://github.com/shaikat-zaman',
      colorClass: 'project-cyan',
      icon: <FaPython />,
    },

    {
      id: 'compiler',
      number: '08',
      type: 'ACADEMIC PROJECT',
      title: 'Compiler Phase Solver',
      shortTitle: 'Compiler Visualization',
      desc:
        'An academic application focused on understanding and visualizing different phases of compiler processing.',
      image: p9,
      gallery: [p9, p10, p11, p12],
      tech: ['Python', 'Compiler Design', 'Algorithms'],
      github: 'https://github.com/shaikat-zaman',
      colorClass: 'project-dark',
      icon: <FaCode />,
    },

    {
      id: 'content',
      number: '09',
      type: 'CREATIVE / DIGITAL',
      title: 'Digital Content & Creative Experiments',
      shortTitle: 'Selected Digital Work',
      desc:
        'A collection of experiments and practical digital work combining interface design, creative production and technology.',
      image: p2,
      tech: ['React', 'JavaScript', 'UI Design'],
      github: 'https://github.com/shaikat-zaman',
      colorClass: 'project-pink',
      icon: <FaReact />,
    },

    {
      id: 'database-work',
      number: '10',
      type: 'DATABASE / WEB',
      title: 'Database-Driven Web Projects',
      shortTitle: 'Systems & Interfaces',
      desc:
        'Practical web-based systems focused on structured data, administration, workflow management and responsive interfaces.',
      image: p5,
      tech: ['React', 'Node.js', 'MySQL'],
      github: 'https://github.com/shaikat-zaman',
      colorClass: 'project-brown',
      icon: <FaDatabase />,
    },
  ];

  const compactProjects = [
    projects.find((item) => item.id === 'mental-support'),
    projects.find((item) => item.id === 'campus-mail'),
    projects.find((item) => item.id === 'transport'),
    projects.find((item) => item.id === 'result-scraper'),
  ].filter(Boolean);

  const academicProjects = [
    projects.find((item) => item.id === 'compiler'),
    projects.find((item) => item.id === 'content'),
    projects.find((item) => item.id === 'database-work'),
  ].filter(Boolean);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.portfolio-watermark', {
        x: -160,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.portfolio-kicker', {
        y: 35,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.portfolio-header',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.portfolio-title-line', {
        y: 110,
        opacity: 0,
        rotateX: -65,
        stagger: 0.1,
        duration: 1.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.portfolio-header',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.portfolio-description', {
        y: 35,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.portfolio-header',
          start: 'top 72%',
          once: true,
        },
      });

      gsap.from('.featured-project', {
        y: 100,
        opacity: 0,
        scale: 0.96,
        duration: 1.15,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.featured-project',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.featured-project-image', {
        scale: 1.18,
        duration: 1.45,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.featured-project',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.live-project', {
        y: 85,
        opacity: 0,
        stagger: 0.15,
        duration: 0.95,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.live-projects-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.compact-project-card', {
        y: 75,
        opacity: 0,
        stagger: 0.12,
        duration: 0.85,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.compact-projects-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.academic-project', {
        y: 70,
        opacity: 0,
        stagger: 0.12,
        duration: 0.85,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.academic-projects-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.to('.portfolio-side-word', {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      document.querySelectorAll('.project-image-holder').forEach((image) => {
        gsap.to(image, {
          yPercent: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: image,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="portfolio-container"
      id="portfolio"
    >
      {/* =============================================
          EDITORIAL BACKGROUND
      ============================================== */}

      <div className="portfolio-watermark">
        WORK
      </div>

      <div className="portfolio-side-number">
        05
      </div>

      <div className="portfolio-side-word">
        SELECTED
        <br />
        PROJECTS
      </div>

      <div className="portfolio-top-rule"></div>

      {/* =============================================
          HEADER
      ============================================== */}

      <header className="portfolio-header">
        <div className="portfolio-kicker">
          SELECTED WORK / PRODUCTS / EXPERIMENTS
        </div>

        <h2 className="portfolio-title">
          <span className="portfolio-title-line">
            Selected
          </span>

          <span className="portfolio-title-line portfolio-title-outline">
            Projects.
          </span>
        </h2>

        <p className="portfolio-description">
          A collection of academic, personal and real-world digital
          products built around practical problem solving, modern
          interfaces, backend systems, automation and emerging
          technology.
        </p>
      </header>

      {/* =============================================
          FEATURED PROJECT — DEALZONE
      ============================================== */}

      <div className="featured-project">
        <div className="featured-project-image">
          <div className="featured-project-image-inner">
            <img
              src={projects[0].image}
              alt={projects[0].title}
            />
          </div>

          <div className="featured-image-overlay"></div>

          <div className="featured-badge">
            FEATURED PROJECT
          </div>

          <div className="featured-index">
            01 / 10
          </div>
        </div>

        <div className="featured-project-info">
          <div className="featured-meta">
            <span>{projects[0].type}</span>
            <span>{projects[0].number}</span>
          </div>

          <h3>
            {projects[0].title}
          </h3>

          <div className="featured-rule"></div>

          <p className="featured-desc">
            {projects[0].desc}
          </p>

          <p className="featured-long-desc">
            {projects[0].longDesc}
          </p>

          <div className="featured-gallery">
            {projects[0].gallery.map((img, index) => (
              <div
                className="mini-project-image"
                key={index}
              >
                <img
                  src={img}
                  alt={`${projects[0].title} view ${index + 1}`}
                />
              </div>
            ))}
          </div>

          <div className="featured-tech">
            {projects[0].tech.map((tech) => (
              <span key={tech}>
                {tech}
              </span>
            ))}
          </div>

          <div className="featured-actions">
            <a
              href={projects[0].live}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-project-btn"
            >
              <span>View Live Project</span>
              <span>↗</span>
            </a>

            <a
              href={projects[0].github}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-project-btn"
            >
              <FaGithub />
              <span>Repository</span>
            </a>
          </div>
        </div>
      </div>

      {/* =============================================
          LIVE PRODUCTS
      ============================================== */}

      <div className="portfolio-subheading">
        <div>
          <span>02 / LIVE PRODUCTS</span>
          <h3>Built for real use.</h3>
        </div>

        <p>
          Platforms currently available on the web.
        </p>
      </div>

      <div className="live-projects-grid">
        {projects
          .filter(
            (project) =>
              project.id === 'class-plan' ||
              project.id === 'bchat'
          )
          .map((project) => (
            <article
              className={`live-project ${project.colorClass}`}
              key={project.id}
            >
              <div className="live-project-top">
                <span>
                  {project.number}
                </span>

                <div className="live-project-icon">
                  {project.icon}
                </div>
              </div>

              <div className="live-project-main">
                <div className="live-project-type">
                  {project.type}
                </div>

                <h3>
                  {project.title}
                </h3>

                <div className="live-project-short">
                  {project.shortTitle}
                </div>

                <p>
                  {project.desc}
                </p>

                <div className="live-project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="live-project-bottom">
                <span className="live-status">
                  <span></span>
                  LIVE ON WEB
                </span>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="live-project-link"
                >
                  Open ↗
                </a>
              </div>
            </article>
          ))}
      </div>

      {/* =============================================
          DEVELOPMENT PROJECTS
      ============================================== */}

      <div className="portfolio-subheading development-heading">
        <div>
          <span>03 / DEVELOPMENT</span>
          <h3>Systems I have built.</h3>
        </div>

        <p>
          Web applications, AI, automation and database-driven work.
        </p>
      </div>

      <div className="compact-projects-grid">
        {compactProjects.map((project) => (
          <article
            className={`compact-project-card ${project.colorClass}`}
            key={project.id}
          >
            <div className="compact-project-image">
              <img
                src={project.image}
                alt={project.title}
              />

              <span className="compact-project-number">
                {project.number}
              </span>
            </div>

            <div className="compact-project-content">
              <div className="compact-project-type">
                {project.type}
              </div>

              <h3>
                {project.title}
              </h3>

              <p>
                {project.desc}
              </p>

              <div className="compact-project-footer">
                <div className="compact-project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="compact-github"
                  aria-label={`${project.title} GitHub`}
                >
                  <FaGithub />
                  ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* =============================================
          ACADEMIC / EXPERIMENTAL
      ============================================== */}

      <div className="portfolio-subheading academic-heading">
        <div>
          <span>04 / ACADEMIC & EXPERIMENTAL</span>
          <h3>Learning through building.</h3>
        </div>

        <p>
          Projects created to explore concepts, interfaces and systems.
        </p>
      </div>

      <div className="academic-projects-grid">
        {academicProjects.map((project) => (
          <article
            className="academic-project"
            key={project.id}
          >
            <div className="academic-image-wrap">
              <img
                src={project.image}
                alt={project.title}
              />
            </div>

            <div className="academic-content">
              <div className="academic-top">
                <span>
                  {project.number}
                </span>

                <span>
                  {project.type}
                </span>
              </div>

              <h3>
                {project.title}
              </h3>

              <p>
                {project.desc}
              </p>

              <div className="academic-bottom">
                <div className="academic-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="academic-link"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* =============================================
          FOOTER
      ============================================== */}

      <div className="portfolio-footer">
        <span>
          BUILD / TEST / IMPROVE
        </span>

        <span>
          REACT · PYTHON · NODE · MYSQL
        </span>

        <span>
          2026
        </span>
      </div>
    </section>
  );
};

export default Portfolio;