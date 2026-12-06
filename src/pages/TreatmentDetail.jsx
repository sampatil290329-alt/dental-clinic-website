import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, Info } from 'lucide-react';
import { treatments } from '../data/site';
import FAQAccordion from '../components/FAQAccordion';
import { PageMeta, Breadcrumb } from '../components/Layout';
import { CheckList, CTASection } from '../components/UI';

export default function TreatmentDetail() {
  const { slug } = useParams();
  const treatment = treatments.find(t => t.slug === slug);
  if (!treatment) return <Navigate to="/not-found" replace />;
  return <>
    <PageMeta title={treatment.name} description={treatment.short} />
    <section className="treatment-detail-hero"><div className="container treatment-detail-grid"><div><span className="eyebrow">{treatment.category.toUpperCase()}</span><h1>{treatment.name}</h1><p className="hero-lead">{treatment.short}</p><div className="hero-actions"><Link to="/appointment" className="button button-primary"><CalendarDays size={17} /> Book a consultation</Link><Link to="/treatments" className="button button-soft">All treatments</Link></div></div><div className="detail-hero-image"><img src={treatment.image} alt={`${treatment.name} — illustrative image`} /></div></div></section>
    <div className="container"><Breadcrumb parent="Treatments" parentTo="/treatments" current={treatment.name} /></div>
    <section className="section"><div className="container treatment-detail-content"><div className="detail-main"><span className="eyebrow">UNDERSTANDING THE TREATMENT</span><h2>What is {treatment.name.toLowerCase()}?</h2><p className="large-copy">{treatment.purpose}</p><div className="detail-block"><h3>Potential benefits and purpose</h3><CheckList items={treatment.benefits} /></div><div className="detail-block"><h3>When might someone need it?</h3><p>{treatment.when}</p></div><div className="detail-block"><h3>What may the process involve?</h3><ol className="process-list">{treatment.process.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span>{step}</li>)}</ol></div><div className="clinical-note"><Info size={18} /><p><strong>Important:</strong> This information is general and does not replace a dental examination. Treatment suitability, risks, alternatives, recovery and costs depend on individual circumstances. Ask your dentist for advice specific to you.</p></div></div>
      <aside className="detail-sidebar"><div className="sidebar-card"><span className="eyebrow">NEXT STEP</span><h3>Have questions about this treatment?</h3><p>A consultation is a chance to discuss your concerns and understand the options available to you.</p><Link to="/appointment" className="button button-primary button-block">Request consultation <ArrowRight size={16} /></Link><Link to="/contact" className="sidebar-text-link">Ask a question first</Link></div><div className="sidebar-image"><img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=700&q=80" alt="Illustrative dental clinic room" loading="lazy" /></div></aside></div></section>
    <section className="section faq-section"><div className="container faq-layout"><div><span className="eyebrow">COMMON QUESTIONS</span><h2>Questions about {treatment.name.toLowerCase()}</h2><p>These general answers are a starting point. Your dentist can explain what applies to your situation.</p></div><FAQAccordion items={treatment.faqs} /></div></section>
    <CTASection title="A clear plan starts with an assessment." description="Request a consultation and discuss whether this treatment is suitable for your needs." compact />
  </>;
}
