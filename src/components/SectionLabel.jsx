export default function SectionLabel({ number, children, dark = false }) {
  return (
    <div className={`section-label${dark ? ' section-label-dark' : ''}`}>
      <span className="section-label-number">{number}</span>
      <span className="section-label-line" />
      <span>{children}</span>
    </div>
  );
}
