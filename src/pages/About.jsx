import PageHeader from '../components/PageHeader.jsx';
import { profile } from '../data/site.js';
export default function About() {
  return <>
    <PageHeader kicker="A LITTLE ABOUT ME" title={<>Learning constantly.<br /><em>Building thoughtfully.</em></>} description="My background, interests, and the tools I use to turn ideas into working solutions." />
    <section className="section"><div className="container about-grid"><div className="about-feature"><div className="about-monogram">NI<span>.</span></div><p>CODE <span>×</span> CURIOSITY <span>×</span> IMPACT</p></div><div className="about-copy"><span className="eyebrow dark"><span className="eyebrow-line" />MY STORY</span><h2>From computer science<br />to applied problem-solving.</h2><p>{profile.biography}</p><div className="facts"><div><span>EDUCATION</span><strong>University of Babylon</strong><small>Computer Science background</small></div><div><span>CURRENT STUDIES</span><strong>Ural Federal University</strong><small>Master's studies</small></div><div><span>INTERESTS</span><strong>Web · Data · Language</strong><small>{profile.focus}</small></div></div></div></div></section>
    <section className="skills-section"><div className="container"><div className="section-heading"><div><span className="eyebrow dark"><span className="eyebrow-line" />MY TOOLKIT</span><h2>Skills & <em>technologies.</em></h2><p>A growing toolkit shaped by coursework and hands-on practice.</p></div></div><div className="skills-grid">{profile.skills.map((group, i) => <article className="skill-card" key={group.group}><span className="skill-number">0{i + 1}</span><h3>{group.group}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div></div></section>
  </>;
}
