export default function PageHeader({ kicker, title, description }) {
  return <section className="page-banner"><div className="container"><span className="eyebrow light"><span className="eyebrow-line" />{kicker}</span><h1>{title}</h1><p>{description}</p><div className="banner-orbit" aria-hidden="true" /></div></section>;
}
