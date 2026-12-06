import { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, AlertCircle, LoaderCircle, ShieldCheck } from 'lucide-react';
import { treatments } from '../data/site';

const initial = { fullName: '', phone: '', email: '', treatment: '', dentist: '', date: '', time: '', message: '', consent: false, website: '' };
const indianMobile = /^[6-9]\d{9}$/;
const validEmail = value => !value || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

export default function AppointmentForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [loading, setLoading] = useState(false);
  const minDate = useMemo(() => { const now = new Date(); return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }, []);
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));

  async function submit(event) {
    event.preventDefault();
    setStatus({ type: 'idle', message: '' });
    if (!form.fullName.trim() || !form.phone.trim() || !form.treatment || !form.date || !form.time || !form.consent) {
      setStatus({ type: 'error', message: 'Please complete all required fields and accept the privacy notice.' }); return;
    }
    const digits = form.phone.replace(/\D/g, '');
    if (!indianMobile.test(digits)) { setStatus({ type: 'error', message: 'Enter a valid 10-digit Indian mobile number.' }); return; }
    if (!validEmail(form.email)) { setStatus({ type: 'error', message: 'Enter a valid email address or leave the field blank.' }); return; }
    if (form.date < minDate) { setStatus({ type: 'error', message: 'Please choose today or a future date.' }); return; }
    setLoading(true);
    try {
      const response = await fetch('/api/appointments', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, phone: digits }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'The appointment request could not be sent. Please contact the clinic directly.');
      setStatus({ type: 'success', message: data.message || 'Your appointment request has been received. The clinic will contact you to confirm availability.' });
      setForm(initial);
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Unable to connect. Please try again or contact the clinic directly.' });
    } finally { setLoading(false); }
  }

  return <form className="form-card" onSubmit={submit} noValidate>
    <div className="form-heading"><span className="eyebrow">Appointment request</span><h2>Tell us how we can help</h2><p>Share your preferred date and time. The clinic will contact you to confirm the appointment.</p></div>
    <div className="form-grid">
      <label>Full name <em>*</em><input value={form.fullName} onChange={e => update('fullName', e.target.value)} placeholder="Your full name" autoComplete="name" maxLength={100} required /></label>
      <label>Mobile number <em>*</em><div className="phone-input"><span>+91</span><input value={form.phone} onChange={e => update('phone', e.target.value.replace(/[^0-9 +()-]/g, ''))} placeholder="10-digit mobile number" inputMode="numeric" autoComplete="tel-national" maxLength={16} required /></div></label>
      <label>Email address <small>(optional)</small><input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com" autoComplete="email" maxLength={150} /></label>
      <label>Preferred treatment <em>*</em><select value={form.treatment} onChange={e => update('treatment', e.target.value)} required><option value="">Choose a service</option>{treatments.map(t => <option key={t.slug} value={t.name}>{t.name}</option>)}<option value="Not sure / Consultation">Not sure / Consultation</option></select></label>
      <label>Preferred dentist <small>(optional)</small><input value={form.dentist} onChange={e => update('dentist', e.target.value)} placeholder="Name, if known" maxLength={100} /></label>
      <label>Preferred date <em>*</em><input type="date" min={minDate} value={form.date} onChange={e => update('date', e.target.value)} required /></label>
      <label>Preferred time <em>*</em><select value={form.time} onChange={e => update('time', e.target.value)} required><option value="">Select a time</option><option>Morning (9 AM – 12 PM)</option><option>Afternoon (12 PM – 3 PM)</option><option>Evening (3 PM – 7 PM)</option><option>Flexible</option></select></label>
      <label className="full-field">Anything else we should know? <small>(optional)</small><textarea rows="4" value={form.message} onChange={e => update('message', e.target.value)} placeholder="Briefly describe your concern (please do not include highly sensitive information)." maxLength={1000} /></label>
      <label className="honeypot" aria-hidden="true">Website<input tabIndex="-1" autoComplete="off" value={form.website} onChange={e => update('website', e.target.value)} /></label>
    </div>
    <label className="consent-row"><input type="checkbox" checked={form.consent} onChange={e => update('consent', e.target.checked)} /><span>I agree that the clinic may contact me about this appointment request. I have read the <a href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</a>. <em>*</em></span></label>
    {status.message && <div className={`form-status ${status.type}`} role="status">{status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}<span>{status.message}</span></div>}
    <button className="button button-primary form-submit" type="submit" disabled={loading}>{loading ? <><LoaderCircle className="spin" size={17} /> Sending request…</> : <><CalendarDays size={17} /> Send appointment request</>}</button>
    <p className="form-footnote"><ShieldCheck size={15} /> Your request is not a confirmed booking. The clinic will contact you to confirm the date and time.</p>
  </form>;
}

export function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '', consent: false, website: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [loading, setLoading] = useState(false);
  const update = (k, v) => setForm(s => ({ ...s, [k]: v }));
  async function submit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.message.trim() || !form.consent) { setStatus({ type: 'error', message: 'Please add your name, message and consent.' }); return; }
    if (form.phone && !indianMobile.test(form.phone.replace(/\D/g, ''))) { setStatus({ type: 'error', message: 'Enter a valid 10-digit Indian mobile number.' }); return; }
    if (!validEmail(form.email)) { setStatus({ type: 'error', message: 'Enter a valid email address or leave the field blank.' }); return; }
    setLoading(true); setStatus({ type: 'idle', message: '' });
    try {
      const response = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, phone: form.phone.replace(/\D/g, '') }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Your message could not be sent. Please use the clinic contact details.');
      setStatus({ type: 'success', message: data.message || 'Your enquiry has been sent.' });
      setForm({ name: '', phone: '', email: '', message: '', consent: false, website: '' });
    } catch (error) { setStatus({ type: 'error', message: error.message }); }
    finally { setLoading(false); }
  }
  return <form className="form-card contact-form" onSubmit={submit} noValidate>
    <div className="form-heading"><span className="eyebrow">Send an enquiry</span><h2>How can we help?</h2><p>Send a message and the clinic can get back to you during opening hours.</p></div>
    <label>Your name <em>*</em><input value={form.name} onChange={e => update('name', e.target.value)} maxLength={100} placeholder="Your name" required /></label>
    <div className="form-grid"><label>Mobile number<input value={form.phone} onChange={e => update('phone', e.target.value)} inputMode="tel" placeholder="10-digit mobile" maxLength={16} /></label><label>Email address<input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com" maxLength={150} /></label></div>
    <label>Your message <em>*</em><textarea rows="5" value={form.message} onChange={e => update('message', e.target.value)} placeholder="Write your message" maxLength={1500} required /></label>
    <label className="honeypot" aria-hidden="true">Website<input tabIndex="-1" autoComplete="off" value={form.website} onChange={e => update('website', e.target.value)} /></label>
    <label className="consent-row"><input type="checkbox" checked={form.consent} onChange={e => update('consent', e.target.checked)} /><span>I agree that the clinic may contact me about this enquiry and have read the <a href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</a>. <em>*</em></span></label>
    {status.message && <div className={`form-status ${status.type}`} role="status">{status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}<span>{status.message}</span></div>}
    <button className="button button-primary form-submit" disabled={loading}>{loading ? <><LoaderCircle className="spin" size={17} /> Sending…</> : 'Send enquiry'}</button>
  </form>;
}
