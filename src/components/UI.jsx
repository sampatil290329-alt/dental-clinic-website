import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CalendarDays, Check, ShieldCheck, Sparkles, HeartHandshake } from 'lucide-react';

export function PageIntro({ eyebrow, title, description, image, imageAlt }) {
  return <section className="page-intro"><div className="container page-intro-grid">
    <div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>
    {image && <div className="page-intro-image"><img src={image} alt={imageAlt || ''} /></div>}
  </div></section>;
}

export function SectionHeading({ eyebrow, title, description, align = 'left', link, linkText = 'Explore more' }) {
  return <div className={`section-heading ${align === 'center' ? 'center' : ''}`}>
    <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>
    {link && <Link to={link} className="text-link section-link">{linkText} <ArrowUpRight size={16} /></Link>}
  </div>;
}

export function TreatmentCard({ treatment }) {
  return <article className="treatment-card">
    <Link to={`/treatments/${treatment.slug}`} className="treatment-image"><img src={treatment.image} alt={`${treatment.name} — illustrative dental care photo`} loading="lazy" /><span className="image-arrow"><ArrowUpRight size={18} /></span></Link>
    <div className="treatment-card-body"><span className="card-kicker">{treatment.category}</span><h3><Link to={`/treatments/${treatment.slug}`}>{treatment.name}</Link></h3><p>{treatment.short}</p><Link className="card-link" to={`/treatments/${treatment.slug}`}>Learn about treatment <ArrowRight size={15} /></Link></div>
  </article>;
}

export function TrustStrip() {
  const items = [
    { icon: ShieldCheck, title: 'Care with clarity', copy: 'Understand your options before deciding.' },
    { icon: HeartHandshake, title: 'A patient-first approach', copy: 'Your concerns and comfort matter.' },
    { icon: Sparkles, title: 'Thoughtful planning', copy: 'Advice shaped around individual needs.' }
  ];
  return <div className="trust-strip">{items.map(({ icon: Icon, title, copy }) => <div className="trust-item" key={title}><span className="trust-icon"><Icon size={19} /></span><div><strong>{title}</strong><small>{copy}</small></div></div>)}</div>;
}

export function CTASection({ title = 'Ready to take the next step?', description = 'Tell us what you need and our team will help you understand the next step.', compact = false }) {
  return <section className={`cta-section ${compact ? 'compact' : ''}`}><div className="container cta-inner"><div><span className="eyebrow light">A healthier smile starts with a conversation</span><h2>{title}</h2><p>{description}</p></div><div className="cta-actions"><Link className="button button-white" to="/appointment"><CalendarDays size={17} /> Request appointment</Link><Link className="button button-outline-light" to="/contact">Contact the clinic <ArrowUpRight size={16} /></Link></div></div></section>;
}

export function CheckList({ items }) {
  return <ul className="check-list">{items.map(item => <li key={item}><span><Check size={14} /></span>{item}</li>)}</ul>;
}
