/* eslint-disable no-unused-vars */
import { createElement, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaArrowDown,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaBars,
  FaCode,
  FaLocationDot,
  FaMoon,
  FaSun,
  FaXmark,
} from 'react-icons/fa6';
import './App.css';
import './PortfolioPolish.css';
import './HeroVideo.css';
import {
  navItems,
  projects,
  capabilities,
  skillGroups,
  education,
  experience,
  recognitions,
  volunteerRoles,
  trainingItems,
  socialLinks,
  personalArchivePhotos,
  contactEmail,
  bchatVenturesUrl,
  contentVideos,
  activityPhotos,
  publicSocialIconMap,
} from './data/portfolioData';
import AboutSection from './components/About';
import CapabilitiesSection from './components/Capabilities';
import VenturesSection from './components/Ventures';
import ProjectsSection from './components/Projects';
import SkillsSection from './components/Skills';
import ResearchSection from './components/Research';
import EducationSection from './components/Education';
import ExperienceSection from './components/Experience';
import ContentGallerySection from './components/ContentGallery';
import BeyondSection from './components/Beyond';
import RecognitionSection from './components/Recognition';
import ContactSection from './components/Contact';

const HERO_VIDEO_SRC =
  'https://res.cloudinary.com/v5mx766e/video/upload/v1795870644/Video_Resume__Shaikat_Zaman_Shipon__Daffodil_international_university.mp4';

function App() {
  const [theme, setTheme] = useState('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [archiveIndex, setArchiveIndex] = useState(0);
  const [socialLinksData, setSocialLinksData] = useState(socialLinks);
  const [videoMuted, setVideoMuted] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    let active = true;
    fetch(`${import.meta.env.VITE_API_BASE_URL || ''}/api/social-links`)
      .then((response) => {
        if (!response.ok) throw new Error('Social links are not available');
        return response.json();
      })
      .then((data) => {
        if (!active || !Array.isArray(data.items)) return;
        setSocialLinksData(data.items.map((item) => ({
          label: item.label,
          href: item.url,
          icon: publicSocialIconMap[item.icon] || FaArrowUpRightFromSquare,
        })));
      })
      .catch(() => { /* Keep the original links visible when the API is offline. */ });
    return () => { active = false; };
  }, []);

  const handleToggleVideoSound = () => {
    const video = videoRef.current;
    if (!video) return;

    // Treat a zero-volume player as muted too, even if muted === false.
    const soundIsOff = video.muted || video.volume === 0;

    if (soundIsOff) {
      // Remove the initial autoplay-mute attribute and enable audio directly
      // inside this user click, so browser autoplay policy does not block it.
      video.defaultMuted = false;
      video.removeAttribute('muted');
      video.muted = false;
      video.volume = 1;
      setVideoMuted(false);

      const playPromise = video.play();
      if (playPromise?.catch) {
        playPromise.catch(() => {
          setVideoMuted(true);
        });
      }
      return;
    }

    video.muted = true;
    setVideoMuted(true);
  };

  const handleCopyEmail = async () => {
    const fallbackCopy = () => {
      const field = document.createElement('textarea');
      field.value = contactEmail;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(field);
      if (!copied) throw new Error('Clipboard copy was not available');
    };

    try {
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(contactEmail);
        } catch {
          fallbackCopy();
        }
      } else {
        fallbackCopy();
      }
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(false);
    }
  };

  return (
    <div className="site-shell" data-theme={theme}>
      <div className="site-noise" aria-hidden="true" />
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Shaikat Zaman Shipon, home">
          <span className="wordmark-monogram">sz.</span>
          <span className="wordmark-name">Shaikat Zaman</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-contact" href="#contact">
            Let’s talk <FaArrowUpRightFromSquare aria-hidden="true" />
          </a>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {navItems.map((item, index) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                <span>0{index + 1}</span>{item.label}<FaArrowUpRightFromSquare />
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <motion.div
              className="availability-pill"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
            >
              <span className="availability-dot" />
              <span>Open to meaningful collaborations</span>
            </motion.div>

            <motion.p
              className="hero-eyebrow"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
            >
              HELLO, I’M SHAIKAT ZAMAN SHIPON
            </motion.p>

            <motion.h1
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              I Make The<br />
              <span className="hero-highlight">digital</span><br />
              Feel<span className="hero-period"> Human.</span>
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
            >
             I work across the full spectrum of software engineering, from designing intuitive user interfaces to developing backend services, APIs, and data-driven systems. My experience includes building applications with React, Node.js, and Python, engineering services with Java and Spring Boot, and exploring computer vision through research.
            </motion.p>

            <div className="hero-specialties" aria-label="Areas of work">
              <span>WEB APPLICATIONS</span><i />
              <span>BACKEND & DATABASES</span><i />
              <span>AI & HCI RESEARCH</span>
            </div>

            <motion.div
              className="hero-buttons"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.54 }}
            >
              <a className="button button-primary" href="#work">
                Explore my work <FaArrowRight />
              </a>
              <a className="button button-quiet" href="#contact">
                Get in touch <FaArrowUpRightFromSquare />
              </a>
            </motion.div>

            <motion.div
              className="hero-socials"
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.68 }}
            >
              <span className="hero-social-caption">FIND ME ONLINE</span>
              {socialLinksData.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                  {createElement(Icon)}
                </a>
              ))}
            </motion.div>
          </div>

                    <motion.div
            className="hero-visual"
            initial={false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-video-wrap">
              <div className="hero-orbit hero-orbit-one" />
              <div className="hero-orbit hero-orbit-two" />

              <div className="hero-video-frame">
                <div className="hero-video-screen">
                  <video
                    ref={videoRef}
                    src={HERO_VIDEO_SRC}
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    onVolumeChange={(event) => {
                      const currentVideo = event.currentTarget;
                      setVideoMuted(currentVideo.muted || currentVideo.volume === 0);
                    }}
                    preload="metadata"
                    aria-label="Video resume of Shaikat Zaman Shipon"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      display: 'block',
                      objectFit: 'cover',
                    }}
                  >
                    Your browser does not support the video tag.
                  </video>
                  <button
                    type="button"
                    onClick={handleToggleVideoSound}
                    aria-label={videoMuted ? 'Turn video sound on' : 'Mute video sound'}
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      zIndex: 5,
                      padding: '9px 13px',
                      border: '1px solid rgba(255,255,255,0.35)',
                      borderRadius: '999px',
                      background: 'rgba(0,0,0,0.68)',
                      color: '#fff',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {videoMuted ? 'Turn sound on' : 'Mute sound'}
                  </button>
                </div>
                <div className="hero-video-caption">
                  <span><i className="hero-video-live" />Video Resume of</span>
                  <span>Shaikat Zaman Shipon</span>
                </div>
              </div>

              <div className="floating-note note-top">
                <span className="note-icon"><FaCode /></span>
                
             
               
               
              </div>
              <div className="visual-index">01 - 12</div>
            </div>
          </motion.div>
          <div className="hero-bottomline">
            <span><FaLocationDot /> BASED IN BANGLADESH</span>
            <a href="#about">SCROLL TO EXPLORE <FaArrowDown /></a>
            <span>PORTFOLIO / 2026</span>
          </div>
        </section>

        <div className="ticker" aria-label="Curiosity, code, creativity, and systems">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, index) => (
              <div className="ticker-group" key={index} aria-hidden={index === 1}>
                <span>PRODUCT THINKING</span><i>✳</i><span>APPLICATION ENGINEERING</span><i>✳</i><span>HUMAN-CENTERED COMPUTING</span><i>✳</i><span>CREATIVE TECHNOLOGY</span><i>✳</i>
              </div>
            ))}
          </div>
        </div>

        <AboutSection archiveIndex={archiveIndex} setArchiveIndex={setArchiveIndex} personalArchivePhotos={personalArchivePhotos} />

        <CapabilitiesSection capabilities={capabilities} />

        <VenturesSection bchatVenturesUrl={bchatVenturesUrl} />

        <ProjectsSection projects={projects} />

        <SkillsSection skillGroups={skillGroups} />

        <ResearchSection />

        <EducationSection education={education} />

        <ExperienceSection experience={experience} />

        <ContentGallerySection contentVideos={contentVideos} />

        <BeyondSection activityPhotos={activityPhotos} volunteerRoles={volunteerRoles} trainingItems={trainingItems} />

        <RecognitionSection recognitions={recognitions} />

        <ContactSection socialLinksData={socialLinksData} emailCopied={emailCopied} handleCopyEmail={handleCopyEmail} contactEmail={contactEmail} />
      </main>
    </div>
  );
}

export default App;
