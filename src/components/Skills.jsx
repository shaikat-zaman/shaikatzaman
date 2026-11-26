import SectionLabel from './SectionLabel';

const appliedContext = {
  'Frontend & interfaces': 'DIU DealZone · bChat · DIU Class Plan',
  'Backend & data': 'DIU DealZone · Remove Drug · DIU Smart Transport',
  'Java & platform work': 'FlagShip',
  'AI, HCI & creative tools': 'Gaze & blink HCI · KYC prototype · AI Overthinking Analyzer',
  'Developer tools & delivery': 'GitHub · Vercel · Render · Cloudflare workflows',
};

export default function SkillsSection({ skillGroups }) {
  return (
    <section className="toolkit-section">
      <div className="section-wrap toolkit-inner">
        <div className="toolkit-intro">
          <SectionLabel number="05" dark>TOOLS & TECHNOLOGIES</SectionLabel>
          <h2>A practical<br /><span>working toolkit.</span></h2>
          <p>These are technologies I have used in projects, coursework, or prototypes - not a claim of equal depth in every tool. I keep learning, and I am comfortable getting into an unfamiliar codebase when the problem calls for it.</p>
        </div>
        <div className="skills-table-wrap">
          <table className="skills-table">
            <thead>
              <tr><th scope="col">Area</th><th scope="col">Technologies</th><th scope="col">Applied in</th></tr>
            </thead>
            <tbody>
              {skillGroups.map((group, index) => (
                <tr key={group.title}>
                  <th scope="row"><span className="skills-table-index">0{index + 1}</span><strong>{group.title}</strong><small>{group.note}</small></th>
                  <td><div className="skills-table-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></td>
                  <td className="skills-table-context">{appliedContext[group.title] || 'Selected portfolio and academic work'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
