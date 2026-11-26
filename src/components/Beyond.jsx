
import SectionLabel from './SectionLabel';

export default function BeyondSection({ activityPhotos, volunteerRoles, trainingItems }) {
  return (
    <section className="beyond-section section-wrap" id="beyond">
      <div className="beyond-top">
        <div className="beyond-copy">
          <SectionLabel number="10">LIFE OUTSIDE DEVELOPMENT</SectionLabel>

          <h2>
            Interests beyond<br />
            <span>software development.</span>
          </h2>

          <p>
            Some of the experiences that shaped me happened outside a classroom or a code editor. These photos bring together school events, science activities, cultural programmes, teamwork and student life.
          </p>

          <div className="beyond-highlights">
            <div>
              <span>01</span>
              <strong>Cultural events</strong>
              <small>Dramas, singing, and programmes</small>
            </div>
            <div>
              <span>02</span>
              <strong>Science fairs</strong>
              <small>Team participation and experiments</small>
            </div>
            <div>
              <span>03</span>
              <strong>Competitions</strong>
              <small>Essay, debate, and creative events</small>
            </div>
            <div>
              <span>04</span>
              <strong>Leadership</strong>
              <small>Communication and collaboration</small>
            </div>
          </div>
        </div>

        <div
          className="memory-gallery"
          aria-label="Photos from school and university activities"
        >
          {activityPhotos.map((photo, index) => (
            <a
              className="memory-photo"
              href={photo.src}
              target="_blank"
              rel="noreferrer"
              key={photo.label}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span className="memory-photo-index">0{index + 1}</span>
              <span className="memory-photo-caption">{photo.label}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="beyond-bottom">
        <div className="volunteer-panel">
          <div className="subsection-heading">
            <span>01 / COMMUNITY & SERVICE</span>
            <span className="subsection-rule" />
          </div>

          <p className="beyond-panel-intro">
            A few roles through which I’ve contributed time and effort alongside my studies.
          </p>

          <ul className="volunteer-list" aria-label="Volunteer and community roles">
            {volunteerRoles.map((item, index) => (
              <li className="volunteer-row" key={item.event}>
                <span>0{index + 1}</span>

                <div>
                  <strong>{item.role}</strong>
                  <small>{item.event} · {item.organization}</small>
                </div>

                <span className="volunteer-arrow">↗</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="training-panel">
          <div className="subsection-heading">
            <span>02 / TRAINING & CERTIFICATES</span>
            <span className="subsection-rule" />
          </div>

          <p className="beyond-panel-intro">
            Learning across technology, media, security, and creative practice.
          </p>

          <ul className="training-list" aria-label="Training and certificates">
            {trainingItems.map((item) => (
              <li className="training-entry" key={item.title}>
                <strong>{item.title}</strong>
                <small>{item.provider}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
