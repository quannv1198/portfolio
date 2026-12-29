import { useState } from 'react'
import './App.css'
import { content, defaultLang, languages, type Lang } from './data/content'

function App() {
  const [lang, setLang] = useState<Lang>(defaultLang)
  const t = content[lang]

  const navItems = [
    { id: 'about', label: t.ui.nav.about },
    { id: 'skills', label: t.ui.nav.skills },
    { id: 'experience', label: t.ui.nav.experience },
    { id: 'projects', label: t.ui.nav.projects },
    { id: 'education', label: t.ui.nav.education },
    { id: 'contact', label: t.ui.nav.contact },
  ]

  const handlePrint = () => window.print()

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a className="nav-logo" href="#top">
            <span>{t.profile.name}</span>
          </a>
          <nav className="nav-links">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
            <div className="lang-switch" role="group" aria-label="Language">
              {languages.map((l) => (
                <button
                  key={l}
                  type="button"
                  className={`lang-btn${lang === l ? ' active' : ''}`}
                  onClick={() => setLang(l)}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button type="button" className="print-btn" onClick={handlePrint}>
              {t.ui.exportPdf}
            </button>
          </nav>
        </div>
      </header>

      <main id="top">
        <section id="hero" className="hero container">
          <h1>{t.profile.name}</h1>
          <p className="hero-role">{t.profile.role}</p>
          <p className="hero-tagline">{t.profile.tagline}</p>
        </section>

        <section id="about" className="section container">
          <h2 className="section-title">{t.ui.nav.about}</h2>
          <div className="about-grid">
            <div className="about-text">
              {t.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="highlights">
              {t.about.highlights.map((h) => (
                <div className="highlight" key={h.label}>
                  <div className="highlight-label">{h.label}</div>
                  <div className="highlight-value">{h.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section container">
          <h2 className="section-title">{t.ui.nav.skills}</h2>
          <div className="skills-grid">
            {t.skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3 className="skill-group-title">{group.title}</h3>
                <div className="skill-tags">
                  {group.skills.map((s) => (
                    <span className="tag" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="section container">
          <h2 className="section-title">{t.ui.nav.experience}</h2>
          <div className="timeline">
            {t.experience.map((job) => (
              <article className="timeline-item" key={`${job.company}-${job.period}`}>
                <div className="timeline-head">
                  <span className="timeline-role">{job.role}</span>
                  <span className="timeline-company">{job.company}</span>
                  <span className="timeline-period">{job.period}</span>
                  {job.location && <span className="timeline-period">{job.location}</span>}
                </div>
                <ul className="timeline-points">
                  {job.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section container">
          <h2 className="section-title">{t.ui.nav.projects}</h2>
          <div className="projects-grid">
            {t.projects.map((project) => (
              <article className="project-card" key={project.name}>
                <h3 className="project-name">
                  {project.name}
                  {project.company && <span className="project-company">{project.company}</span>}
                </h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <a
                    className="project-link print-url"
                    href={project.link as string}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {String(project.link).replace(/^https?:\/\//, '')}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="personal-projects" className="section container">
          <h2 className="section-title">{t.ui.nav.personalProjects}</h2>
          <p className="contact-message">{t.ui.personalProjectsNote}</p>
          <div className="projects-grid">
            {t.personalProjects.map((project) => (
              <article className="project-card" key={project.name}>
                <h3 className="project-name">{project.name}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <a
                    className="project-link print-url"
                    href={project.link as string}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {String(project.link).replace(/^https?:\/\//, '')}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section container">
          <h2 className="section-title">{t.ui.nav.education}</h2>
          {t.education.map((edu) => (
            <div className="edu-item" key={edu.school}>
              <h3 className="edu-school">{edu.school}</h3>
              <p className="edu-degree">{edu.degree}</p>
              <p className="timeline-period">{edu.period}</p>
              {edu.detail && <p className="edu-detail">{edu.detail}</p>}
            </div>
          ))}
        </section>

        <section id="contact" className="section container">
          <h2 className="section-title">{t.contact.heading}</h2>
          <p className="contact-message">{t.contact.message}</p>
          <ul className="contact-list">
            <li>
              {t.contact.labels.email}:{' '}
              <a className="print-url" href={`mailto:${t.profile.email}`}>
                {t.profile.email}
              </a>
            </li>
            <li>
              {t.contact.labels.phone}: <span>{t.profile.phone}</span>
            </li>
            <li>
              {t.contact.labels.website}:{' '}
              <a className="print-url" href={t.profile.website} target="_blank" rel="noreferrer">
                {t.profile.website}
              </a>
            </li>
            <li>
              {t.contact.labels.github}:{' '}
              <a className="print-url" href={t.profile.github} target="_blank" rel="noreferrer">
                {t.profile.github}
              </a>
            </li>
            {t.profile.linkedin && (
              <li>
                {t.contact.labels.linkedin}:{' '}
                <a
                  className="print-url"
                  href={t.profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.profile.linkedin}
                </a>
              </li>
            )}
          </ul>
        </section>
      </main>
    </>
  )
}

export default App
