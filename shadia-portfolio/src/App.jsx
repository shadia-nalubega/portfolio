import { useEffect, useState } from 'react'
import './App.css'

import shadiaPhoto from './assets/shadia.png'
import ugslImage from './assets/ugsl.png'
import nyondoStockImage from './assets/nyondostock.png'
import agrotrackImage from './assets/agrotrack.png'
import farmbidImage from './assets/farmbid.png'

// ============================================================
// EXTERNAL LINKS
// ============================================================

const socialLinks = {
  github: 'https://github.com/shadia-nalubega',
  linkedin: 'https://www.linkedin.com/in/shadia-nalubega-8344063b3/',
  resume: null,
}

const CONTACT_FORM_ENDPOINT = 'https://formspree.io/f/myegwowq'

// ============================================================
// ICONS
// ============================================================

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5v-1.94c-2.78.62-3.37-1.37-3.37-1.37-.46-1.19-1.11-1.51-1.11-1.51-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.9-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.95.68 1.92v2.85c0 .28.18.61.69.5C19.14 20.6 22 16.77 22 12.25 22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V20.5H6.94V8.5ZM5.25 3.5A1.97 1.97 0 1 0 5.27 7.44 1.97 1.97 0 0 0 5.25 3.5ZM20.44 20.5H17.06V14.68C17.06 13.29 17.03 11.5 15.13 11.5C13.2 11.5 12.9 13.02 12.9 14.58V20.5H9.52V8.5H12.77V10.01H12.81C13.26 9.15 14.36 8.24 16 8.24C19.42 8.24 20.44 10.46 20.44 13.36V20.5Z" />
    </svg>
  )
}

function ResumeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" />
      <path d="M14 2v6h6" />
      <path d="M9 15h6M9 18h6" />
    </svg>
  )
}

// ============================================================
// PROJECTS
// ============================================================

const projects = [
  {
    title: 'UgSL Learning Platform',
    description:
      'A mobile-first platform designed to make Ugandan Sign Language learning more accessible through lessons, videos, quizzes and progress tracking.',
    tags: ['React', 'Django', 'DRF', 'PostgreSQL'],
    type: 'Education Platform',
    image: ugslImage,
    liveUrl: null,
  },

  {
    title: 'NyondoStock',
    description:
      'An inventory and sales management system designed for hardware businesses, with product management, stock tracking and sales workflows.',
    tags: ['Django', 'PostgreSQL', 'Bootstrap'],
    type: 'Business System',
    image: nyondoStockImage,

    // Your live NyondoStock project
    liveUrl: 'https://shadia.pythonanywhere.com',
  },

  {
    title: 'AgroTrack FMIS',
    description:
      'A farm management information system concept focused on helping farmers track activities, inputs, yields and financial information.',
    tags: ['React', 'Django REST', 'PostgreSQL'],
    type: 'AgriTech',
    image: agrotrackImage,
    liveUrl: null,
  },
  {
    title: 'FarmBid',
    description:
      'A platform for farmers to list and bid on agricultural products and services.',
    tags: ['React', 'Django REST', 'PostgreSQL'],
    type: 'AgriTech',
    image: farmbidImage,
    liveUrl: 'https://farmbidafrica.bolt.host/',
  },
]

// ============================================================
// PROJECT DETAIL
// ============================================================

function ProjectDetail({ project, onBack }) {
  return (
    <section className="project-detail">
      <button className="back-button" onClick={onBack}>
        ← Back to projects
      </button>

      <div className="project-detail-art">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="project-art"
        />
      </div>

      <span className="project-detail-type">{project.type}</span>

      <h1>{project.title}</h1>

      <p className="project-detail-description">
        {project.description}
      </p>

      <div className="tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <div className="project-detail-actions">
        {project.liveUrl ? (
          <a
            className="primary-button"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Live Project <span>↗</span>
          </a>
        ) : (
          <p className="project-detail-status">
            <span className="status-dot"></span>
            Work in progress — this project isn't live yet.
          </p>
        )}
      </div>
    </section>
  )
}

// ============================================================
// SKILLS
// ============================================================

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

// ============================================================
// APP
// ============================================================

function App() {
  const [activeProject, setActiveProject] = useState(null)

  // ----------------------------------------------------------
  // Contact form
  // ----------------------------------------------------------

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [formStatus, setFormStatus] = useState('idle')

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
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
        headers: {
          Accept: 'application/json',
        },
        body: new FormData(e.target),
      })

      if (response.ok) {
        setFormStatus('success')

        setFormData({
          name: '',
          email: '',
          message: '',
        })
      } else {
        setFormStatus('error')
      }
    } catch {
      setFormStatus('error')
    }
  }

  // ----------------------------------------------------------
  // Scroll reveal animation
  // ----------------------------------------------------------

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.15,
      }
    )

    revealEls.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [activeProject])

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <div className="portfolio">

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* ======================================================
          NAVBAR
      ====================================================== */}

     {!activeProject && (
  <header className="navbar">

    <a className="logo" href="#home">
      Shadia<span>.</span>
    </a>

    <nav aria-label="Primary">
      <a className="active" aria-current="page" href="#home">
        Home
      </a>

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
)}

      {/* ======================================================
          MAIN
      ====================================================== */}

      <main id="main-content" tabIndex={-1}>

        {activeProject ? (

          <ProjectDetail
            project={activeProject}
            onBack={() => setActiveProject(null)}
          />

        ) : (

          <>

            {/* ==================================================
                HERO
            ================================================== */}

            <section id="home" className="hero-section">

              <div className="hero-content">

                <div className="intro-pill">
                  <span className="pulse"></span>
                  Hello, I'm Shadia Nalubega
                </div>

                <h1>
                  Building intelligent
                  <br />
                  solutions for Businesses,
                  <span> Agriculture & Society.</span>
                </h1>

                <p className="hero-description">
                  Software engineering student passionate about building
                  useful technology at the intersection of Software
                  Engineering, AI, Agriculture and DevOps.
                </p>

                <div className="hero-actions">

                  <a
                    href="#projects"
                    className="primary-button"
                  >
                    View My Work <span>↗</span>
                  </a>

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

              {/* Hero image */}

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

                </div>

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

            {/* ==================================================
                ABOUT
            ================================================== */}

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
                    I’m a software engineering student who enjoys
                    turning ideas into useful digital products.
                  </p>

                  <p>
                    My interests sit at the intersection of software
                    engineering, artificial intelligence, agriculture
                    and DevOps. I enjoy understanding real problems
                    and then thinking about how technology can make
                    those problems easier to solve.
                  </p>

                  <p>
                    Right now, I’m strengthening my foundations in
                    Linux, networking, cloud technologies, containers
                    and automation while continuing to build software
                    projects.
                  </p>

                </div>

                <div className="about-cards">

                  <div className="info-card reveal">
                    <span>01</span>
                    <h3>Software Engineering</h3>
                    <p>
                      Building practical applications and APIs.
                    </p>
                  </div>

                  <div className="info-card reveal">
                    <span>02</span>
                    <h3>DevOps</h3>
                    <p>
                      Learning automation, containers and
                      infrastructure.
                    </p>
                  </div>

                  <div className="info-card reveal">
                    <span>03</span>
                    <h3>AgriTech</h3>
                    <p>
                      Using technology to solve agricultural
                      challenges.
                    </p>
                  </div>

                  <div className="info-card reveal">
                    <span>04</span>
                    <h3>AI</h3>
                    <p>
                      Exploring intelligent systems and their
                      applications.
                    </p>
                  </div>

                </div>

              </div>

            </section>

            {/* ==================================================
                SKILLS
            ================================================== */}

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

                  <article
                    className="skill-card reveal"
                    key={group.title}
                  >

                    <div className="skill-icon">
                      {group.icon}
                    </div>

                    <h3>{group.title}</h3>

                    <div className="skill-list">

                      {group.skills.map((skill) => (
                        <span key={skill}>
                          {skill}
                        </span>
                      ))}

                    </div>

                  </article>

                ))}

              </div>

            </section>

            {/* ==================================================
                PROJECTS
            ================================================== */}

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

                      window.scrollTo({
                        top: 0,
                        behavior: 'smooth',
                      })
                    }}
                    onKeyDown={(e) => {

                      if (
                        e.key === 'Enter' ||
                        e.key === ' '
                      ) {

                        e.preventDefault()

                        setActiveProject(project)

                        window.scrollTo({
                          top: 0,
                          behavior: 'smooth',
                        })

                      }

                    }}
                  >

                    {/* REAL PROJECT IMAGE */}

                    <div
                      className={`project-image project-${index + 1}`}
                    >

                      <img
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        className="project-art"
                      />

                      <span className="project-type-badge">
                        {project.type}
                      </span>

                    </div>

                    <div className="project-body">

                      <div className="project-title">

                        <h3>{project.title}</h3>

                        <span>↗</span>

                      </div>

                      <p>
                        {project.description}
                      </p>

                      <div className="tags">

                        {project.tags.map((tag) => (
                          <span key={tag}>
                            {tag}
                          </span>
                        ))}

                      </div>

                    </div>

                  </article>

                ))}

              </div>

            </section>

            {/* ==================================================
                JOURNEY
            ================================================== */}

            <section
              id="journey"
              className="section journey-section"
            >

              <div className="journey-grid">

                <div>

                  <div className="section-heading reveal">

                    <span className="section-number">
                      04
                    </span>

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
                          Started with programming fundamentals,
                          Python and web development.
                        </p>

                      </div>

                    </div>

                    <div className="timeline-item reveal">

                      <span>02</span>

                      <div>

                        <small>Building</small>

                        <h3>Creating real projects</h3>

                        <p>
                          Moved from tutorials into building
                          applications, APIs and problem-focused
                          systems.
                        </p>

                      </div>

                    </div>

                    <div className="timeline-item reveal">

                      <span>03</span>

                      <div>

                        <small>Expanding</small>

                        <h3>DevOps & AI</h3>

                        <p>
                          Expanding into Linux, Docker, CI/CD,
                          cloud, automation and intelligent systems.
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

                <div className="achievement-panel reveal">

                  <p>Beyond the code</p>

                  <h2>Achievements</h2>

                  {/* <div className="achievement">

                    <span>✦</span>

                    <div>

                      <h3>
                        Agri Business Development
                      </h3>

                      <p>
                        Licensed & Certified Agri Business
                        Service Provider.
                      </p>

                    </div>

                  </div> */}

                  <div className="achievement">

                    <span>◈</span>

                    <div>

                      <h3>Tech Communities</h3>

                      <p>
                        Actively growing through technology
                        communities and professional networks.
                      </p>

                    </div>

                  </div>

                  <div className="achievement">

                    <span>⌁</span>

                    <div>

                      <h3>Continuous Learning</h3>

                      <p>
                        Continuously developing skills across
                        software, agriculture and emerging
                        technologies.
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </section>

            {/* ==================================================
                CONTACT
            ================================================== */}

            <section
              id="contact"
              className="contact-section"
            >

              <div className="contact-glow"></div>

              <div className="contact-inner">

                <div className="contact-intro reveal">

                  <span className="section-number">
                    05
                  </span>

                  <p>Have a project or an idea?</p>

                  <h2>
                    Let’s build something
                    <span> meaningful.</span>
                  </h2>

                  <p className="contact-description">
                    I’m open to interesting projects,
                    collaborations and opportunities where
                    technology can create real impact.
                    Fill in the form, or reach me directly
                    through any of these.
                  </p>

                  {/* SOCIAL BUTTONS */}

                  <div className="contact-links">

                    <a
                      className="contact-chip"
                      href={socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GithubIcon />
                      GitHub
                    </a>

                    <a
                      className="contact-chip"
                      href={socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <LinkedinIcon />
                      LinkedIn
                    </a>

                    {socialLinks.resume ? (

                      <a
                        className="contact-chip"
                        href={socialLinks.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                      >
                        <ResumeIcon />
                        Resume
                      </a>

                    ) : (

                      <span
                        className="contact-chip is-disabled"
                        title="Resume coming soon"
                      >
                        <ResumeIcon />
                        Resume — coming soon
                      </span>

                    )}

                  </div>

                </div>

                {/* CONTACT FORM */}

                <form
                  className="contact-form reveal"
                  onSubmit={handleFormSubmit}
                >

                  <div className="form-row">

                    <label htmlFor="name">
                      Name
                    </label>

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

                    <label htmlFor="email">
                      Email
                    </label>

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

                    <label htmlFor="message">
                      Message
                    </label>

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
                    {formStatus === 'sending'
                      ? 'Sending…'
                      : 'Send Message'}

                    <span>↗</span>
                  </button>

                  <div
                    className="form-status-area"
                    role="status"
                    aria-live="polite"
                  >

                    {formStatus === 'success' && (
                      <p className="form-status success">
                        Thanks! Your message is on its way —
                        I'll get back to you soon.
                      </p>
                    )}

                    {formStatus === 'error' && (
                      <p className="form-status error">
                        Something went wrong sending that.
                        Please try again later.
                      </p>
                    )}

                    {formStatus === 'not-configured' && (
                      <p className="form-status error">
                        This form isn't connected yet.
                      </p>
                    )}

                  </div>

                </form>

              </div>

            </section>

          </>

        )}

      </main>

      {/* ======================================================
          FOOTER
      ====================================================== */}

      <footer>

        <div>

          <a className="logo" href="#home">
            Shadia<span>.</span>
          </a>

          <p>Building with purpose.</p>

        </div>

        <nav
          className="footer-links"
          aria-label="Footer"
        >
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <div
          className="social-links"
          aria-label="Social links"
        >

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