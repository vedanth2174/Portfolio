import Image from 'next/image';
import { FaFileAlt, FaGithub, FaHome, FaLinkedin, FaTerminal } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { certificates, profile, projects, skillGroups } from '../content/portfolio';
import { EmailContact } from '../components/EmailContact';
import { InversionLens } from '../components/InversionLens';
import { ProjectStack } from '../components/ProjectStack';
import { ContactForm } from '../components/ContactForm';

function ProfileLinks() {
  const icons = { GitHub: FaGithub, LinkedIn: FaLinkedin, LeetCode: SiLeetcode };

  return (
    <ul className="nav-profiles" aria-label="Profile links">
      {profile.links.map((link) => {
        const Icon = icons[link.label];
        return (
          <li key={link.href}>
            <a className={`nav-icon nav-${link.label.toLowerCase()}`} href={link.href} aria-label={link.label} title={link.label}>
              <Icon aria-hidden="true" />
            </a>
          </li>
        );
      })}
      <li><a className="nav-icon nav-resume" href={profile.resume} aria-label="Résumé" title="Résumé"><FaFileAlt aria-hidden="true" /></a></li>
    </ul>
  );
}

export default function Home() {
  const [firstName] = profile.name.split(' ');

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <nav className="site-nav wrap" aria-label="Main navigation">
          <div className="nav-sections">
            <a className="nav-icon nav-home" href="#top" aria-label="Home" title="Home"><FaHome aria-hidden="true" /></a>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#certificates">Certificates</a>
          </div>
          <div className="nav-end">
            <ProfileLinks />
            <a className="button dark" href="#contact">Contact <span aria-hidden="true">↗</span></a>
          </div>
        </nav>
      </header>
      <main id="main">
        <section className="hero wrap" aria-labelledby="intro">
          <div className="hero-copy">
            <InversionLens>
              <p className="hero-greeting">My name is</p>
              <div className="hero-title-frame">
                <a className="hero-sticker sticker-work mono" href="#work">Built projects <span className="sticker-arrow" aria-hidden="true">↘</span></a>
                <a className="hero-sticker sticker-source mono" href={profile.links[0].href}>Find me on GitHub <span className="sticker-arrow" aria-hidden="true">↙</span></a>
                <span className="hero-sticker sticker-backend">Software Developer <span className="sticker-arrow" aria-hidden="true">↗</span></span>
                <h1 id="intro"><span className="name-line">{firstName}</span></h1>
                <span className="hero-sticker sticker-location">VIIT, Pune <span className="sticker-arrow" aria-hidden="true">↖</span></span>
              </div>
              <p className="hero-role mono">{profile.role} · Computer science &amp; engineering</p>
            </InversionLens>
            <div className="hero-introduction">
              <div className="hero-portrait portrait-left">
                <Image src="/vedant-portrait.jpg" alt={profile.name} width={1080} height={1080} unoptimized />
              </div>
              <a className="hero-portrait portrait-right developer-sticker" href="#queueforge" aria-label="Explore QueueForge, my background job processor">
                <FaTerminal aria-hidden="true" />
              </a>
              <p className="intro">{profile.intro}</p>
            </div>
            <div className="actions">
              <a className="button dark" href="#work">View my work <span aria-hidden="true">↘</span></a>
              <a className="button outline" href={profile.resume}>View résumé <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
        <section className="work wrap section" id="work" aria-labelledby="work-title">
          <div className="work-heading"><h2 id="work-title">Work</h2></div>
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
        <section className="section wrap" id="certificates" aria-labelledby="certificates-title">
          <h2 id="certificates-title">Certificates</h2>
          <ul className="certificate-grid">
            {certificates.map((certificate) => (
              <li className="certificate" key={certificate.href}>
                <p className="mono">{certificate.issuer}</p>
                <h3>{certificate.title}</h3>
                <time dateTime={certificate.date}>{certificate.dateLabel}</time>
                <a href={certificate.href} aria-label={`View certificate: ${certificate.title}`}>View certificate <span aria-hidden="true">↗</span></a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="closing" id="contact">
        <div className="wrap">
          <div className="contact-intro">
            <InversionLens className="contact-lens">
              <div className="smile-sticker" aria-hidden="true"><i /><i /><b /><span /></div>
            </InversionLens>
            <h2>Let’s talk.</h2>
            <p>Have a project in mind or a question about my work? Send me a note.</p>
          </div>
          <div className="contact-card">
            <ContactForm />
            <details className="contact-email">
              <summary>Email me directly</summary>
              <EmailContact email={profile.email} />
            </details>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="wrap">
            <div className="footer-main">
              <div className="footer-brand">
                <p className="footer-name">{profile.name}</p>
                <p className="footer-role mono">Software Developer</p>
              </div>
              <div className="footer-nav">
                <nav aria-label="Footer navigation">
                  <a href="#about">About</a>
                  <a href="#work">Work</a>
                  <a href="#certificates">Certificates</a>
                  <a href="#contact">Contact</a>
                </nav>
                <ProfileLinks />
              </div>
            </div>
            <div className="footer-line"><span>© 2026 {profile.name}</span><a href="#top">Back to top ↑</a></div>
          </div>
        </div>
      </footer>
    </>
  );
}
