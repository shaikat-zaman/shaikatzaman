/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';

export default function RecognitionSection({ recognitions }) {
  return (
<section className="recognition-section section-wrap">
          <div className="recognition-intro">
            <SectionLabel number="11">AWARDS & RECOGNITION</SectionLabel>
            <h2>Awards and milestones<br /><span>that kept me going.</span></h2>
            <p>A few early milestones that encouraged me to keep asking questions and showing up to learn.</p>
          </div>
          <div className="recognition-list">
            {recognitions.map((item, index) => (
              <motion.div
                className="recognition-item"
                key={item.title}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <span className="recognition-count">0{index + 1}</span>
                <div><span className="recognition-type">{item.year}</span><h3>{item.title}</h3><p>{item.detail}</p></div>
                <span className="recognition-star">✳</span>
              </motion.div>
            ))}
          </div>
        </section>
  );
}
