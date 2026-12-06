import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQAccordion({ items }) {
  const [active, setActive] = useState(0);
  return <div className="faq-list">{items.map((item, index) => <div className={`faq-item ${active === index ? 'expanded' : ''}`} key={item.q}>
    <button className="faq-question" aria-expanded={active === index} onClick={() => setActive(active === index ? -1 : index)}><span>{item.q}</span><span className="faq-toggle">{active === index ? <Minus size={17} /> : <Plus size={17} />}</span></button>
    {active === index && <div className="faq-answer"><p>{item.a}</p></div>}
  </div>)}</div>;
}
