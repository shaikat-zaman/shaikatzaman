/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';

export default function ExperienceSection({ experience }) {
  return (
<section className="experience-section section-wrap" id="experience">
          <div className="experience-heading">
            <div>
              <SectionLabel number="08">WORK EXPERIENCE</SectionLabel>
              <h2 className="section-title">Professional and campus<br /><span>work experience.</span></h2>
            </div>
            <p className="section-aside-copy">These are roles I have held with Oraimo Bangladesh, Daraz Bangladesh and Ajker Deal. They sit alongside my academic projects and independent product work.</p>
          </div>
          <div className="experience-cards">
            {experience.map((item, index) => (
              <motion.article
                className="experience-card"
                key={item.organization}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <div className="experience-card-image">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  <span>0{index + 1}</span>
                </div>
                <div className="experience-card-copy">
                  <span className="experience-type">{item.type}</span>
                  <h3>{item.role}</h3>
                  <p>{item.organization}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
  );
}
