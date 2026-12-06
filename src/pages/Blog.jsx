import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Clock3 } from 'lucide-react';
import { articles } from '../data/site';
import { PageMeta, Breadcrumb } from '../components/Layout';
import { PageIntro, CTASection } from '../components/UI';

export function Blog() {
  return <>
    <PageMeta title="Dental health journal" description="Simple, general dental health guides to help you prepare questions for your dental professional." />
    <PageIntro eyebrow="THE DENTAL HEALTH JOURNAL" title="Small steps. Better-informed choices." description="Explore simple guides on everyday oral care and common dental questions. Educational content should be reviewed by a dental professional before publication." image="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85" imageAlt="Illustrative oral care equipment" />
    <div className="container"><Breadcrumb current="Dental health journal" /></div>
    <section className="section blog-section"><div className="container"><div className="blog-grid">{articles.map((a, i) => <article className="blog-card" key={a.slug}><Link to={`/blog/${a.slug}`} className="blog-image"><img src={a.image} alt="Illustrative dental health topic" loading="lazy" /><span>{a.category}</span></Link><div className="blog-card-body"><div className="blog-meta"><span><Clock3 size={13} /> {a.date}</span></div><h2><Link to={`/blog/${a.slug}`}>{a.title}</Link></h2><p>{a.excerpt}</p><Link className="card-link" to={`/blog/${a.slug}`}>Read article <ArrowRight size={15} /></Link></div></article>)}</div><div className="clinical-note">Educational information is general and is not a diagnosis or a substitute for advice from your own dental professional.</div></div></section>
    <CTASection title="Have a question about your oral health?" description="A dental professional can help you understand what applies to your own needs." />
  </>;
}

export function BlogDetail() {
  const { slug } = useParams();
  const article = articles.find(a => a.slug === slug);
  if (!article) return <Navigate to="/not-found" replace />;
  return <>
    <PageMeta title={article.title} description={article.excerpt} />
    <section className="article-hero"><div className="container article-hero-inner"><span className="eyebrow">{article.category.toUpperCase()}</span><h1>{article.title}</h1><p>{article.excerpt}</p><div className="blog-meta"><span><Clock3 size={14} /> {article.date}</span></div><img src={article.image} alt="Illustrative dental health article image" /></div></section>
    <div className="container"><Breadcrumb parent="Dental health journal" parentTo="/blog" current={article.title} /></div>
    <section className="section article-section"><article className="article-body"><p className="article-lead">Good oral health is supported by everyday habits, regular dental advice and paying attention to changes in your mouth.</p>{article.body.map((p, i) => <p key={i}>{p}</p>)}<div className="clinical-note">This article is for general education only. It does not replace a dental examination, diagnosis or personalised treatment advice.</div><Link to="/blog" className="text-link"><ArrowRight size={15} /> Back to all articles</Link></article></section>
    <CTASection title="Let’s talk about your dental health." />
  </>;
}
