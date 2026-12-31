
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  X,
  Mail,
} from "lucide-react";

import "./style.css";

const year = new Date().getFullYear();

const skills = [
  { name: "Python", category: "Languages", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "NumPy", category: "Tools", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
  { name: "Pandas", category: "Tools", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
  { name: "Scikit-learn", category: "Tools", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg" },
  { name: "Artificial Intelligence", category: "Tools", symbol: "AI" },
  { name: "Machine Learning", category: "Tools", symbol: "ML" },
  { name: "NLP", category: "Tools", symbol: "NLP" },
  { name: "JavaScript", category: "Languages", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "HTML5", category: "Languages", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", category: "Languages", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "React", category: "Frameworks", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Node.js", category: "Frameworks", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "SQL", category: "Languages", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "DBMS", category: "Tools", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "OOP", category: "Languages", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { name: "Data Structures", category: "Languages", symbol: "DS" },
  { name: "Git & GitHub", category: "Tools", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "REST APIs", category: "Frameworks", symbol: "API" },
  { name: "Postman", category: "Tools", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
];

const projects = [
  {
    number: "01",
    type: "AI / MACHINE LEARNING",
    name: "AI Resume Screening System",
    description:
      "An AI-based resume screening project designed to analyze candidate resumes and help identify relevant skills and qualifications.",
    tags: ["Python", "AI", "NLP", "Machine Learning"],
    link: "https://github.com/gauravv-boop",
  },
  {
    number: "02",
    type: "DATA ANALYTICS",
    name: "Student Performance Dashboard",
    description:
      "A data-driven project to organize, analyze and understand student performance using database queries and structured information.",
    tags: ["SQL", "DBMS", "Data Analysis"],
    link: "https://github.com/gauravv-boop",
  },
  {
    number: "03",
    type: "WEB DEVELOPMENT",
    name: "Weather App",
    description:
      "A responsive weather application that fetches weather information using an API and displays it through a simple user interface.",
    tags: ["HTML", "CSS", "JavaScript", "API"],
    link: "https://github.com/gauravv-boop",
  },
  {
    number: "04",
    type: "SOFTWARE DEVELOPMENT",
    name: "Student Management System",
    description:
      "A student management application built to manage student records and perform basic data operations.",
    tags: ["C++", "OOP", "Data Structures"],
    link: "https://github.com/gauravv-boop",
  },
];

const experience = [
  {
    period: "MAY 2026 — JULY 2026",
    role: "Full Stack Development Intern",
    company: "CipherByte Technologies",
    logo: "/logos/cipherbyte.png",
    description:
      "Worked on web development concepts and gained practical exposure to building and improving web-based applications.",
  },
  {
    period: "JAN 2026 - FEB 2026",
    role: "Web Development Intern",
    company: "InAmigos Foundation",
    logo: "/logos/inamigos.png",
    description:
      "Gained practical experience in web development and worked with frontend technologies.",
  },
  {
    period: "APRIL 2026",
    role: "Creative Lead",
    company: "Techstrom 2.26 — College TechFest",
    logo: "/logos/techstrom.png",
    description:
      "Managed creative promotions, social media content, event posters and coordination for the college technical festival.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  const closeMenu = () => setMenuOpen(false);
  const filters = ["All", "Languages", "Frameworks", "Tools"];

  const filteredSkills =
    activeFilter === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeFilter);

  return (
    <>
      <div className="grain"></div>

      <header className="nav-wrap">
        <a href="#home" className="brand" onClick={closeMenu}>
          GK<span>.</span>
        </a>

        <nav className={menuOpen ? "open" : ""}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Let's Talk <ArrowUpRight size={14} />
          </a>
        </nav>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </header>

      <main>
        {/* HERO */}
        <section className="section hero" id="home">
          <div className="hero-top">
            <span className="eyebrow">
              <i></i> OPEN TO INTERNSHIPS & NEW OPPORTUNITIES
            </span>
            <span className="mono">KOLKATA, INDIA · 2023—2027</span>
          </div>

          <div className="hero-content">
            <p className="intro">
              HELLO, I'M GAURAV KUMAR / INFORMATION TECHNOLOGY
            </p>

            <h1>
              Not just curious
              <br />
              about <em>technology.</em>
              <br />
              I like making it work.
            </h1>

            <div className="hero-bottom">
              <p className="hero-copy">
                I'm Gaurav, an Information Technology student who
                enjoys understanding how things work and turning
                that curiosity into practical projects. From web
                development and databases to exploring AI and
                Machine Learning, I learn by building,
                experimenting and solving problems.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="button primary">
                  Explore My Work <ArrowDownRight size={17} />
                </a>

                <a href="#contact" className="text-link">
                  Let's Connect <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>

          <div className="hero-index">
            <span>01 / THE BUILDER'S NOTE</span>
            <span className="line"></span>
            <span>SCROLL TO EXPLORE</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="section-label">
            <span>01 / ABOUT ME</span>
            <span className="mono">A LITTLE INTRODUCTION</span>
          </div>

          <div className="about-grid">
            <div className="about-profile">
              <div className="profile-photo-wrap">
                <img
                  src={`${import.meta.env.BASE_URL}profile.png`}
                  alt="Gaurav Kumar"
                  className="profile-photo"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                    event.currentTarget.parentElement.classList.add(
                      "photo-missing"
                    );
                  }}
                />
              </div>

              <h2>
                Curious mind.
                <br />
                <em>Creative</em> builder.
              </h2>

              <span className="mono about-caption">
                INFORMATION TECHNOLOGY STUDENT
              </span>
            </div>

            <div className="about-text">
              <p>
                I'm Gaurav Kumar, a B.Tech Information Technology student
                at B.P. Poddar Institute of Management and Technology,
                Kolkata, affiliated with MAKAUT.
              </p>

              <p>
                I enjoy exploring software development, Python, data
                analytics and AI technologies. I like learning new
                technologies and applying them to practical projects.
              </p>

              <p>
                My goal is to continuously improve my technical skills,
                solve real-world problems and contribute to meaningful
                projects.
              </p>

              <div className="facts">
                <div>
                  <b>6.96/10</b>
                  <small>CGPA</small>
                </div>
                <div>
                  <b>2027</b>
                  <small>GRADUATION</small>
                </div>
                <div>
                  <b>B.Tech</b>
                  <small>INFORMATION TECHNOLOGY</small>
                </div>
              </div>

              <div className="education-details">
                <span className="mono">EDUCATION</span>
                <p>
                  <strong>College:</strong> B.P. Poddar Institute of
                  Management and Technology, Kolkata
                </p>
                <p>
                  <strong>University:</strong> Maulana Abul Kalam Azad
                  University of Technology (MAKAUT)
                </p>
                <p><strong>Batch:</strong> 2023 – 2027</p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <div className="section-label">
            <span>02 / MY TOOLKIT</span>
            <span className="mono">TECHNICAL EXPERTISE</span>
          </div>

          <div className="skills-head">
            <h2>
              Things I work <em>with.</em>
            </h2>
            <p>
              Technologies and tools I use while learning, building
              projects and solving problems.
            </p>
          </div>

          <div className="skill-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={activeFilter === filter ? "active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="hex-skill-grid">
            {filteredSkills.map((skill) => (
              <div className="hex-skill" key={skill.name}>
                <div className="hex-inner">
                  <div className="skill-logo-box">
                    {skill.logo ? (
                      <img
                        src={skill.logo}
                        alt={`${skill.name} logo`}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                          event.currentTarget.parentElement.classList.add(
                            "logo-fallback"
                          );
                          event.currentTarget.parentElement.textContent =
                            skill.name.slice(0, 3).toUpperCase();
                        }}
                      />
                    ) : (
                      <span className="skill-symbol">
                        {skill.symbol}
                      </span>
                    )}
                  </div>

                  <span className="skill-name">{skill.name}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <div className="section-label">
            <span>03 / SELECTED WORK</span>
            <span className="mono">PROJECTS & EXPERIMENTS</span>
          </div>

          <div className="work-heading">
            <h2>
              Things I've <em>built.</em>
            </h2>
            <p>
              A collection of projects where I explore ideas,
              technologies and practical problem-solving.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <span className="project-num mono">{project.number}</span>

                <div>
                  <span className="project-type">{project.type}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  aria-label={`View ${project.name}`}
                >
                  <ArrowUpRight size={19} />
                </a>
              </article>
            ))}
          </div>

          <p className="project-note">
            MORE PROJECTS AND EXPERIMENTS ON MY GITHUB.
          </p>
        </section>

        {/* EXPERIENCE */}
        <section className="section experience" id="experience">
          <div className="section-label">
            <span>04 / EXPERIENCE</span>
            <span className="mono">MY JOURNEY SO FAR</span>
          </div>

          <h2>
            Learning by <em>doing.</em>
          </h2>

          <div className="experience-grid">
            {experience.map((item) => (
              <article className="experience-card" key={item.company}>
                <div className="experience-logo-wrap">
                  <img
                    src={item.logo}
                    alt={`${item.company} logo`}
                    className="experience-logo"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                      event.currentTarget.parentElement.classList.add(
                        "experience-logo-missing"
                      );
                      event.currentTarget.parentElement.textContent =
                        item.company;
                    }}
                  />
                </div>

                <span className="experience-period">{item.period}</span>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.description}</p>
                <span className="experience-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact" id="contact">
          <div className="section-label">
            <span>05 / CONTACT</span>
            <span className="mono">LET'S CONNECT</span>
          </div>

          <p className="eyebrow">
            HAVE A PROJECT OR OPPORTUNITY?
          </p>

          <h2>
            Let's make
            <br />
            something <em>great.</em>
          </h2>

          <a
            href="mailto:itssgauravchy@gmail.com"
            className="contact-email"
          >
            itssgauravchy@gmail.com
            <ArrowUpRight size={20} />
          </a>

          <div className="socials">
            <a
              href="https://github.com/gauravv-boop"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} />
            </a>

            <a
              href="https://www.linkedin.com/in/gaurav-kumar-89231628a/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={13} />
            </a>

            <a href="mailto:itssgauravchy@gmail.com">
              <Mail size={16} /> Email
              <ArrowUpRight size={13} />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="brand">
          GK<span>.</span>
        </a>
        <span>DESIGNED & BUILT BY GAURAV KUMAR</span>
        <span>© {year} ALL RIGHTS RESERVED</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
