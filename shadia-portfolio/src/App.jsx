import { useEffect, useState } from 'react'
import './App.css'
import shadiaPhoto from './assets/shadia.png'

// Central place for your external links — edit these, nothing else needs to change.
const socialLinks = {
  github: 'https://github.com/shadia-nalubega',
  linkedin: 'https://www.linkedin.com/in/shadia-nalubega-8344063b3/',
  // No CV yet — once you have one, put its path/URL here (e.g. a PDF placed
  // in your `public/` folder as '/shadia-cv.pdf') and the button below will
  // automatically switch from "Resume coming soon" to a real download link.
  resume: null,
}

// Sign up free at formspree.io, create a form, and paste your endpoint here
// (looks like 'https://formspree.io/f/abcdwxyz'). Until then, the contact
// form shows a friendly fallback pointing people to your email instead.
const CONTACT_FORM_ENDPOINT = 'https://formspree.io/f/myegwowq'

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5v-1.94c-2.78.62-3.37-1.37-3.37-1.37-.46-1.19-1.11-1.51-1.11-1.51-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.9-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.95.68 1.92v2.85c0 .28.18.61.69.5C19.14 20.6 22 16.77 22 12.25 22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M6.94 8.5H3.56V20.5H6.94V8.5ZM5.25 3.5A1.97 1.97 0 1 0 5.27 7.44 1.97 1.97 0 0 0 5.25 3.5ZM20.44 20.5H17.06V14.68C17.06 13.29 17.03 11.5 15.13 11.5C13.2 11.5 12.9 13.02 12.9 14.58V20.5H9.52V8.5H12.77V10.01H12.81C13.26 9.15 14.36 8.24 16 8.24C19.42 8.24 20.44 10.46 20.44 13.36V20.5Z" />
    </svg>
  )
}

function ResumeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" />
      <path d="M14 2v6h6" />
      <path d="M9 15h6M9 18h6" />
    </svg>
  )
}

// Themed cover illustrations for each project.
// These are hand-built placeholders — once a project has a real screenshot,
// swap the <ProjectArt> element below for an <img src={...} className="project-art" /> instead.

function UgslArt() {
  return (
    <svg className="project-art" viewBox="0 0 300 180" fill="none">
      <rect x="0" y="0" width="300" height="180" rx="14" fill="url(#ugslBg)" />
      <defs>
        <linearGradient id="ugslBg" x1="0" y1="0" x2="300" y2="180">
          <stop offset="0%" stopColor="#2a1148" />
          <stop offset="100%" stopColor="#1a0b2e" />
        </linearGradient>
      </defs>
      {/* screen */}
      <rect x="95" y="24" width="110" height="132" rx="16" fill="#120a1f" stroke="#a855f7" strokeOpacity="0.4" />
      {/* stylised open hand */}
      <g transform="translate(150 78)">
        <circle r="30" fill="#a855f7" fillOpacity="0.18" />
        <path
          d="M-16 18 L-16 -6 Q-16 -12 -10 -12 Q-4 -12 -4 -6 L-4 -14 Q-4 -20 2 -20 Q8 -20 8 -14 L8 -10 Q8 -16 14 -16 Q20 -16 20 -10 L20 6 Q20 22 6 26 L-6 26 Q-16 26 -16 18 Z"
          fill="#d8b4fe"
        />
      </g>
      {/* quiz dots */}
      <circle cx="115" cy="130" r="4" fill="#c084fc" />
      <circle cx="135" cy="130" r="4" fill="#c084fc" fillOpacity="0.4" />
      <circle cx="155" cy="130" r="4" fill="#c084fc" fillOpacity="0.4" />
      {/* play badge */}
      <circle cx="205" cy="35" r="16" fill="#7c3aed" />
      <path d="M200 28 L212 35 L200 42 Z" fill="white" />
    </svg>
  )
}

function StockArt() {
  return (
    <svg className="project-art" viewBox="0 0 300 180" fill="none">
      <rect x="0" y="0" width="300" height="180" rx="14" fill="url(#stockBg)" />
      <defs>
        <linearGradient id="stockBg" x1="0" y1="0" x2="300" y2="180">
          <stop offset="0%" stopColor="#0c1428" />
          <stop offset="100%" stopColor="#16284c" />
        </linearGradient>
      </defs>
      {/* stacked crates */}
      <rect x="60" y="95" width="52" height="42" rx="4" fill="#3b5bdb" fillOpacity="0.55" stroke="#93b4ff" strokeOpacity="0.4" />
      <rect x="118" y="70" width="52" height="67" rx="4" fill="#5c7cfa" fillOpacity="0.6" stroke="#93b4ff" strokeOpacity="0.5" />
      <rect x="176" y="50" width="52" height="87" rx="4" fill="#748ffc" fillOpacity="0.7" stroke="#c1d3ff" strokeOpacity="0.6" />
      {/* bar chart trend */}
      <rect x="65" y="145" width="10" height="18" fill="#93b4ff" fillOpacity="0.5" />
      <rect x="82" y="138" width="10" height="25" fill="#93b4ff" fillOpacity="0.6" />
      <rect x="99" y="128" width="10" height="35" fill="#93b4ff" fillOpacity="0.75" />
      {/* barcode */}
      <g transform="translate(200 150)" opacity="0.7">
        <rect x="0" y="0" width="2" height="14" fill="#c1d3ff" />
        <rect x="5" y="0" width="1" height="14" fill="#c1d3ff" />
        <rect x="9" y="0" width="3" height="14" fill="#c1d3ff" />
        <rect x="15" y="0" width="1" height="14" fill="#c1d3ff" />
        <rect x="19" y="0" width="2" height="14" fill="#c1d3ff" />
        <rect x="24" y="0" width="1" height="14" fill="#c1d3ff" />
      </g>
    </svg>
  )
}

function AgroArt() {
  return (
    <svg className="project-art" viewBox="0 0 300 180" fill="none">
      <rect x="0" y="0" width="300" height="180" rx="14" fill="url(#agroBg)" />
      <defs>
        <linearGradient id="agroBg" x1="0" y1="0" x2="300" y2="180">
          <stop offset="0%" stopColor="#0c1b16" />
          <stop offset="100%" stopColor="#183b2a" />
        </linearGradient>
      </defs>
      {/* rows of leaves = crop rows */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((col) => (
          <path
            key={`${row}-${col}`}
            transform={`translate(${72 + col * 42} ${70 + row * 30}) rotate(-20)`}
            d="M0 8 C0 -6 10 -10 14 0 C10 10 0 14 0 8 Z"
            fill="#6ee7b7"
            fillOpacity={0.25 + row * 0.1}
          />
        ))
      )}
      {/* yield trend line */}
      <polyline
        points="60,145 105,125 150,132 195,100 240,85"
        fill="none"
        stroke="#a7f3d0"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="240" cy="85" r="5" fill="#a7f3d0" />
    </svg>
  )
}

const projects = [
  {
    title: 'UgSL Learning Platform',
    description:
      'A mobile-first platform designed to make Ugandan Sign Language learning more accessible through lessons, videos, quizzes and progress tracking.',
    tags: ['React', 'Django', 'DRF', 'PostgreSQL'],
    type: 'Education Platform',
    Art: UgslArt,
  },
  {
    title: 'NyondoStock',
    description:
      'An inventory and sales management system designed for hardware businesses, with product management, stock tracking and sales workflows.',
    tags: ['Django', 'PostgreSQL', 'Bootstrap'],
    type: 'Business System',
    Art: StockArt,
    formerLiveUrl: 'shadia.pythonanywhere.com',
  },
  {
    title: 'AgroTrack FMIS',
    description:
      'A farm management information system concept focused on helping farmers track activities, inputs, yields and financial information.',
    tags: ['React', 'Django REST', 'PostgreSQL'],
    type: 'AgriTech',
    Art: AgroArt,
  },
]

// Shown in place of the main sections when a project card is clicked.
function ProjectDetail({ project, onBack }) {
  return (
    <section className="project-detail">
      <button className="back-button" onClick={onBack}>
        ← Back to projects
      </button>

      <div className={`project-detail-art project-${projects.indexOf(project) + 1}`}>
        <project.Art />
      </div>

      <span className="project-detail-type">{project.type}</span>
      <h1>{project.title}</h1>

      <p className="project-detail-status">
        <span className="status-dot"></span>
        Work in progress — this project isn't live yet.
      </p>

      {project.formerLiveUrl && (
        <p className="project-detail-note">
          This project was previously live at{' '}
          <strong>{project.formerLiveUrl}</strong>, but it is no longer
          hosted there.
        </p>
      )}

      <p className="project-detail-description">{project.description}</p>

      <div className="tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </section>
  )
}

const skillGroups = [
  {
    title: 'Languages',
    icon: '</>',
    skills: ['Python', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Frontend',
    icon: '◈',
    skills: ['React', 'Tailwind CSS', 'Bootstrap', 'Responsive UI'],
  },
  {
    title: 'Backend',
    icon: '⚙',
    skills: ['Django', 'Django REST Framework', 'REST APIs'],
  },
  {
    title: 'DevOps',
    icon: '⌘',
    skills: ['Linux', 'Git', 'Docker', 'CI/CD', 'Networking'],
  },
  {
    title: 'Databases',
    icon: '◉',
    skills: ['PostgreSQL', 'SQLite', 'Redis'],
  },
  {
    title: 'Tools',
    icon: '✦',
    skills: ['GitHub', 'VS Code', 'Postman', 'Figma'],
  },
]

function App() {
  const [activeProject, setActiveProject] = useState(null)

  // Contact form state
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState('idle') // idle | sending | success | error | not-configured

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()

    if (!CONTACT_FORM_ENDPOINT) {
      setFormStatus('not-configured')
      return
    }

    setFormStatus('sending')

    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.target),
      })

      if (response.ok) {
        setFormStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setFormStatus('error')
      }
    } catch {
      setFormStatus('error')
    }
  }

  useEffect(() => {
    // Find every element marked as "reveal" and watch when it scrolls into view.
    const revealEls = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            // Once it's revealed, stop watching it — no need to re-check on every scroll.
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 } // fire when ~15% of the element is visible
    )

    revealEls.forEach((el) => observer.observe(el))

    // Clean up the observer if the component ever unmounts.
    return () => observer.disconnect()
  }, [activeProject])

  return (
    <div className="portfolio">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="navbar">
        <a className="logo" href="#home">
          Shadia<span>.</span>
        </a>

        <nav aria-label="Primary">
          <a className="active" aria-current="page" href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-button" href="#contact">
          Let's Talk
        </a>
      </header>

      <main id="main-content" tabIndex={-1}>
        {activeProject ? (
          <ProjectDetail
            project={activeProject}
            onBack={() => setActiveProject(null)}
          />
        ) : (
          <>
        {/* HERO */}
        <section id="home" className="hero-section">
          <div className="hero-content">
            <div className="intro-pill">
              <span className="pulse"></span>
              Hello, I'm Shadia Nalubega
            </div>

            <h1>
              Building intelligent
              <br />
              solutions for
              <span> Agriculture & Society.</span>
            </h1>

            <p className="hero-description">
              Software engineering student passionate about building useful
              technology at the intersection of Software Engineering, AI,
              Agriculture and DevOps.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                View My Work <span>↗</span>
              </a>

              {/* <a href="#contact" className="secondary-button">
                Let's Talk
              </a> */}
            </div>

            <div className="tech-strip">
              <span>Currently exploring</span>
              <div>
                <b>Python</b>
                <i>•</i>
                <b>Django</b>
                <i>•</i>
                <b>Linux</b>
                <i>•</i>
                <b>Docker</b>
                <i>•</i>
                <b>DevOps</b>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="glow"></div>

            <div className="portrait-frame">
              <img
                src={shadiaPhoto}
                alt="Shadia Nalubega"
                className="portrait"
              />

              {/* <div className="portrait-overlay">
                <span>Software Engineer</span>
                <strong>Building with purpose.</strong>
              </div> */}
            </div>

            {/* <div className="floating-card card-one">
              <span>⌘</span>
              <div>
                <small>Focus</small>
                <strong>DevOps</strong>
              </div>
            </div> */}

            <div className="floating-card card-two">
              <span>✦</span>
              <div>
                <small>Exploring</small>
                <strong>AI + AgriTech</strong>
              </div>
            </div>

            <div className="floating-card card-three">
              <span>⌁</span>
              <div>
                <small>Building</small>
                <strong>Real-world Products</strong>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="section-heading reveal">
            <span className="section-number">01</span>
            <div>
              <p>Get to know me</p>
              <h2>About Me</h2>
            </div>
          </div>

          <div className="about-grid">
            <div className="about-text reveal">
              <p className="large-text">
                I’m a software engineering student who enjoys turning ideas
                into useful digital products.
              </p>

              <p>
                My interests sit at the intersection of software engineering,
                artificial intelligence, agriculture and DevOps. I enjoy
                understanding real problems and then thinking about how
                technology can make those problems easier to solve.
              </p>

              <p>
                Right now, I’m strengthening my foundations in Linux,
                networking, cloud technologies, containers and automation
                while continuing to build software projects.
              </p>
            </div>

            <div className="about-cards">
              <div className="info-card reveal">
                <span>01</span>
                <h3>Software Engineering</h3>
                <p>Building practical applications and APIs.</p>
              </div>

              <div className="info-card reveal">
                <span>02</span>
                <h3>DevOps</h3>
                <p>Learning automation, containers and infrastructure.</p>
              </div>

              <div className="info-card reveal">
                <span>03</span>
                <h3>AgriTech</h3>
                <p>Using technology to solve agricultural challenges.</p>
              </div>

              <div className="info-card reveal">
                <span>04</span>
                <h3>AI</h3>
                <p>Exploring intelligent systems and their applications.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="section-heading reveal">
            <span className="section-number">02</span>
            <div>
              <p>What I work with</p>
              <h2>Skills & Technologies</h2>
            </div>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card reveal" key={group.title}>
                <div className="skill-icon">{group.icon}</div>

                <h3>{group.title}</h3>

                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="section-heading project-heading reveal">
            <div>
              <span className="section-number">03</span>
              <p>Selected work</p>
              <h2>Featured Projects</h2>
            </div>

            <span className="project-note">
              More projects coming soon ↗
            </span>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article
                className="project-card reveal"
                key={project.title}
                role="button"
                tabIndex={0}
                onClick={() => {
                  setActiveProject(project)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setActiveProject(project)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                }}
              >
                <div className={`project-image project-${index + 1}`}>
                  <project.Art />
                  <span className="project-type-badge">{project.type}</span>
                </div>

                <div className="project-body">
                  <div className="project-title">
                    <h3>{project.title}</h3>
                    <span>↗</span>
                  </div>

                  <p>{project.description}</p>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* JOURNEY */}
        <section id="journey" className="section journey-section">
          <div className="journey-grid">
            <div>
              <div className="section-heading reveal">
                <span className="section-number">04</span>
                <div>
                  <p>How I got here</p>
                  <h2>My Learning Journey</h2>
                </div>
              </div>

              <div className="timeline">
                <div className="timeline-item reveal">
                  <span>01</span>
                  <div>
                    <small>Foundation</small>
                    <h3>Learning to build</h3>
                    <p>
                      Started with programming fundamentals, Python and web
                      development.
                    </p>
                  </div>
                </div>

                <div className="timeline-item reveal">
                  <span>02</span>
                  <div>
                    <small>Building</small>
                    <h3>Creating real projects</h3>
                    <p>
                      Moved from tutorials into building applications,
                      APIs and problem-focused systems.
                    </p>
                  </div>
                </div>

                <div className="timeline-item reveal">
                  <span>03</span>
                  <div>
                    <small>Expanding</small>
                    <h3>DevOps & AI</h3>
                    <p>
                      Expanding into Linux, Docker, CI/CD, cloud,
                      automation and intelligent systems.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="achievement-panel reveal">
              <p>Beyond the code</p>
              <h2>Achievements</h2>

              <div className="achievement">
                <span>✦</span>
                <div>
                  <h3>Agri Business Development</h3>
                  <p>Licensed & Certified Agri Business Service Provider.</p>
                </div>
              </div>

              <div className="achievement">
                <span>◈</span>
                <div>
                  <h3>Tech Communities</h3>
                  <p>
                    Actively growing through technology communities and
                    professional networks.
                  </p>
                </div>
              </div>

              <div className="achievement">
                <span>⌁</span>
                <div>
                  <h3>Continuous Learning</h3>
                  <p>
                    Continuously developing skills across software,
                    agriculture and emerging technologies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact-section">
          <div className="contact-glow"></div>

          <div className="contact-inner">
            <div className="contact-intro reveal">
              <span className="section-number">05</span>
              <p>Have a project or an idea?</p>

              <h2>
                Let’s build something
                <span> meaningful.</span>
              </h2>

              <p className="contact-description">
                I’m open to interesting projects, collaborations and
                opportunities where technology can create real impact. Fill
                in the form, or reach me directly through any of these.
              </p>

              <div className="contact-links">
                <a
                  className="contact-chip"
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon /> GitHub
                </a>

                <a
                  className="contact-chip"
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedinIcon /> LinkedIn
                </a>

                {socialLinks.resume ? (
                  <a
                    className="contact-chip"
                    href={socialLinks.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                  >
                    <ResumeIcon /> Resume
                  </a>
                ) : (
                  <span className="contact-chip is-disabled" title="Resume coming soon">
                    <ResumeIcon /> Resume — coming soon
                  </span>
                )}
              </div>
            </div>

            <form className="contact-form reveal" onSubmit={handleFormSubmit}>
              <div className="form-row">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="Your name"
                />
              </div>

              <div className="form-row">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleFormChange}
                  placeholder="you@example.com"
                />
              </div>

              <div className="form-row">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  value={formData.message}
                  onChange={handleFormChange}
                  placeholder="What are you working on?"
                />
              </div>

              <button
                type="submit"
                className="primary-button"
                disabled={formStatus === 'sending'}
              >
                {formStatus === 'sending' ? 'Sending…' : 'Send Message'}{' '}
                <span>↗</span>
              </button>

              <div className="form-status-area" role="status" aria-live="polite">
                {formStatus === 'success' && (
                  <p className="form-status success">
                    Thanks! Your message is on its way — I'll get back to you soon.
                  </p>
                )}

                {formStatus === 'error' && (
                  <p className="form-status error">
                    Something went wrong sending that. Please try emailing
                    me directly at{' '}
                    <a href="mailto:your-email@example.com">
                      your-email@example.com
                    </a>
                    .
                  </p>
                )}

                {formStatus === 'not-configured' && (
                  <p className="form-status error">
                    This form isn't connected yet — please email me
                    directly at{' '}
                    <a href="mailto:your-email@example.com">
                      your-email@example.com
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>
          </>
        )}
      </main>

      <footer>
        <div>
          <a className="logo" href="#home">
            Shadia<span>.</span>
          </a>
          <p>Building with purpose.</p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="social-links" aria-label="Social links">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GithubIcon />
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedinIcon />
          </a>
        </div>

        <p>© 2026 Shadia Nalubega</p>
      </footer>
    </div>
  )
}

export default App