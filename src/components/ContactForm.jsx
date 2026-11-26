import { useState } from 'react';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    reason: 'project',
    projectType: 'web-development',
    services: [],
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const toggleService = (service) => setForm((current) => ({
    ...current,
    services: current.services.includes(service)
      ? current.services.filter((item) => item !== service)
      : [...current.services, service],
  }));

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback({ type: '', text: '' });
    try {
      const apiBase = import.meta.env.VITE_API_BASE_URL || '';
      const response = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Your message could not be sent. Please try again.');
      setFeedback({ type: 'success', text: 'Thanks for reaching out. Your message has been received.' });
      setForm({ name: '', email: '', reason: 'project', projectType: 'web-development', services: [], message: '' });
    } catch (error) {
      setFeedback({ type: 'error', text: error.message || 'Connection problem. Please try again in a moment.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="public-contact-form" aria-labelledby="contact-form-title">
      <div className="public-contact-form-heading">
        <div>
          <span className="public-form-kicker">A NOTE IS A GOOD PLACE TO START</span>
          <h3 id="contact-form-title">Tell me what<br /><span>you have in mind.</span></h3>
        </div>
        <p>Share a little context about the opportunity, project or question. I will get back to you by email.</p>
      </div>
      <form className="portfolio-contact-form" onSubmit={submit}>
        <div className="portfolio-form-grid portfolio-form-identity">
          <div className="portfolio-field">
            <label htmlFor="contact-name">Your name <i>*</i></label>
            <input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={120} value={form.name} onChange={(event) => updateField('name', event.target.value)} placeholder="How should I address you?" />
          </div>
          <div className="portfolio-field">
            <label htmlFor="contact-email">Email address <i>*</i></label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={(event) => updateField('email', event.target.value)} placeholder="you@example.com" />
          </div>
        </div>
        <fieldset className="portfolio-fieldset portfolio-form-group">
          <legend>What are you getting in touch about? <i>*</i></legend>
          <div className="portfolio-choice-row">
            {[
              ['project', 'Project collaboration'],
              ['job', 'Job opportunity'],
              ['research', 'Research'],
              ['consultation', 'Consultation'],
              ['general', 'Something else'],
            ].map(([value, label]) => (
              <label className={`portfolio-choice${form.reason === value ? ' selected' : ''}`} key={value}>
                <input type="radio" name="reason" value={value} checked={form.reason === value} onChange={() => updateField('reason', value)} />
                <span className="portfolio-radio-mark" />{label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="portfolio-field portfolio-form-group">
          <label htmlFor="contact-project-type">Project or opportunity type <i>*</i></label>
          <select id="contact-project-type" name="projectType" required value={form.projectType} onChange={(event) => updateField('projectType', event.target.value)}>
            <option value="web-development">Web application / Full-stack development</option>
            <option value="frontend">Frontend development</option>
            <option value="backend-api">Backend, API or database work</option>
            <option value="ai-automation">AI, automation or intelligent systems</option>
            <option value="research">Research collaboration</option>
            <option value="ui-ux">UI/UX and product design</option>
            <option value="other">Other</option>
            <option value="not-sure">Not sure yet</option>
          </select>
        </div>
        <fieldset className="portfolio-fieldset portfolio-form-group">
          <legend>What kind of help might you need?</legend>
          <div className="portfolio-check-grid">
            {['Frontend development', 'Backend & API development', 'Database design', 'UI/UX implementation', 'AI integration & prototyping', 'Technical consultation'].map((service) => (
              <label className={`portfolio-check-choice${form.services.includes(service) ? ' selected' : ''}`} key={service}>
                <input type="checkbox" checked={form.services.includes(service)} onChange={() => toggleService(service)} />
                <span className="portfolio-check-mark">{form.services.includes(service) ? '✓' : ''}</span>{service}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="portfolio-field portfolio-form-group">
          <label htmlFor="contact-message">Your message <i>*</i></label>
          <textarea id="contact-message" name="message" required minLength={15} maxLength={5000} rows={6} value={form.message} onChange={(event) => updateField('message', event.target.value)} placeholder="A few details about the work, timeline or idea would be helpful..." />
          <span className="portfolio-char-count">{form.message.length} / 5000</span>
        </div>
        {feedback.text && <p className={`portfolio-form-feedback ${feedback.type}`} role={feedback.type === 'error' ? 'alert' : 'status'}>{feedback.text}</p>}
        <div className="portfolio-form-submit-row">
          <p>Your details are used only to respond to this enquiry.</p>
          <button type="submit" className="portfolio-submit-button" disabled={submitting}>{submitting ? 'Sending message...' : 'Send message'} <FaArrowUpRightFromSquare /></button>
        </div>
      </form>
    </section>
  );
}

