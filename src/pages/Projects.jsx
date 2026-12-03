import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../data/site.js';

const categories = ['All projects', 'Web application', 'Machine learning', 'Natural language processing'];
export default function Projects() {
  const [active, setActive] = useState(categories[0]);
  const visible = active === 'All projects' ? projects : projects.filter(project => project.eyebrow.toLowerCase() === active.toLowerCase());
  return <>
    <PageHeader kicker="MY WORK" title={<>Selected projects.<br /><em>Real learning.</em></>} description="A mix of software projects and data-driven coursework, with the tools and thinking behind each one." />
    <section className="section"><div className="container"><div className="project-toolbar"><div><span className="eyebrow dark"><span className="eyebrow-line" />PROJECT LIBRARY</span><h2>Explore the work.</h2></div><p>{visible.length} {visible.length === 1 ? 'project' : 'projects'} shown</p></div><div className="filters" role="group" aria-label="Filter projects by category">{categories.map(category => <button type="button" key={category} className={`filter-chip ${active === category ? 'selected' : ''}`} onClick={() => setActive(category)} aria-pressed={active === category}>{category}</button>)}</div><div className="projects-grid full-grid">{visible.map(project => <ProjectCard key={project.id} project={project} />)}</div></div></section>
  </>;
}
