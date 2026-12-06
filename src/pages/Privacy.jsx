import { PageMeta, Breadcrumb } from '../components/Layout';

export default function Privacy() {
  return <>
    <PageMeta title="Privacy policy" description="A starter privacy notice explaining how appointment and contact enquiry information may be handled." />
    <section className="page-intro"><div className="container page-intro-grid"><div><span className="eyebrow">YOUR INFORMATION</span><h1>Privacy matters.</h1><p>This starter notice explains the intended handling of information submitted through the website. The clinic must review and customise it before launch.</p></div><div className="privacy-intro-art"><span>PRIVATE<br />BY CARE</span></div></div></section>
    <div className="container"><Breadcrumb current="Privacy policy" /></div>
    <section className="section legal-section"><div className="container legal-content"><div className="legal-alert"><strong>Important:</strong> This is a template, not legal advice. The clinic should confirm its legal entity, contact details, retention periods, service providers, applicable Indian privacy requirements and complaint process with an appropriate professional before publishing.</div>
      <h2>Information we may collect</h2><p>When you submit an appointment request or enquiry, the website may collect details such as your name, mobile number, email address, preferred appointment time, selected service and message. Do not submit emergency information or unnecessary sensitive personal details through these forms.</p>
      <h2>How information is used</h2><p>Information should be used only to respond to your enquiry, coordinate an appointment, communicate relevant booking updates and meet applicable legal obligations. The clinic should not use the information for unrelated marketing without an appropriate legal basis and consent where required.</p>
      <h2>How information is protected</h2><p>The website is designed to transmit form details to a configured clinic backend or email service. The clinic must configure secure hosting, HTTPS, access controls, appropriate retention and deletion procedures, and reliable service providers before collecting real patient information.</p>
      <h2>Sharing and service providers</h2><p>Information may be processed by technology providers that support website hosting, appointment handling, database storage or email delivery. Add the names and roles of actual providers used by the clinic, and do not leave this section generic in the published policy.</p>
      <h2>Retention and your choices</h2><p>Add the clinic’s actual retention periods and a clear method for patients to request access, correction or deletion where applicable. Requests should be handled through the clinic’s verified privacy contact.</p>
      <h2>Cookies and analytics</h2><p>Disclose any analytics, advertising, maps, embedded content or cookies actually used by the final website, including how visitors can manage optional cookies where applicable.</p>
      <h2>Contact about privacy</h2><p>Privacy contact: add the clinic’s verified email and postal address here before launch.</p>
      <p className="legal-updated">Last reviewed: add the date this policy is approved by the clinic.</p>
    </div></section>
  </>;
}
