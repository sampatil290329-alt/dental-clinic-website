import { useEffect, useState } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '../data/site';
import { PageMeta, Breadcrumb } from '../components/Layout';
import { PageIntro, CTASection } from '../components/UI';

export default function Gallery() {
  const [active, setActive] = useState(-1);
  const current = galleryImages[active];
  useEffect(() => {
    if (active < 0) return;
    const onKeyDown = event => {
      if (event.key === 'Escape') setActive(-1);
      if (event.key === 'ArrowLeft') setActive(index => (index - 1 + galleryImages.length) % galleryImages.length);
      if (event.key === 'ArrowRight') setActive(index => (index + 1) % galleryImages.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active]);
  const previous = () => setActive(i => (i - 1 + galleryImages.length) % galleryImages.length);
  const next = () => setActive(i => (i + 1) % galleryImages.length);
  return <>
    <PageMeta title="Clinic gallery" description="Explore a visual preview of dental care spaces and equipment. Replace illustrative photos with actual clinic images." />
    <PageIntro eyebrow="THE CLINIC GALLERY" title="A closer look at the care environment." description="A calm, clean and welcoming environment can help patients feel more at ease. These sample images are illustrative and should be replaced with actual clinic photographs." image="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85" imageAlt="Illustrative dental clinic interior" />
    <div className="container"><Breadcrumb current="Gallery" /></div>
    <section className="section"><div className="container"><div className="gallery-page-grid">{galleryImages.map((item, index) => <button className={`gallery-tile gallery-tile-${index + 1}`} key={`${item.label}-${index}`} onClick={() => setActive(index)} aria-label={`View ${item.label} photo`}><img src={item.src} alt={item.alt} loading="lazy" /><span className="gallery-tile-overlay"><span>{item.label}</span><ZoomIn size={19} /></span></button>)}</div><p className="gallery-disclaimer">All images shown are illustrative stock photographs and are not represented as photographs of this clinic or its patients. Obtain permission before publishing identifiable patient or staff photographs.</p></div></section>
    {active >= 0 && current && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onClick={() => setActive(-1)}><button className="lightbox-close" onClick={() => setActive(-1)} aria-label="Close gallery"><X /></button><button className="lightbox-nav prev" onClick={e => { e.stopPropagation(); previous(); }} aria-label="Previous image"><ChevronLeft /></button><figure onClick={e => e.stopPropagation()}><img src={current.src.replace('w=1400', 'w=1800')} alt={current.alt} /><figcaption>{current.label} <span>· Illustrative photograph</span></figcaption></figure><button className="lightbox-nav next" onClick={e => { e.stopPropagation(); next(); }} aria-label="Next image"><ChevronRight /></button></div>}
    <CTASection title="Come and see the clinic for yourself." description="Contact the clinic for current opening hours, directions and appointment availability." />
  </>;
}
