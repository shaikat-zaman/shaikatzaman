import { createElement } from 'react';
import { FaArrowUpRightFromSquare, FaCheck, FaCopy, FaLocationDot } from 'react-icons/fa6';
import SectionLabel from './SectionLabel';
import ContactForm from './ContactForm';

export default function ContactSection({ socialLinksData, emailCopied, handleCopyEmail, contactEmail }) {
  return (
<section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <SectionLabel number="12" dark>GET IN TOUCH</SectionLabel>
            <div className="contact-grid">
              <div className="contact-main">
                <p className="contact-overline">SOFTWARE DEVELOPMENT · PRODUCT BUILDING · COLLABORATION</p>
                <h2>Have a project<br />in <span>mind?</span></h2>
                <p className="contact-copy">I’m open to software development opportunities, internships and project collaborations. Send a note about the role or idea you have in mind, and include any details that will help me understand the work.</p>
                <div className="contact-email-row">
                  <a className="contact-email" href={`mailto:${contactEmail}`}>{contactEmail} <FaArrowUpRightFromSquare /></a>
                  <button className="copy-email-button" type="button" onClick={handleCopyEmail} aria-label="Copy email address">
                    {emailCopied ? <FaCheck /> : <FaCopy />}
                    <span aria-live="polite">{emailCopied ? 'Email copied' : 'Copy email address'}</span>
                  </button>
                </div>
              </div>
              <div className="contact-side">
                <div className="contact-card-top"><span>ELSEWHERE ON THE INTERNET</span><span>↘</span></div>
                {socialLinksData.map(({ label, href, icon: Icon }) => (
                  <a className="contact-social-link" key={label} href={href} target="_blank" rel="noreferrer">
                    <span>{createElement(Icon)} {label}</span><FaArrowUpRightFromSquare />
                  </a>
                ))}
                <div className="contact-location"><FaLocationDot /><span><small>BASED IN</small><strong>Dhaka, Bangladesh</strong></span></div>
              </div>
            </div>
            <ContactForm />
            <div className="contact-map-block">
              <div className="contact-map-heading"><span>LOCATION</span><strong>Daffodil Smart City, Savar, Dhaka</strong><a href="https://www.google.com/maps/search/?api=1&query=Daffodil+Smart+City+Savar+Dhaka" target="_blank" rel="noreferrer">Open in Google Maps <FaArrowUpRightFromSquare /></a></div>
              <div className="contact-map-frame">
                <iframe
                  title="Daffodil Smart City map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3648.3582572745776!2d90.3179589760714!3d23.876913584000306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c23dd12bbc75%3A0x313d214552eabe56!2sDaffodil%20Smart%20City!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
            <footer className="site-footer">
              <a className="footer-wordmark" href="#top">sz.</a>
              <span>Copyright © 2026 Shaikat Zaman Shipon</span>
              <a href="#top">BACK TO TOP ↑</a>
              <a className="footer-admin-link" href="/admin"></a>
            </footer>
          </div>
        </section>
  );
}
