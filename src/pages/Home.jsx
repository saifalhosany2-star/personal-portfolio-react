import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import { profile, projects } from '../data/site.js';

export default function Home() {
  return <>
    <section className="hero"><div className="container hero-grid"><div className="hero-copy">
      <span className="eyebrow light"><span className="eyebrow-line" />WELCOME TO MY PORTFOLIO</span>
      <h1>Hi, I'm <span>Noor.</span><br />I build with <em>purpose.</em></h1>
      <p className="hero-lead">{profile.intro}</p>
      <div className="hero-actions"><Link className="btn btn-primary" to="/projects">Explore my projects <span aria-hidden="true">↗</span></Link><Link className="btn btn-outline" to="/about">Get to know me <span aria-hidden="true">→</span></Link></div>
      <div className="hero-meta"><span><span className="pulse-dot" /> Exploring the next idea</span><span>Based in {profile.location}</span></div>
    </div><div className="hero-art" aria-label="Abstract graphic representing technology, software and data" role="img">
      <div className="orbit outer" /><div className="orbit middle" /><div className="orbit inner" />
      <div className="art-core"><span className="art-top">CREATIVE / ANALYTICAL</span><strong>NI<span>.</span></strong><small>REACT + DATA + NLP</small></div>
      <span className="art-note note-one">01 / THINK</span><span className="art-note note-two">02 / BUILD</span><span className="art-note note-three">03 / IMPROVE</span>
      <div className="art-spark spark-one" /><div className="art-spark spark-two" />
    </div></div></section>
    <div className="expertise-strip"><div className="container strip-inner"><span>WHAT I WORK WITH</span><strong>FRONTEND DEVELOPMENT</strong><i /><strong>DATA SCIENCE</strong><i /><strong>NATURAL LANGUAGE PROCESSING</strong></div></div>
    <section className="section" aria-labelledby="featured-heading"><div className="container"><div className="section-heading"><div><span className="eyebrow dark"><span className="eyebrow-line" />SELECTED WORK</span><h2 id="featured-heading">Ideas turned into <em>projects.</em></h2><p>A small collection of practical builds and academic explorations.</p></div><Link className="text-link" to="/projects">All projects <span aria-hidden="true">↗</span></Link></div><div className="projects-grid">{projects.slice(0, 3).map(project => <ProjectCard key={project.id} project={project} compact />)}</div></div></section>
    <section className="approach-section"><div className="container approach-grid"><div><span className="eyebrow dark"><span className="eyebrow-line" />MY APPROACH</span><h2>Curiosity meets<br /><em>clear execution.</em></h2></div><div><p>I enjoy connecting strong technical foundations with real user needs. Whether the task involves a web interface, a machine learning experiment, or language data, I value structured thinking and measurable progress.</p><Link className="btn btn-dark" to="/contact">Let's connect <span aria-hidden="true">↗</span></Link></div></div></section>
  </>;
}
