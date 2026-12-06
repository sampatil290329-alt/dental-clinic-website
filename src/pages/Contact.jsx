import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock3, Navigation, MessageCircle, CalendarDays, ArrowUpRight } from 'lucide-react';
import { clinic } from '../data/site';
import { PageMeta, Breadcrumb } from '../components/Layout';
import { ContactForm } from '../components/AppointmentForm';

export default function Contact() {
  const hasMap = Boolean(clinic.googleMapsEmbedUrl);
  const hasWhatsApp = Boolean(clinic.whatsappNumber);
  const waLink = hasWhatsApp ? `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent('Hello, I have a question about the dental clinic.')}` : '/appointment';
  return <>
    <PageMeta title="Contact and location" description="Find clinic contact details, opening hours and directions, or send a general enquiry." />
    <section className="page-intro contact-intro"><div className="container page-intro-grid"><div><span className="eyebrow">CONTACT & LOCATION</span><h1>We’re here when you need us.</h1><p>Have a question, need directions or want to understand how to book? Reach out and we’ll help you find the right next step.</p></div><div className="contact-intro-decoration"><span><MessageCircle size={28} /></span><strong>Let’s talk about your dental care.</strong><small>Questions are always welcome.</small></div></div></section>
    <div className="container"><Breadcrumb current="Contact" /></div>
    <section className="section contact-section"><div className="container contact-grid">
      <div className="contact-details-col"><span className="eyebrow">GET IN TOUCH</span><h2>Contact the clinic</h2><p className="contact-intro-text">Use the details below to get in touch. Replace the clearly marked fields with the clinic’s verified information before the website goes live.</p>
        <div className="contact-detail-card"><span><MapPin size={19} /></span><div><strong>Visit us</strong><p>{clinic.address || 'Clinic address to be added'}{clinic.area ? `, ${clinic.area}` : ''}{clinic.city ? `, ${clinic.city}` : ''}{clinic.postalCode ? ` – ${clinic.postalCode}` : ''}</p>{clinic.directionsUrl && <a href={clinic.directionsUrl} target="_blank" rel="noreferrer" className="text-link">Get directions <ArrowUpRight size={14} /></a>}</div></div>
        <div className="contact-detail-card"><span><Phone size={19} /></span><div><strong>Call us</strong><p>{clinic.phone || 'Clinic phone number to be added'}</p>{clinic.phone && <a href={`tel:${clinic.phone.replace(/\s/g, '')}`} className="text-link">Call the clinic <ArrowUpRight size={14} /></a>}</div></div>
        <div className="contact-detail-card"><span><Mail size={19} /></span><div><strong>Email</strong><p>{clinic.email || 'Clinic email address to be added'}</p>{clinic.email && <a href={`mailto:${clinic.email}`} className="text-link">Send an email <ArrowUpRight size={14} /></a>}</div></div>
        <div className="contact-detail-card"><span><Clock3 size={19} /></span><div><strong>Opening hours</strong>{clinic.openingHours.map(row => <p className="hours-line" key={row.day}><b>{row.day}</b><span>{row.hours}</span></p>)}</div></div>
        <div className="contact-shortcuts"><Link to="/appointment" className="button button-primary"><CalendarDays size={16} /> Request appointment</Link><a href={waLink} target={hasWhatsApp ? '_blank' : undefined} rel={hasWhatsApp ? 'noreferrer' : undefined} className="button button-soft"><MessageCircle size={16} /> {hasWhatsApp ? 'WhatsApp us' : 'Appointment options'}</a></div>
      </div>
      <ContactForm />
    </div></section>
    <section className="map-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">FIND YOUR WAY</span><h2>Visit the clinic</h2><p>The map will appear once the clinic’s exact Google Maps embed URL is added to the site settings.</p></div>{clinic.directionsUrl && <a className="button button-outline" href={clinic.directionsUrl} target="_blank" rel="noreferrer"><Navigation size={16} /> Get directions</a>}</div>{hasMap ? <div className="map-frame"><iframe src={clinic.googleMapsEmbedUrl} title="Map showing the dental clinic location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div> : <div className="map-placeholder"><div className="map-placeholder-icon"><MapPin size={26} /></div><h3>Clinic location will appear here</h3><p>Add a verified Google Maps embed URL and full postal address in <code>src/data/site.js</code>.</p></div>}</div></section>
  </>;
}
