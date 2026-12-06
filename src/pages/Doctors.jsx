import { Link } from 'react-router-dom';
import { GraduationCap, ShieldCheck, ArrowRight } from 'lucide-react';
import { PageMeta, Breadcrumb } from '../components/Layout';
import { PageIntro, CTASection } from '../components/UI';

export default function Doctors() {
  return <>
    <PageMeta title="Our doctors" description="Meet the dental professionals at the clinic. Verified profiles and qualifications will be added by the clinic." />
    <PageIntro eyebrow="OUR DENTAL TEAM" title="Good care starts with people you can talk to." description="Get to know the professionals who may be part of your care. Verified names, qualifications and registrations will be published once confirmed by the clinic." image="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85" imageAlt="Illustrative dental care setting" />
    <div className="container"><Breadcrumb current="Our doctors" /></div>
    <section className="section doctors-section"><div className="container"><div className="doctor-empty-card"><div className="doctor-empty-visual"><div className="doctor-monogram"><GraduationCap size={44} /></div><span>CLINICAL TEAM</span></div><div className="doctor-empty-copy"><span className="eyebrow">PROFILES IN PREPARATION</span><h2>Meet your dental care team.</h2><p>Doctor profiles are intentionally not filled with invented names or credentials. The clinic can add each clinician’s approved photograph, full name, qualifications, registration details, specialisation and professional biography here.</p><div className="doctor-checks"><span><ShieldCheck size={17} /> Verified qualifications</span><span><ShieldCheck size={17} /> Accurate areas of practice</span><span><ShieldCheck size={17} /> Approved professional photos</span></div><Link to="/contact" className="button button-outline">Ask about the dental team <ArrowRight size={16} /></Link></div></div></div></section>
    <section className="section doctor-values"><div className="container doctor-values-grid"><div><span className="eyebrow">YOUR CARE, YOUR QUESTIONS</span><h2>Feel comfortable asking questions.</h2><p>Before treatment, patients should have the opportunity to understand the proposed care, possible alternatives, benefits, risks, costs and follow-up requirements.</p></div><div className="doctor-note"><CalendarDays size={21} /><div><strong>Meet the clinician before deciding</strong><p>Ask the clinic which dentist will see you and whether a consultation is appropriate for your concern.</p></div></div></div></section>
    <CTASection title="Let’s find the right next step for you." />
  </>;
}
