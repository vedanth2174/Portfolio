import { profile, projects, skillGroups } from '../content/portfolio';
import { EmailContact } from '../components/EmailContact';
import { HeroLens } from '../components/HeroLens';
import { ProjectStack } from '../components/ProjectStack';

export default function Home() {
  const [firstName, ...lastName] = profile.name.split(' ');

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
            <HeroLens>
              <p className="hero-role mono">{profile.role} · Computer science &amp; engineering</p>
              <h1 id="intro">
                <span className="name-line">{firstName}</span>{' '}
                <span className="name-line">{lastName.join(' ')}</span>
              </h1>
            </HeroLens>
            <p className="intro">{profile.intro}</p>
            <div className="actions">
              <a className="button dark" href="#work">View my work <span aria-hidden="true">↘</span></a>
              <a className="button outline" href={profile.resume}>View résumé <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <a className="hero-note mono" href="#about">Backend-focused<br />full-stack developer <span aria-hidden="true">↘</span></a>
        </section>
        <section className="work wrap section" id="work" aria-labelledby="work-title">
          <h2 id="work-title">Work</h2>
          <ProjectStack>
            {projects.map((project) => (
              <article className={`project ${project.theme}`} key={project.slug} id={project.slug}>
                <span className="project-tab mono" aria-hidden="true">{project.title}</span>
                <div className="project-copy">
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
                </div>
                <div className="project-art">
                  <p className="mono">{project.headline}</p>
                  <ol>
                    {project.workflow.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </div>
              </article>
            ))}
          </ProjectStack>
        </section>
        <section className="about section wrap" id="about" aria-labelledby="about-title">
          <div>
            <h2 id="about-title">About me</h2>
            <p className="section-intro">{profile.about}</p>
            <dl className="education">
              <div><dt>Education</dt><dd>{profile.institution}</dd></div>
              <div><dt>GPA</dt><dd>{profile.gpa}</dd></div>
            </dl>
          </div>
          <div className="skill-sheet">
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
          <div className="contact-card">
            <h2>Let’s talk.</h2>
            <EmailContact email={profile.email} />
            <ul className="link-list" aria-label="Social and résumé links">
              {profile.links.map((link) => <li key={link.href}><a href={link.href}>{link.label} <span aria-hidden="true">↗</span></a></li>)}
              <li><a href={profile.resume}>Résumé <span aria-hidden="true">↗</span></a></li>
            </ul>
          </div>
          <div className="footer-line"><span>{profile.name}</span><a href="#top">Back to top ↑</a></div>
        </div>
      </footer>
    </>
  );
}
