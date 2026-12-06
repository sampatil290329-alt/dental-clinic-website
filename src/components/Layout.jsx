import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, CalendarDays, ArrowUpRight, Instagram, Facebook, Youtube, MapPin, Clock3, MessageCircle, ChevronRight, ArrowUp } from 'lucide-react';
import { clinic } from '../data/site';

const navItems = [
  ['Home', '/'], ['About Us', '/about'], ['Treatments', '/treatments'],
  ['Our Doctors', '/doctors'], ['Gallery', '/gallery'], ['Contact', '/contact']
];

function Brand() {
  return <Link to="/" className="brand" aria-label={`${clinic.name} home`}>
    <span className="brand-mark"><span></span><span></span><span></span></span>
    <span className="brand-copy"><strong>{clinic.shortName}</strong><small>THOUGHTFUL DENTAL CARE</small></span>
  </Link>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header">
    <div className="header-top"><div className="container header-top-inner">
      <span><MapPin size={13} /> {clinic.city ? `${clinic.area ? `${clinic.area}, ` : ''}${clinic.city}` : 'A welcoming dental clinic'}</span>
      <span><Clock3 size={13} /> {clinic.openingHours?.[0]?.hours || 'Please contact us for clinic hours'}</span>
      <a href={clinic.phone ? `tel:${clinic.phone.replace(/\s/g, '')}` : '/contact'}><Phone size={13} /> {clinic.phone || 'Contact the clinic'}</a>
    </div></div>
    <div className="container nav-wrap">
      <Brand />
      <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {navItems.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={close} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>)}
        <Link className="button button-primary nav-mobile-cta" to="/appointment" onClick={close}><CalendarDays size={16} /> Book Appointment</Link>
      </nav>
      <div className="nav-actions">
        <Link className="button button-primary nav-book" to="/appointment"><CalendarDays size={16} /> Book Appointment</Link>
        <button className="icon-button menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
    {open && <button className="mobile-nav-backdrop" aria-label="Close menu" onClick={close} />}
  </header>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-brand-col">
        <Brand />
        <p className="footer-about">Clear advice, thoughtful care and a more comfortable approach to looking after your smile.</p>
        <div className="social-links">
          {clinic.social.instagram && <a href={clinic.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a>}
          {clinic.social.facebook && <a href={clinic.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={17} /></a>}
          {clinic.social.youtube && <a href={clinic.social.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={17} /></a>}
          {!clinic.social.instagram && !clinic.social.facebook && !clinic.social.youtube && <span className="social-placeholder">Social links will appear here</span>}
        </div>
      </div>
      <div><h4>Explore</h4><div className="footer-links"><Link to="/about">About the clinic</Link><Link to="/treatments">Dental treatments</Link><Link to="/doctors">Our doctors</Link><Link to="/gallery">Clinic gallery</Link><Link to="/faq">FAQs</Link></div></div>
      <div><h4>Patient resources</h4><div className="footer-links"><Link to="/blog">Dental health journal</Link><Link to="/appointment">Request appointment</Link><Link to="/contact">Contact & location</Link><Link to="/privacy">Privacy policy</Link></div></div>
      <div className="footer-contact"><h4>Get in touch</h4>
        <p><MapPin size={16} /> <span>{clinic.address || 'Clinic address to be added'}{clinic.city ? `, ${clinic.city}` : ''}</span></p>
        <p><Phone size={16} /> <span>{clinic.phone || 'Phone number to be added'}</span></p>
        <p><Clock3 size={16} /> <span>{clinic.openingHours?.[0]?.hours || 'Opening hours to be added'}</span></p>
        <Link to="/contact" className="text-link">View contact details <ArrowUpRight size={15} /></Link>
      </div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} {clinic.name}. All rights reserved.</span><span>Website information should be reviewed by the clinic before publication.</span></div>
  </footer>;
}


function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 480);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);
  if (!visible) return null;
  return <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={18} /></button>;
}

function WhatsAppFloat() {
  const configured = Boolean(clinic.whatsappNumber);
  const href = configured ? `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent('Hello, I would like to book a dental appointment. Please share the available appointment slots.')}` : undefined;
  return configured ? <a className="whatsapp-float" href={href} target="_blank" rel="noreferrer" aria-label="Chat with the clinic on WhatsApp"><MessageCircle size={21} /><span>WhatsApp</span></a> : <Link className="whatsapp-float" to="/contact" aria-label="Contact clinic about WhatsApp"><MessageCircle size={21} /><span>Message us</span></Link>;
}


function LocalBusinessSchema() {
  useEffect(() => {
    // Publish structured data only after real clinic details have replaced the demo values.
    if (clinic.isDemoContent || !clinic.name || !clinic.address || !clinic.phone || !clinic.city || !clinic.postalCode) return;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Dentist',
      name: clinic.name,
      telephone: clinic.phone,
      email: clinic.email || undefined,
      address: {
        '@type': 'PostalAddress',
        streetAddress: clinic.address,
        addressLocality: clinic.city,
        addressRegion: clinic.state || undefined,
        postalCode: clinic.postalCode,
        addressCountry: clinic.country || 'IN'
      },
      sameAs: Object.values(clinic.social || {}).filter(Boolean)
    };
    const script = document.createElement('script');
    script.id = 'clinic-local-business-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => script.remove();
  }, []);
  return null;
}

export function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = `${title} | ${clinic.name}`;
    const updates = [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', `${title} | ${clinic.name}`],
      ['meta[property="og:description"]', description],
      ['meta[name="twitter:title"]', `${title} | ${clinic.name}`],
      ['meta[name="twitter:description"]', description]
    ];
    updates.forEach(([selector, content]) => {
      if (!content) return;
      const element = document.querySelector(selector);
      if (element) element.setAttribute('content', content);
    });
  }, [title, description]);
  return null;
}

export function DemoNotice() {
  if (!clinic.isDemoContent) return null;
  return <div className="demo-notice"><div className="container"><strong>Preview content:</strong> Replace sample photos and text, confirm services, and add verified clinic details before publishing.</div></div>;
}

export function Breadcrumb({ current, parent = 'Home', parentTo = '/' }) {
  return <div className="breadcrumb"><Link to={parentTo}>{parent}</Link><ChevronRight size={13} /><span>{current}</span></div>;
}

export default function Layout() {
  const location = useLocation();
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <LocalBusinessSchema />
    <DemoNotice />
    <main id="main-content" key={location.pathname} tabIndex={-1}><Outlet /></main>
    <Footer />
    <WhatsAppFloat />
    <BackToTop />
  </>;
}
