/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';

export default function CapabilitiesSection({ capabilities }) {
  return (
<section className="capabilities-section section-wrap" id="capabilities">
          <div className="capabilities-heading">
            <div>
              <SectionLabel number="02">WHAT I CAN HELP BUILD</SectionLabel>
              <h2 className="section-title">From the first screen<br /><span>to the working system.</span></h2>
            </div>
            <p className="section-aside-copy">I can contribute to interface development, backend features, database-backed workflows, integrations, testing and early-stage technical prototypes.</p>
          </div>

          <div className="capabilities-grid">
            {capabilities.map((item, index) => (
              <motion.article
                className="capability-card"
                key={item.number}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
              >
                <div className="capability-card-top"><span>{item.number}</span><span className="capability-mark">↗</span></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="capability-deliverable"><small>CAN CONTRIBUTE TO</small><strong>{item.deliverable}</strong></div>
                <div className="capability-evidence"><small>PROJECT EVIDENCE</small><span>{item.evidence}</span></div>
              </motion.article>
            ))}
          </div>
          <div className="capabilities-footnote"><span>HOW I APPROACH A BUILD</span><p><b>Understand the workflow</b><i>→</i><b>Structure the solution</b><i>→</i><b>Build, test and refine</b></p></div>
        </section>
  );
}
