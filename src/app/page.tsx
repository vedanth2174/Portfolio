import { profile, projects, skillGroups } from '../content/portfolio';
import { EmailContact } from '../components/EmailContact';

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
            <h1 id="intro"><span className="muted">Hello, I’m</span><br />{profile.name},<br />a <mark>{profile.role}</mark></h1>
            <p className="intro">{profile.intro}</p>
            <div className="actions">
              <a className="button dark" href="#work">View my work <span aria-hidden="true">↘</span></a>
              <a className="button outline" href={profile.resume}>View résumé <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="hero-figure">
            <figcaption className="mono">⌗ QueueForge / job lifecycle</figcaption>
            <div className="selection">
              {Array.from({ length: 8 }, (_, index) => <i className="handle" key={index} aria-hidden="true" />)}
              <div className="hero-art" aria-hidden="true">
                <div className="art-header"><strong>QueueForge<span>.</span></strong><small>JOB LIFECYCLE</small></div>
                <div className="art-body">
                  <ol className="pipeline mono">
                    <li><span>01</span> Submit job</li>
                    <li><span>02</span> Persist in PostgreSQL</li>
                    <li><span>03</span> Claim and process</li>
                    <li><span>04</span> Complete or retry</li>
                  </ol>
                </div>
                <div className="art-footer"><span>Reliable<br />background jobs.</span><span>↻</span></div>
              </div>
            </div>
            <div className="figure-footer mono"><a href="#queueforge">Explore QueueForge ↘</a></div>
          </figure>
        </section>
        <section className="work wrap section" id="work" aria-labelledby="work-title">
          <p className="mono eyebrow">PORTFOLIO</p>
          <h2 id="work-title">Work</h2>
          <div className="projects">
            {projects.map((project) => (
              <article className="project" key={project.slug} id={project.slug}>
                <div className={`project-art ${project.theme}`} aria-hidden="true">
                  <span>{project.title}.</span><strong>{project.headline}</strong><span>✳</span>
                </div>
                <p className="mono eyebrow">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <details>
                  <summary>Project details</summary>
                  <p>{project.detail}</p>
                  {project.skills.length > 0 && <ul className="tags">{project.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>}
                </details>
                <ul className="link-list" aria-label={`${project.title} links`}>
                  {project.links.map((link) => <li key={link.href}><a href={link.href}>{link.label} <span aria-hidden="true">↗</span></a></li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section className="about section wrap" id="about" aria-labelledby="about-title">
          <div>
            <p className="mono eyebrow">BACKGROUND</p>
            <h2 id="about-title">About me</h2>
            <p className="section-intro">{profile.about}</p>
            <dl className="education">
              <div><dt>Education</dt><dd>{profile.institution}</dd></div>
              <div><dt>GPA</dt><dd>{profile.gpa}</dd></div>
            </dl>
          </div>
          <div>
            <h3>Skills</h3>
            <dl className="skill-groups">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <dt>{group.label}</dt>
                  <dd><ul className="tags">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <footer className="closing" id="contact">
        <div className="wrap">
          <p className="mono eyebrow">CONTACT</p><h2>Let’s talk.</h2>
          <EmailContact email={profile.email} />
          <ul className="link-list" aria-label="Social and résumé links">
            {profile.links.map((link) => <li key={link.href}><a href={link.href}>{link.label} <span aria-hidden="true">↗</span></a></li>)}
            <li><a href={profile.resume}>Résumé <span aria-hidden="true">↗</span></a></li>
          </ul>
          <div className="footer-line"><span>{profile.name}</span><a href="#top">Back to top ↑</a></div>
        </div>
      </footer>
    </>
  );
}
