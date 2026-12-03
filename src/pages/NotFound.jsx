import { Link } from 'react-router-dom';
export default function NotFound() {
  return <section className="not-found"><div className="container"><span className="eyebrow light">PAGE NOT FOUND</span><h1>404<span>.</span></h1><p>Looks like this page isn't part of the portfolio.</p><Link className="btn btn-primary" to="/">Back to homepage <span aria-hidden="true">↗</span></Link></div></section>;
}
