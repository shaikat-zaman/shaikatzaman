/* eslint-disable no-unused-vars */
import { AnimatePresence, motion } from 'framer-motion';
import { FaRegLightbulb } from 'react-icons/fa6';
import SectionLabel from './SectionLabel';
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

export default function AboutSection({ archiveIndex, setArchiveIndex, personalArchivePhotos }) {
  return (
<section className="about-section section-wrap" id="about">
          <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
          <div className="about-grid">
            <motion.div
              className="about-heading-wrap"
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65 }}
            >
              <p className="mini-kicker">CODE IS A TOOL. CURIOSITY IS THE ENGINE.</p>
              <h2>Curiosity keeps<br />me <span>building.</span></h2>
              <div className="about-stamp"><FaRegLightbulb /><span>Always learning<br />something new</span></div>
            </motion.div>
            <motion.div
              className="about-copy"
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.12 }}
            >
              <p className="about-lead">
                I’m <strong>Md. Shaikat Zaman Shipon</strong>, a Computer Science and Engineering student at Daffodil International University. I enjoy taking an idea beyond the first screen and understanding how the whole product should work.
              </p>
              <p>
                I like working through the full process: understanding the problem, planning the user flow, building the interface, connecting the backend, structuring the database, and testing the result. I’ve worked on student platforms, marketplace features, mail systems, verification flows, and a Java-based feature-flag platform.
              </p>
              <p>
                Outside development, I create videos through <a href="https://www.youtube.com/@factsofshaikatzaman" target="_blank" rel="noreferrer">Facts of Shaikat Zaman <FaArrowUpRightFromSquare /></a>. Making content has helped me practise research, communication, and explaining ideas clearly.
              </p>
              <div className="about-facts">
                <div><span>01</span><strong>Product engineering</strong><small>Interfaces, APIs and data flows</small></div>
                <div><span>02</span><strong>Systems thinking</strong><small>Workflows, integrations and tooling</small></div>
                <div><span>03</span><strong>Research mindset</strong><small>Prototypes and iterative learning</small></div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="personal-archive"
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6 }}
          >
            <div className="personal-archive-heading">
              <div>
                <span className="archive-kicker">PERSONAL ARCHIVE / 10 PHOTOS</span>
                <h3>Moments from the journey.</h3>
                <p>A few snapshots from school, science projects, community events and the people I have learned alongside.</p>
              </div>
              <div className="archive-controls">
                <span className="archive-counter">{String(archiveIndex + 1).padStart(2, '0')} <i>/</i> 10</span>
                <button type="button" onClick={() => setArchiveIndex((current) => (current - 1 + personalArchivePhotos.length) % personalArchivePhotos.length)} aria-label="Previous archive photo">←</button>
                <button type="button" onClick={() => setArchiveIndex((current) => (current + 1) % personalArchivePhotos.length)} aria-label="Next archive photo">→</button>
              </div>
            </div>
            <div className="personal-archive-viewer">
              <div className="archive-feature-image">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={personalArchivePhotos[archiveIndex].src}
                    src={personalArchivePhotos[archiveIndex].src}
                    alt={personalArchivePhotos[archiveIndex].alt}
                    initial={false}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 1.015, x: -12 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                <span className="archive-feature-label">{personalArchivePhotos[archiveIndex].label}</span>
              </div>
              <div className="archive-thumbnails" aria-label="Choose a personal archive photo">
                {personalArchivePhotos.map((photo, index) => (
                  <button
                    type="button"
                    key={photo.label}
                    className={`archive-thumbnail${archiveIndex === index ? ' is-active' : ''}`}
                    onClick={() => setArchiveIndex(index)}
                    aria-label={`Show photo ${index + 1}: ${photo.label}`}
                    aria-pressed={archiveIndex === index}
                  >
                    <img src={photo.src} alt="" loading="lazy" />
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
  );
}
