/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import ArrowLink from './ArrowLink';

export default function ContentGallerySection({ contentVideos }) {
  return (
<section className="content-section section-wrap" id="content">
          <div className="content-heading">
            <div>
              <SectionLabel number="09">VIDEO & CONTENT GALLERY</SectionLabel>
              <h2 className="section-title">Videos and creative work<br /><span>from my own channel.</span></h2>
            </div>
            <p className="section-aside-copy">Selected videos from Facts of Shaikat Zaman. Content creation gives me another way to research a topic, communicate an idea and connect with an audience.</p>
          </div>
          <div className="video-grid">
            {contentVideos.map((video, index) => (
              <motion.article
                className={`video-card${index === 0 ? ' video-card-featured' : ''}`}
                key={video.id}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <div className="video-card-top"><span>VIDEO {video.number}</span><span>FACTS OF SHAIKAT ZAMAN</span></div>
                <div className="video-frame-wrap">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                    title={`Facts of Shaikat Zaman video ${video.number}`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <div className="video-card-bottom"><span>SELECTED CONTENT</span><span>0{index + 1} / 03</span></div>
              </motion.article>
            ))}
          </div>
          <div className="content-channel-cta">
            <div><span>MORE VIDEOS & CREATIVE WORK</span><p>Visit the channel for the full collection.</p></div>
            <ArrowLink href="https://www.youtube.com/@factsofshaikatzaman/featured">Visit my YouTube channel</ArrowLink>
          </div>
        </section>
  );
}
