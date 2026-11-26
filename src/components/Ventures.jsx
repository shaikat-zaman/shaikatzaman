/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import SectionLabel from './SectionLabel';

export default function VenturesSection({ bchatVenturesUrl }) {
  return (
<section className="ventures-section section-wrap" id="ventures">
          <div className="ventures-heading">
            <div>
              <SectionLabel number="03">VENTURES & PRODUCTS</SectionLabel>
              <h2 className="section-title">Ideas that grow<br /><span>beyond one project.</span></h2>
            </div>
            <p className="section-aside-copy">Alongside individual builds, I’m involved in a wider set of products and services under the bChat ecosystem.</p>
          </div>

          <motion.a
            className="ventures-feature"
            href={bchatVenturesUrl}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -6 }}
            transition={{ duration: 0.28 }}
          >
            <div className="ventures-brand-panel">
              <span className="ventures-brand"><b>b</b>Chat<span className="ventures-brand-dot">.</span></span>
              <span className="ventures-brand-caption">VENTURES / PRODUCTS / SERVICES</span>
              <div className="ventures-brand-orbit orbit-one" />
              <div className="ventures-brand-orbit orbit-two" />
              <span className="ventures-brand-mark">b</span>
            </div>
            <div className="ventures-copy-panel">
              <span className="ventures-eyebrow">THE bChat ECOSYSTEM</span>
              <h3>One place to explore<br /><span>all the ventures.</span></h3>
              <p>Visit the ventures page to see the products and services connected to bChat, with links to explore each one.</p>
              <span className="ventures-cta">Explore bChat Ventures <FaArrowUpRightFromSquare /></span>
            </div>
          </motion.a>
        </section>
  );
}
