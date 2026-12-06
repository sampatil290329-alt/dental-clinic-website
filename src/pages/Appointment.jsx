import { CalendarCheck, ShieldCheck, Clock3, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta, Breadcrumb } from '../components/Layout';
import AppointmentForm from '../components/AppointmentForm';
import { clinic } from '../data/site';

export default function Appointment() {
  return <>
    <PageMeta title="Request an appointment" description="Send an appointment request to the clinic. Your requested date and time must be confirmed by the clinic." />
    <section className="page-intro appointment-intro"><div className="container page-intro-grid"><div><span className="eyebrow">BOOK A VISIT</span><h1>Let’s find a time that works for you.</h1><p>Tell us a little about what you need and when you would prefer to visit. The clinic will contact you to confirm availability.</p></div><div className="appointment-intro-card"><div className="appointment-icon"><CalendarCheck size={26} /></div><strong>A simple request. A clear next step.</strong><small>Online requests are not confirmed appointments.</small></div></div></section>
    <div className="container"><Breadcrumb current="Appointment" /></div>
    <section className="section appointment-section"><div className="container appointment-layout"><div className="appointment-aside"><span className="eyebrow">BEFORE YOU BEGIN</span><h2>What happens next?</h2><div className="appointment-step"><span>01</span><div><strong>Send your request</strong><p>Share your contact details and preferred appointment time.</p></div></div><div className="appointment-step"><span>02</span><div><strong>We’ll get in touch</strong><p>The clinic will contact you to discuss availability or ask for more information.</p></div></div><div className="appointment-step"><span>03</span><div><strong>Receive confirmation</strong><p>Your visit is booked only after the clinic confirms the date and time with you.</p></div></div><div className="appointment-help"><MessageCircle size={18} /><div><strong>Prefer to speak to someone?</strong><p>{clinic.phone || 'Add the clinic phone number in the site settings.'}</p>{clinic.phone && <a href={`tel:${clinic.phone.replace(/\s/g, '')}`}>Call the clinic</a>}<Link to="/contact">View contact details</Link></div></div><div className="privacy-promise"><ShieldCheck size={18} /><span>Only share information needed to respond to your request. Please do not include urgent or highly sensitive medical details in this form.</span></div></div>
      <AppointmentForm />
    </div></section>
  </>;
}
