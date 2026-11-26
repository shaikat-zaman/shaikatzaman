import SectionLabel from './SectionLabel';

export default function ResearchSection() {
  return (
<section className="research-section section-wrap" id="research">
          <div className="research-heading">
            <div>
              <SectionLabel number="06">RESEARCH & HCI</SectionLabel>
              <h2 className="section-title">Research into<br /><span>human-computer interaction.</span></h2>
            </div>
              <p className="section-aside-copy">My research interest is in making computer interaction more accessible, especially for people who may find traditional input methods difficult.</p>
          </div>
          <article className="research-feature">
            <div className="research-visual" aria-hidden="true">
              <div className="research-frame"><div className="research-face"><span className="research-eye eye-left" /><span className="research-eye eye-right" /><span className="research-nose" /><span className="research-mouth" /></div><div className="research-scan scan-one" /><div className="research-scan scan-two" /><div className="research-crosshair">+</div></div>
              <div className="research-visual-label">WEBCAM INPUT / FACE LANDMARKS</div>
            </div>
            <div className="research-copy">
              <div className="research-meta"><span>HUMAN-COMPUTER INTERACTION</span><b>RESEARCH IN PROGRESS</b></div>
              <h3>A Real-Time Webcam-Based Gaze Tracking and Blink Interaction System for Intelligent Human-Computer Interaction</h3>
              <p>Researching a webcam-based interaction approach for more accessible computer control. The work explores a lightweight two-branch model with MediaPipe-derived facial features to estimate gaze direction and recognize intentional blink input.</p>
              <div className="research-tags"><span>MediaPipe Face Mesh</span><span>Computer Vision</span><span>Gaze Tracking</span><span>Blink Interaction</span></div>
              <div className="research-note"><span className="research-note-dot" /> Research direction · Prototype and evaluation work in progress.</div>
            </div>
          </article>
        </section>
  );
}
