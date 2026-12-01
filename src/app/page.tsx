import { profile, projects, skills } from '../content/portfolio';

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header wrap" id="top">
        <a className="wordmark" href="#top">{profile.name}<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="button dark" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
        </nav>
      </header>
      <main id="main">
        <section className="hero wrap" aria-labelledby="intro">
          <div className="hero-copy">
            <p className="status"><i /> Portfolio</p>
            <h1 id="intro"><span className="muted">Hello, I’m</span><br />{profile.name},<br />a <mark>{profile.role}</mark></h1>
            <p className="intro">{profile.intro}</p>
            <div className="actions">
              <a className="button dark" href="#work">View my work <span aria-hidden="true">↘</span></a>
              <a className="button outline" href="#contact">Say hello</a>
            </div>
          </div>
          <figure className="hero-figure">
            <figcaption className="mono">⌗ fieldnotes / interface study</figcaption>
            <div className="selection">
              {Array.from({ length: 8 }, (_, index) => <i className="handle" key={index} aria-hidden="true" />)}
              <div className="hero-art" aria-hidden="true">
                <div className="art-header"><strong>Fieldnotes<span>.</span></strong><small>WORKSPACE</small></div>
                <div className="art-body"><div className="art-grid" /><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="orbit-core" /></div>
                <div className="art-footer"><span>Make room<br />for ideas.</span><span>✳</span></div>
              </div>
            </div>
            <div className="figure-footer mono"><span>Selected concept</span><a href="#fieldnotes">Explore Fieldnotes ↘</a></div>
          </figure>
        </section>
        <section className="work wrap section" id="work" aria-labelledby="work-title">
          <p className="mono eyebrow">PORTFOLIO</p>
          <h2 id="work-title">Selected work</h2>
          <p className="section-intro">Example projects showing how this portfolio presents your work.</p>
          <div className="projects">
            {projects.map((project) => (
              <article className="project" key={project.slug} id={project.slug}>
                <div className={`project-art ${project.theme}`} aria-hidden="true">
                  <span>{project.title}.</span><strong>{project.headline}</strong><span>✳</span>
                </div>
                <p className="mono eyebrow">{project.category} · Concept</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <details><summary>Project details</summary><p>{project.detail}</p><ul className="tags">{project.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></details>
              </article>
            ))}
          </div>
        </section>
        <section className="about section wrap" id="about" aria-labelledby="about-title">
          <div><p className="mono eyebrow">BACKGROUND</p><h2 id="about-title">About me</h2><p className="section-intro">{profile.about}</p></div>
          <div><h3>Skills</h3><ul className="tags">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>
        </section>
      </main>
      <footer className="closing" id="contact">
        <div className="wrap">
          <p className="mono eyebrow">CONTACT</p><h2>Let’s talk.</h2>
          <a className="email" href={`mailto:${profile.email}`}>{profile.email} <span aria-hidden="true">↗</span></a>
          <div className="footer-line"><span>{profile.name}</span><a href="#top">Back to top ↑</a></div>
        </div>
      </footer>
    </>
  );
}
