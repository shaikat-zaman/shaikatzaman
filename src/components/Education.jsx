
/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa6';
import SectionLabel from './SectionLabel';

export default function EducationSection({ education }) {
  return (
    <section className="journey-section section-wrap" id="journey">
      <div className="section-heading-row journey-header">
        <div>
          <SectionLabel number="07">EDUCATION</SectionLabel>
          <h2 className="section-title">
            My academic<br />
            <span>background.</span>
          </h2>
        </div>

        <div className="journey-caption">
          <FaGraduationCap />
          <span>
            Computer Science & Engineering<br />
            Daffodil International University
          </span>
        </div>
      </div>

      <div className="journey-columns">
        <div className="timeline-column">
          <div className="subsection-heading">
            <span>01 / EDUCATION</span>
            <span className="subsection-rule" />
          </div>

          <ol className="timeline-list" aria-label="Education timeline">
            {education.map((item, index) => (
              <motion.li
                className="timeline-item"
                key={item.date}
                initial={false}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="timeline-marker">
                  <span />
                </div>

                <div className="timeline-content">
                  <span className="timeline-date">
                    {item.date}
                    {item.current && <i>IN PROGRESS</i>}
                  </span>

                  <h3>{item.title}</h3>
                  <strong>{item.place}</strong>
                  <p>{item.detail}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
