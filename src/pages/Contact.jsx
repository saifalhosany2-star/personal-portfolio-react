import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import { profile } from '../data/site.js';

const initial = { name: '', email: '', message: '' };
export default function Contact() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState({});
  const onChange = event => { const { name, value } = event.target; setForm(old => ({ ...old, [name]: value })); setStatus(''); setErrors(old => ({ ...old, [name]: '' })); };
  const onSubmit = event => {
    event.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10) nextErrors.message = 'Please write a message of at least 10 characters.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setStatus('Your form is valid. This is a frontend-only demo: no message was sent. Please use the GitHub link to reach out until a contact service is connected.');
      setForm(initial);
    }
  };
  return <>
    <PageHeader kicker="GET IN TOUCH" title={<>Have an idea?<br /><em>Let's talk.</em></>} description="Questions, project ideas, or a friendly conversation — this is the place to start." />
    <section className="section"><div className="container contact-grid"><aside className="contact-aside"><span className="eyebrow dark"><span className="eyebrow-line" />CONTACT DETAILS</span><h2>Great things begin<br />with a <em>conversation.</em></h2><p>Feel free to connect through GitHub. The form demonstrates a React-controlled contact experience and includes basic validation.</p><div className="contact-detail"><span>LOCATION</span><strong>{profile.location}</strong></div><div className="contact-detail"><span>GITHUB</span><a href={profile.github} target="_blank" rel="noreferrer">View my GitHub profile ↗</a></div><div className="demo-disclosure"><strong>Form demo notice</strong><p>This website does not have a backend. Submitting the form validates input locally but does not email or save your message.</p></div></aside>
      <div className="contact-form-wrap"><div className="form-top"><span>01 / CONTACT FORM</span><span className="form-status-dot">REACT FORM</span></div><h3>Send a message</h3><p>Fill out the fields below to try the form.</p><form noValidate onSubmit={onSubmit}>
        <div className="form-row"><div className="field"><label htmlFor="name">Your name <span>*</span></label><input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={onChange} placeholder="Enter your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} required />{errors.name && <small className="error" id="name-error">{errors.name}</small>}</div><div className="field"><label htmlFor="email">Email address <span>*</span></label><input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} required />{errors.email && <small className="error" id="email-error">{errors.email}</small>}</div></div>
        <div className="field"><label htmlFor="message">Your message <span>*</span></label><textarea id="message" name="message" rows="6" value={form.message} onChange={onChange} placeholder="Tell me what you have in mind..." aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} required />{errors.message && <small className="error" id="message-error">{errors.message}</small>}</div>
        <button type="submit" className="btn btn-dark submit-btn">Submit message <span aria-hidden="true">↗</span></button>
        <p className="form-note">* Required fields · Frontend demonstration, no backend</p>{status && <div role="status" className="success-message">{status}</div>}
      </form></div></div></section>
  </>;
}
