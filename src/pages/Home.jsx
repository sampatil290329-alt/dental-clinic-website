import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CalendarDays, Phone, ShieldCheck, Sparkles, HeartHandshake, CheckCircle2, MapPin } from 'lucide-react';
import { clinic, treatments, galleryImages } from '../data/site';
import { PageMeta } from '../components/Layout';
import { SectionHeading, TreatmentCard, TrustStrip, CTASection, CheckList } from '../components/UI';

export default function Home() {
  const featured = treatments.filter(t => ['dental-checkup', 'teeth-cleaning', 'root-canal', 'teeth-whitening', 'dental-implants', 'braces'].includes(t.slug));
  return <>
    <PageMeta title="Your smile deserves thoughtful care" description="Explore dental care options, meet the clinic and request an appointment. Clear advice and a patient-first approach." />
    <section className="hero-section"><div className="hero-orb orb-one"></div><div className="hero-orb orb-two"></div><div className="container hero-grid">
      <div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot"></span> YOUR SMILE, OUR SHARED PRIORITY</span>
        <h1>Your smile deserves <span>thoughtful care.</span></h1>
        <p className="hero-lead">A calmer dental experience starts with listening. Explore your options, get clear answers and take the next step at a pace that feels right.</p>
        <div className="hero-actions"><Link to="/appointment" className="button button-primary button-large"><CalendarDays size={18} /> Book an Appointment <ArrowRight size={16} /></Link><a href={clinic.phone ? `tel:${clinic.phone.replace(/\s/g, '')}` : '/contact'} className="button button-soft button-large"><Phone size={17} /> {clinic.phone ? 'Call the clinic' : 'Contact the clinic'}</a></div>
        <div className="hero-assurance"><span><CheckCircle2 size={15} /> Care explained clearly</span><span><CheckCircle2 size={15} /> Patient-first approach</span></div>
      </div>
      <div className="hero-visual"><div className="hero-photo-wrap"><img className="hero-photo" src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1300&q=90" alt="Bright, contemporary dental treatment room" /><div className="hero-photo-shade"></div></div>
        <div className="hero-note"><div className="hero-note-icon"><HeartHandshake size={20} /></div><div><strong>A little more at ease</strong><small>Care that starts with a conversation</small></div></div>
        <div className="hero-side-label">A BETTER WAY TO FEEL ABOUT DENTAL CARE</div>
        <div className="hero-ring"></div>
      </div>
    </div><div className="container"><TrustStrip /></div></section>

    <section className="section about-preview"><div className="container about-grid">
      <div className="about-image-stack"><img className="about-main-image" src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1100&q=85" alt="Dental professional in a clean clinical setting" loading="lazy" /><div className="about-image-caption"><span className="caption-icon"><Sparkles size={18} /></span><div><strong>Comfort through clarity</strong><small>Know what to expect at every step</small></div></div><div className="image-decor"></div></div>
      <div className="about-copy"><span className="eyebrow">A DIFFERENT KIND OF DENTAL VISIT</span><h2>Good dental care is about more than teeth.</h2><p className="large-copy">It is about feeling heard, understanding your choices and having a team that takes the time to explain what comes next.</p><p>We want every visit to feel considered and unhurried. Whether you are here for a routine check-up or exploring a treatment option, the first step is a conversation about your needs.</p><CheckList items={['Time to discuss your questions', 'Clear explanations of available options', 'Treatment planning based on an individual assessment']} /><Link to="/about" className="button button-outline">Get to know the clinic <ArrowUpRight size={16} /></Link></div>
    </div></section>

    <section className="section treatments-preview"><div className="container"><SectionHeading eyebrow="CARE OPTIONS" title="Dental care for every stage of your smile" description="Explore common dental services and learn what a consultation may involve. The clinic can confirm which services are currently available." link="/treatments" linkText="View all treatments" />
      <div className="treatment-grid">{featured.map(t => <TreatmentCard key={t.slug} treatment={t} />)}</div>
    </div></section>

    <section className="section why-section"><div className="container why-grid"><div className="why-copy"><span className="eyebrow">WHY CHOOSE US</span><h2>Care should feel clear, calm and personal.</h2><p>Choosing dental care can bring questions. Our approach is built around making information easier to understand, so you can make informed decisions with your dental professional.</p><Link to="/about" className="text-link">Discover our approach <ArrowRight size={16} /></Link></div><div className="why-cards">
      <div className="why-card"><span className="why-icon"><ShieldCheck size={21} /></span><h3>Clarity first</h3><p>Understand the findings, options and next steps before you decide.</p></div>
      <div className="why-card"><span className="why-icon"><HeartHandshake size={21} /></span><h3>Patient-focused</h3><p>Your comfort, questions and preferences are part of the conversation.</p></div>
      <div className="why-card"><span className="why-icon"><Sparkles size={21} /></span><h3>Thoughtful planning</h3><p>Recommendations should reflect your dental needs and circumstances.</p></div>
      <div className="why-card"><span className="why-icon"><CheckCircle2 size={21} /></span><h3>Informed choices</h3><p>Discuss benefits, limitations, risks and costs before treatment.</p></div>
    </div></div></section>

    <section className="section team-preview"><div className="container team-preview-grid"><div className="team-placeholder-image"><img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=85" alt="Illustrative dental care image" loading="lazy" /><span className="photo-label">Illustrative photo</span></div><div><span className="eyebrow">MEET THE PEOPLE BEHIND YOUR CARE</span><h2>Professional care begins with trust.</h2><p className="large-copy">Get to know the dental professionals who may be part of your care journey.</p><p>Doctor names, qualifications, registrations and areas of practice will be published here once verified by the clinic.</p><div className="team-pending"><span className="pending-avatar">+</span><div><strong>Clinician profiles coming soon</strong><small>Verified biographies and credentials will be added before launch.</small></div></div><Link to="/doctors" className="button button-outline">Meet our doctors <ArrowUpRight size={16} /></Link></div></div></section>

    <section className="section review-section"><div className="container review-grid"><div><span className="eyebrow">PATIENT EXPERIENCES</span><h2>Trust is built one visit at a time.</h2><p>We value feedback that helps us make the patient experience better. Only genuine reviews shared with permission will be published here.</p>{clinic.googleReviewsUrl && <a className="text-link" href={clinic.googleReviewsUrl} target="_blank" rel="noreferrer">Read Google reviews <ArrowUpRight size={15} /></a>}</div><div className="review-placeholder"><div className="review-quote-mark">“</div><h3>Real experiences belong here.</h3><p>Patient feedback will be added after it has been received and approved for publication.</p><span className="review-line"></span><small>Patient stories · Coming soon</small></div></div></section>

    <section className="section gallery-preview"><div className="container"><SectionHeading eyebrow="A LOOK INSIDE" title="A welcoming space for your care" description="A preview of the type of clinic spaces and equipment to introduce here. Replace these illustrative images with real clinic photographs." link="/gallery" linkText="Explore gallery" /><div className="gallery-preview-grid">{galleryImages.slice(0, 3).map((img, i) => <Link to="/gallery" key={img.label} className={`gallery-preview-item gallery-preview-${i + 1}`}><img src={img.src} alt={img.alt} loading="lazy" /><span>{img.label}</span></Link>)}</div></div></section>

    <CTASection title="Ready to take care of your smile?" description="Start with a simple appointment request. The clinic will contact you to confirm availability and answer your questions." />

    <section className="contact-ribbon"><div className="container contact-ribbon-inner"><div className="contact-ribbon-copy"><span className="eyebrow">WE’RE HERE TO HELP</span><h2>Have a question before you visit?</h2><p>Get in touch for directions, opening hours or general appointment enquiries.</p></div><div className="contact-ribbon-actions"><Link to="/contact" className="button button-primary">Contact & location <ArrowRight size={16} /></Link><div className="contact-ribbon-address"><MapPin size={17} /><span>{clinic.address || 'Clinic address to be added'}{clinic.city ? `, ${clinic.city}` : ''}</span></div></div></div></section>
  </>;
}
