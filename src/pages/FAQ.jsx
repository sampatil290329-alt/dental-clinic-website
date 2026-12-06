import { Link } from 'react-router-dom';
import { faqs } from '../data/site';
import FAQAccordion from '../components/FAQAccordion';
import { PageMeta, Breadcrumb } from '../components/Layout';
import { CTASection } from '../components/UI';

export default function FAQ() {
  return <>
    <PageMeta title="Frequently asked questions" description="Helpful answers to common questions about dental visits, treatments and appointment requests." />
    <section className="page-intro"><div className="container page-intro-grid"><div><span className="eyebrow">HELP CENTRE</span><h1>Questions are part of good care.</h1><p>Find general answers to common questions. For advice about your own teeth, speak with a dental professional who can assess your needs.</p></div><div className="faq-intro-art"><div className="faq-art-circle">?</div><span>Clear answers. Better conversations.</span></div></div></section>
    <div className="container"><Breadcrumb current="FAQs" /></div>
    <section className="section faq-page-section"><div className="container faq-page-layout"><div><span className="eyebrow">GOOD TO KNOW</span><h2>Frequently asked questions</h2><p>We’ve gathered a few starting points to help you prepare for your visit. The clinic can confirm details such as availability, pricing and accepted payment methods.</p><div className="faq-help-card"><strong>Still have a question?</strong><p>Send the clinic a message and ask what you need to know before booking.</p><Link to="/contact" className="text-link">Contact the clinic <span>→</span></Link></div></div><FAQAccordion items={faqs} /></div></section>
    <CTASection title="Your question is a good place to start." description="Reach out to the clinic or request a consultation to discuss your dental care." />
  </>;
}
