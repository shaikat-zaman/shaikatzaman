/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import ArrowLink from './ArrowLink';
import SectionLabel from './SectionLabel';

export default function ProjectsSection({ projects }) {
  return (
<section className="work-section section-wrap" id="work">
          <div className="section-heading-row">
            <div>
              <SectionLabel number="04">PROJECTS & BUILDS</SectionLabel>
              <h2 className="section-title">A selection of work<br /><span>across different areas.</span></h2>
            </div>
            <p className="section-aside-copy">These projects show the range of work I’ve been involved in, from live student platforms to backend systems, Java tooling, identity flows and academic builds. The status on each card tells you where it stands.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                className={`project-card${project.featured ? ' project-featured' : ''}`}
                key={project.number}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (index % 2) * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <div className={`project-image-wrap${project.visualType ? ` project-visual-${project.visualType}` : ''}`}>
                  {project.image ? (
                    <img src={project.image} alt={project.alt} loading="lazy" />
                  ) : project.visualType === 'ecosystem' ? (
                    <div className="ecosystem-art" aria-label="Illustrative bChat connected digital services visual">
                      <div className="ecosystem-orbit orbit-a" />
                      <div className="ecosystem-orbit orbit-b" />
                      <div className="ecosystem-center">b<span>Chat</span></div>
                      <div className="ecosystem-chip chip-a">IDENTITY</div>
                      <div className="ecosystem-chip chip-b">CAMPUS</div>
                      <div className="ecosystem-chip chip-c">SERVICES</div>
                      <div className="ecosystem-chip chip-d">COMMUNITY</div>
                      <div className="ecosystem-caption">bChat / CONNECTED STUDENT SERVICES</div>
                    </div>
                  ) : project.visualType === 'routine' ? (
                    <div className="routine-art" aria-label="Illustrative weekly class routine visual">
                      <div className="routine-window">
                        <div className="routine-window-top"><span /> <span /> <span /><b>WEEKLY CLASS PLAN</b></div>
                        <div className="routine-window-body">
                          <div className="routine-side"><b>MON</b><b>TUE</b><b>WED</b><b>THU</b><b>FRI</b></div>
                          <div className="routine-columns">
                            <i /><i /><i /><i />
                            <span /><span /><span /><span /><span /><span />
                          </div>
                        </div>
                      </div>
                      <div className="routine-sticker">LESS<br />STRESS.<br /><b>MORE<br />FOCUS.</b></div>
                    </div>
                  ) : project.visualType === 'flagship' ? (
                    <div className="flagship-art" aria-label="Illustrative feature flag management console">
                      <div className="flagship-topbar"><span className="flagship-brand">flagship<span>.</span></span><span>CONTROL PLANE</span><b>ILLUSTRATIVE UI</b></div>
                      <div className="flagship-layout">
                        <div className="flagship-sidebar"><i /><i /><i /><i /><span /></div>
                        <div className="flagship-main">
                          <div className="flagship-heading"><span>PROJECT / WEB-APP</span><strong>Feature flags</strong><small>Manage releases with intention.</small></div>
                          <div className="flagship-summary"><span><b>Boolean</b><small>FLAG VALUE</small></span><span><b>JSON</b><small>STRUCTURED VALUE</small></span><span><b>Gradual</b><small>ROLLOUT MODE</small></span></div>
                          <div className="flagship-row"><span className="flagship-switch on" /><span><b>checkout_v2</b><small>BOOLEAN · PRODUCTION</small></span><em>ENABLED</em></div>
                          <div className="flagship-row"><span className="flagship-switch" /><span><b>new_dashboard</b><small>BOOLEAN · STAGING</small></span><em>DISABLED</em></div>
                          <div className="flagship-row"><span className="flagship-switch on" /><span><b>search_experiment</b><small>ROLLOUT · 2 VARIANTS</small></span><em>ACTIVE</em></div>
                        </div>
                      </div>
                      <div className="flagship-caption">FEATURE MANAGEMENT / CONCEPTUAL PROJECT VISUAL</div>
                    </div>
                  ) : project.visualType === 'drugsignal' ? (
                    <div className="drugsignal-art" aria-label="Illustrative anonymous report moderation interface">
                      <div className="drugsignal-top"><span>DRUG<span>SIGNAL</span></span><small>REPORTING WORKFLOW</small></div>
                      <div className="drugsignal-heading"><b>Review queue</b><span>ADMIN VIEW</span></div>
                      <div className="drugsignal-stats"><div><small>INTAKE</small><b>Anonymous</b></div><div><small>MODERATION</small><b>Review</b></div><div><small>DECISION</small><b>Publish</b></div></div>
                      <div className="drugsignal-report"><span className="report-state review" /><div><b>Anonymous submission</b><small>Optional details · Trackable reference</small></div><em>REVIEW</em></div>
                      <div className="drugsignal-report"><span className="report-state pending" /><div><b>Submission awaiting review</b><small>Visible to authorized moderators</small></div><em>PENDING</em></div>
                      <div className="drugsignal-note">ILLUSTRATIVE MODERATION CONSOLE · NO REAL REPORT DATA</div>
                    </div>
                  ) : project.visualType === 'kyc' ? (
                    <div className="kyc-art" aria-label="Illustrative KYC identity-document and selfie verification interface">
                      <div className="kyc-top"><span>KYC VERIFICATION</span><b>ID + SELFIE</b></div>
                      <div className="kyc-workspace">
                        <div className="kyc-id-card"><small>IDENTITY DOCUMENT</small><div className="kyc-avatar" /><div className="kyc-lines"><i /><i /><i /></div><span>DOCUMENT CAPTURE</span></div>
                        <div className="kyc-flow"><div className="kyc-step done"><i>✓</i><span><b>Capture document</b><small>Image received</small></span></div><div className="kyc-step done"><i>✓</i><span><b>Read details</b><small>OCR-assisted check</small></span></div><div className="kyc-step active"><i>03</i><span><b>Take a selfie</b><small>Account verification</small></span></div></div>
                      </div>
                      <div className="kyc-caption">KYC FLOW / ILLUSTRATIVE INTERFACE</div>
                    </div>
                  ) : null}
                  <span className="project-number">{project.number}</span>
                  {project.link && (
                    <a className="project-image-arrow" href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>
                      <FaArrowUpRightFromSquare />
                    </a>
                  )}
                </div>
                {project.screens?.length > 0 && (
                  <div className="project-screen-strip" aria-label={`${project.name} additional screenshots`}>
                    {project.screens.map((screen, screenIndex) => (
                      <a href={screen} key={`${project.number}-screen-${screenIndex}`} target="_blank" rel="noreferrer" aria-label={`Open additional ${project.name} screenshot ${screenIndex + 1}`}>
                        <img src={screen} alt={`${project.name} additional screen ${screenIndex + 1}`} loading="lazy" />
                        <span>SCREEN 0{screenIndex + 1}</span>
                      </a>
                    ))}
                  </div>
                )}
                <div className="project-card-body">
                  <div className="project-meta"><span>{project.category}</span><span className={`project-status status-${project.statusClass}`}>{project.status}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <div className="project-focus"><small>CORE FOCUS</small><span>{project.focus}</span></div>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  {project.link ? <ArrowLink href={project.link}>{project.linkLabel}</ArrowLink> : <span className="project-in-progress">{project.status === 'IN DEVELOPMENT' ? 'Currently in development' : project.status.includes('PROTOTYPE') ? 'Prototype work - details available on request' : 'Project details available on request'}</span>}
                </div>
              </motion.article>
            ))}
          </div>
          <div className="work-footnote">
            <span>PROJECT LINKS ARE SHOWN WHERE A PUBLIC LIVE VERSION IS AVAILABLE</span>
            <ArrowLink href="https://github.com/shaikat-zaman">View GitHub profile</ArrowLink>
          </div>
          <p className="project-visual-note">A small number of visual previews are illustrative when a project screenshot is not available. They are labelled as such and are not presented as live product captures.</p>
        </section>
  );
}
