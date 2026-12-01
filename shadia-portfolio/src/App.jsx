import { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    name: "Sign Connect",
    category: "Accessibility · Communication",
    description:
      "A Virtual Remote Interpreting platform designed to improve communication between Deaf and hearing people in Uganda through on-demand sign language interpretation.",
    details:
      "The platform brings together Deaf users, interpreters, and hearing participants through a digital communication experience. It is being developed with real-time communication, interpreter requests, notifications, and accessible user workflows.",
    stack: [
      "React",
      "Python",
      "Django REST Framework",
      "PostgreSQL",
      "LiveKit",
      "Docker",
    ],
    type: "Full-stack platform",
    status: "In development",
    visual: "sign",
    featured: true,
  },
  {
    number: "02",
    name: "UGSL Learning Platform",
    category: "Education · Accessibility",
    description:
      "A digital platform that makes Ugandan Sign Language more accessible through structured learning and practical sign language education.",
    details:
      "The platform is intended to help individuals learn Ugandan Sign Language through organised lessons and interactive learning experiences, making everyday communication more inclusive.",
    stack: ["React", "Python", "Django REST Framework", "PostgreSQL"],
    type: "Full-stack platform",
    status: "In development",
    visual: "ugsl",
    featured: true,
  },
  {
    number: "03",
    name: "PathSense",
    category: "IoT · Assistive Technology",
    description:
      "An obstacle-alert assistant designed to support visually impaired people by detecting obstacles at different heights.",
    details:
      "Built around an Arduino-based system, PathSense combines ultrasonic and infrared sensors with audible alerts. The intended implementation integrates the electronics into a conventional white cane.",
    stack: [
      "Arduino",
      "C/C++",
      "Ultrasonic Sensor",
      "IR Sensors",
      "Embedded Systems",
    ],
    type: "IoT prototype",
    status: "Prototype",
    visual: "pathsense",
    featured: true,
  },
  {
    number: "04",
    name: "Aqua Trace",
    category: "IoT · Embedded Systems",
    description:
      "An embedded-systems project exploring practical sensing and monitoring through hardware and software integration.",
    details:
      "A hands-on engineering project focused on building, testing, and validating an embedded prototype. The development process prioritises working hardware, reliable readings, and measurable testing.",
    stack: ["Arduino", "C/C++", "Sensors", "Embedded Systems"],
    type: "Embedded systems",
    status: "In development",
    visual: "aqua",
    featured: true,
  },
  {
    number: "05",
    name: "AgroTrack FMIS",
    category: "Agriculture · Digital Systems",
    description:
      "A farm management information system concept focused on helping agricultural operations organise and manage important farm information.",
    details:
      "AgroTrack explores how digital tools can support agricultural record keeping, farm operations, and more informed management decisions.",
    stack: ["Python", "Django", "PostgreSQL", "React"],
    type: "AgriTech platform",
    status: "Project",
    visual: "agro",
    featured: false,
  },
  {
    number: "06",
    name: "FarmBid",
    category: "Agriculture · Marketplace",
    description:
      "An agricultural marketplace concept connecting farmers directly with buyers, traders, and other agricultural businesses.",
    details:
      "FarmBid is designed around direct product discovery and negotiation. It explores how farmers can showcase available produce while buyers connect with suppliers and arrange transactions.",
    stack: ["TypeScript", "React", "PostgreSQL"],
    type: "Marketplace",
    status: "Project",
    visual: "farm",
    featured: false,
  },
  {
    number: "07",
    name: "Nyondo",
    category: "Software Engineering · Web Development",
    description:
      "A web application built with Python and Django, demonstrating backend development, data management, and application workflows.",
    details:
      "The project provided practical experience building a Django application, structuring backend functionality, working with a relational database, and connecting application features.",
    stack: ["Python", "Django", "SQLite", "HTML", "CSS"],
    type: "Web application",
    status: "Project",
    visual: "nyondo",
    featured: false,
  },
];

const capabilities = [
  {
    number: "01",
    title: "Backend Development",
    description:
      "Building application logic, APIs, authentication, and data-driven systems.",
    tools: ["Python", "Django", "Django REST Framework", "REST APIs"],
  },
  {
    number: "02",
    title: "Frontend Development",
    description:
      "Creating responsive interfaces and connecting them to backend services.",
    tools: ["JavaScript", "React", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    number: "03",
    title: "Databases",
    description:
      "Designing and working with relational databases and application data.",
    tools: ["PostgreSQL", "SQLite", "Neon", "Redis"],
  },
  {
    number: "04",
    title: "DevOps & Deployment",
    description:
      "Working with development environments, containers, automation, and deployment.",
    tools: ["Docker", "Linux", "Git", "GitHub Actions", "CI/CD"],
  },
  {
    number: "05",
    title: "IoT & Embedded Systems",
    description:
      "Exploring hardware-software integration through sensors and microcontrollers.",
    tools: ["Arduino", "C/C++", "Sensors", "Electronics"],
  },
  {
    number: "06",
    title: "Engineering Practice",
    description:
      "Collaborating on projects, testing functionality, and solving technical problems.",
    tools: ["Postman", "Figma", "VS Code", "GitHub"],
  },
];

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const filters = ["All", "Full-stack", "IoT", "Agriculture"];

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Full-stack")
      return (
        project.type === "Full-stack platform" ||
        project.type === "Web application"
      );
    if (activeFilter === "IoT")
      return (
        project.category.includes("IoT") ||
        project.category.includes("Embedded")
      );
    if (activeFilter === "Agriculture")
      return project.category.includes("Agriculture");
    return true;
  });

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          SN<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#expertise" onClick={closeMenu}>
            Expertise
          </a>
          <a href="#work" onClick={closeMenu}>
            Projects
          </a>
          <a href="#journey" onClick={closeMenu}>
            Journey
          </a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>
            Let's talk ↗
          </a>
          <div class="h-screen w-screen flex justify-center items-center dark:bg-gray-800">
            <button
              onclick="(() => document.body.classList.toggle('dark'))()"
              class="h-12 w-12 rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <svg
                class="fill-violet-700 block dark:hidden"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
              </svg>
              <svg
                class="fill-yellow-500 hidden dark:block"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot" />
              SOFTWARE ENGINEERING APPRENTICE
            </div>

            <p className="eyebrow">HELLO, I'M SHADIA NALUBEGA</p>

            <h1>
              Building technology
              <br />
              for <span>real-world impact.</span>
            </h1>

            <p className="hero-description">
              I am a software engineering apprentice interested in building
              useful digital products, exploring emerging technologies, and
              solving practical problems through technology.
            </p>

            <div className="hero-actions">
              <a href="#work" className="button button-primary">
                Explore my work <span>↗</span>
              </a>
              <a href="#contact" className="button button-secondary">
                Get in touch
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/shadia-nalubega"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/shadia-nalubega-8344063b3/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-frame">
              <img
                src="/src/assets/shadia.png"
                alt="Shadia Nalubega"
                className="portrait"
              />
              <div className="portrait-overlay">
                <span>CURIOUS MIND.</span>
                <span>INTENTIONAL BUILDER.</span>
              </div>
            </div>
            <div className="floating-note note-top">
              <span className="note-icon">✳</span>
              <div>
                <strong>Build. Learn. Improve.</strong>
                <small>My approach to engineering</small>
              </div>
            </div>
            <div className="floating-note note-bottom">
              <span className="note-icon">⌘</span>
              <div>
                <strong>Uganda</strong>
                <small>Based in East Africa</small>
              </div>
            </div>
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
          </div>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
          <span>01 — 05</span>
        </div>
      </section>

      <section className="intro-strip">
        <p>
          SOFTWARE ENGINEERING <span>✳</span> FULL-STACK DEVELOPMENT
          <span>✳</span> IOT & EMBEDDED SYSTEMS <span>✳</span> AGRITECH
        </p>
      </section>

      <section className="section about-section" id="about">
        <div className="section-heading">
          <span className="section-index">01 / ABOUT</span>
          <h2>
            A little about <span>me.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-lead">
            <p className="large-copy">
              I enjoy turning ideas into working solutions — especially
              solutions that address problems people experience in everyday
              life.
            </p>
          </div>

          <div className="about-detail">
            <p>
              My journey into technology has been shaped by hands-on learning,
              collaborative projects, experimentation, and a desire to
              understand how things work.
            </p>
            <p>
              Through my software engineering training at Refactory and
              practical project experience, I have worked across backend
              development, frontend interfaces, databases, deployment, and
              emerging technologies.
            </p>
            <p>
              I am particularly interested in the intersection of technology,
              agriculture, accessibility, and artificial intelligence.
            </p>
            <a href="#journey" className="text-link">
              More about my journey ↗
            </a>
          </div>
        </div>
      </section>

      <section className="section expertise-section" id="expertise">
        <div className="section-heading">
          <span className="section-index">02 / EXPERTISE</span>
          <h2>
            Tools I use. <span>Things I build.</span>
          </h2>
          <p className="section-subtitle">
            A growing technical toolkit developed through training and practical
            work.
          </p>
        </div>

        <div className="capabilities-grid">
          {capabilities.map((item) => (
            <article className="capability-card" key={item.number}>
              <span className="capability-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="tool-list">
                {item.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="work">
        <div className="section-heading projects-heading">
          <div>
            <span className="section-index">03 / SELECTED WORK</span>
            <h2>
              Ideas into <span>reality.</span>
            </h2>
            <p className="section-subtitle">
              A selection of projects, experiments, and engineering work.
            </p>
          </div>
          <span className="project-count">07 PROJECTS</span>
        </div>

        <div className="filter-bar">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "filter active" : "filter"}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.number}>
              <button
                className={`project-visual visual-${project.visual}`}
                onClick={() => setSelectedProject(project)}
                aria-label={`View ${project.name} details`}
              >
                <span className="visual-number">{project.number}</span>
                <span className="visual-symbol">
                  {project.visual === "sign" && "↗"}
                  {project.visual === "ugsl" && "手"}
                  {project.visual === "pathsense" && "⌁"}
                  {project.visual === "aqua" && "≈"}
                  {project.visual === "agro" && "✳"}
                  {project.visual === "farm" && "⌂"}
                  {project.visual === "nyondo" && "▤"}
                </span>
                <span className="visual-name">{project.name}</span>
                <span className="visual-open">VIEW PROJECT ↗</span>
              </button>

              <div className="project-info">
                <div className="project-meta">
                  <span>{project.category}</span>
                  <span>{project.status}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-stack">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <button
                  className="project-link"
                  onClick={() => setSelectedProject(project)}
                >
                  Explore project <span>↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
        >
          <article
            className="project-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              ✕
            </button>
            <span className="section-index">
              {selectedProject.number} / PROJECT DETAILS
            </span>
            <p className="modal-category">{selectedProject.category}</p>
            <h2>{selectedProject.name}</h2>
            <p className="modal-description">{selectedProject.details}</p>
            <div className="modal-meta">
              <div>
                <small>PROJECT TYPE</small>
                <strong>{selectedProject.type}</strong>
              </div>
              <div>
                <small>STATUS</small>
                <strong>{selectedProject.status}</strong>
              </div>
            </div>
            <h4>TECHNOLOGIES & TOOLS</h4>
            <div className="modal-stack">
              {selectedProject.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </article>
        </div>
      )}

      <section className="section journey-section" id="journey">
        <div className="section-heading">
          <span className="section-index">04 / MY JOURNEY</span>
          <h2>
            Learning by <span>building.</span>
          </h2>
        </div>

        <div className="journey-list">
          <article className="journey-item">
            <span className="journey-date">2026 — PRESENT</span>
            <div>
              <h3>Software Engineering Apprentice</h3>
              <p className="journey-place">Refactory · Groundbreaker Talents</p>
              <p>
                Developing practical software engineering skills through
                structured training, collaborative projects, and hands-on
                application development.
              </p>
            </div>
            <span className="journey-marker">01</span>
          </article>

          <article className="journey-item">
            <span className="journey-date">2026 — PRESENT</span>
            <div>
              <h3>IoT & Embedded Systems</h3>
              <p className="journey-place">Practical technical learning</p>
              <p>
                Exploring microcontrollers, sensors, electronics, and the
                integration of hardware with software through practical
                prototypes.
              </p>
            </div>
            <span className="journey-marker">02</span>
          </article>

          <article className="journey-item">
            <span className="journey-date">FEB — JUL 2026</span>
            <div>
              <h3>Software Engineering with Python</h3>
              <p className="journey-place">Refactory</p>
              <p>
                Built a foundation in Python programming, software development,
                and practical application building.
              </p>
            </div>
            <span className="journey-marker">03</span>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <span className="section-index">05 / GET IN TOUCH</span>
          <p className="contact-overline">HAVE AN IDEA OR OPPORTUNITY?</p>
          <h2>
            Let's build
            <br />
            something <span>meaningful.</span>
          </h2>
          <p className="contact-description">
            I am open to meaningful collaborations, learning opportunities, and
            projects that create practical impact.
          </p>
          <a
            href="mailto:your-email@example.com"
            className="button button-light"
          >
            Send me an email ↗
          </a>
          <div className="contact-socials">
            <a
              href="https://github.com/shadia-nalubega"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/shadia-nalubega-8344063b3/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a href="#home" className="brand">
          SN<span>.</span>
        </a>
        <p>Designed & built with intention by Shadia Nalubega.</p>
        <a href="#home">BACK TO TOP ↑</a>
        <span className="copyright">
          © {new Date().getFullYear()} SHADIA NALUBEGA
        </span>
      </footer>
    </main>
  );
}

export default App;
