import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { PageMeta } from '../components/Layout';

export default function NotFound() {
  return <><PageMeta title="Page not found" description="The page you are looking for could not be found." /><section className="not-found"><div className="not-found-number">404</div><span className="eyebrow">THIS PAGE HAS MOVED</span><h1>Let’s get you back on track.</h1><p>The page you’re looking for may have moved or no longer exists.</p><div><Link to="/" className="button button-primary"><Home size={16} /> Go to homepage</Link><button className="button button-outline" onClick={() => window.history.back()}><ArrowLeft size={16} /> Go back</button></div></section></>;
}
