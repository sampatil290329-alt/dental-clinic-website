import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { treatments } from '../data/site';
import { PageMeta, Breadcrumb } from '../components/Layout';
import { PageIntro, TreatmentCard, CTASection } from '../components/UI';

export default function Treatments() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All treatments');
  const categories = useMemo(() => ['All treatments', ...new Set(treatments.map(t => t.category))], []);
  const filtered = treatments.filter(t => (category === 'All treatments' || t.category === category) && `${t.name} ${t.short} ${t.category}`.toLowerCase().includes(query.toLowerCase()));
  return <>
    <PageMeta title="Dental treatments" description="Explore common dental treatment options and learn what to discuss with your dentist." />
    <PageIntro eyebrow="DENTAL SERVICES" title="Understand your options before you decide." description="Explore common dental care options in simple language. A dentist will assess your needs and confirm which services are available at this clinic." image="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85" imageAlt="Illustrative dental care equipment" />
    <div className="container"><Breadcrumb current="Treatments" /></div>
    <section className="section treatments-page"><div className="container"><div className="treatment-filters"><div className="search-field"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search treatments" aria-label="Search treatments" /></div><div className="category-field"><SlidersHorizontal size={17} /><select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by treatment category">{categories.map(c => <option key={c}>{c}</option>)}</select></div></div>
      <p className="result-count">Showing {filtered.length} of {treatments.length} sample services</p>
      {filtered.length ? <div className="treatment-grid">{filtered.map(t => <TreatmentCard key={t.slug} treatment={t} />)}</div> : <div className="empty-state"><h3>No matching treatment found</h3><p>Try another search term or choose a different category.</p><button className="button button-outline" onClick={() => { setQuery(''); setCategory('All treatments'); }}>Clear filters</button></div>}
      <div className="clinical-note"><strong>Please note:</strong> This is an illustrative service catalogue. The clinic must remove services it does not provide and have all treatment descriptions reviewed by a registered dental professional before publishing.</div>
    </div></section>
    <CTASection title="Not sure which treatment you need?" description="You do not need to choose a treatment before visiting. Request a consultation and discuss your concern with a dental professional." />
  </>;
}
