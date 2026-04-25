import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FiLinkedin, FiMail, FiArrowDown, FiDownload, FiEye, FiMapPin, FiSend, FiExternalLink, FiSun, FiMoon } from 'react-icons/fi';
import picture from './picture.png';
import './App.css';

// ============================================================
// DATA — Edit everything here
// ============================================================
const personalInfo = {
  name: "Darwin C. Villanueva Jr.",
  firstName: "Darwin",
  title: "Aspiring Embedded Systems Engineer",
  subtitle: "Computer Engineering Student | Hardware Enthusiast | Problem Solver",
  tagline: "Building the bridge between hardware and software — one circuit at a time.",
  school: "FAITH Colleges",
  course: "Bachelor of Science in Computer Engineering",
  yearLevel: "3rd Year",
  email: "s2023102048@firstasia.edu.ph",
  github: "https://github.com/s2023102048",
  linkedin: "https://www.linkedin.com/in/darwin-jr-villanueva-8b2858380",
  location: "Tanauan City, Batangas",
  photo: picture,
};

const aboutMe = {
  intro: "I am Darwin Jr. C. Villanueva, a 3rd-year Computer Engineering student at FAITH Colleges with a deep passion for embedded systems and hardware-software integration.",
  whyCPE: "I chose Computer Engineering because I was fascinated by how machines think — how a sequence of electrical signals can become a fully functional intelligent system.",
  interests: "My primary interest lies in embedded systems design, FPGA development, and IoT applications. I enjoy working close to the hardware while leveraging software to bring systems to life.",
  goals: "My goal is to become a professional Embedded Systems Engineer, contributing to innovative technologies in automation, smart systems, and IoT.",
  strengths: ["Analytical Thinking", "Attention to Detail", "Team Collaboration", "Fast Learner", "Problem Solving"],
};

const education = [
  {
    school: "FAITH Colleges",
    degree: "Bachelor of Science in Computer Engineering",
    period: "2022 – Present",
    yearLevel: "3rd Year",
    status: "Current",
    details: "Focusing on embedded systems, digital circuit design, and software development.",
    relevantCourses: ["Digital Logic Design", "Microprocessors & Microcontrollers", "Data Structures & Algorithms", "Signals & Systems", "Computer Architecture"],
  },
  {
    school: "FAITH Catholic School",
    degree: "Senior High School — STEM Strand",
    period: "2020 – 2022",
    yearLevel: "",
    status: "Graduated",
    details: "Completed Senior High School under the STEM strand (STEM Engineering).",
    relevantCourses: [],
  },
  {
    school: "FAITH Catholic School",
    degree: "Junior High School",
    period: "2016 – 2020",
    yearLevel: "",
    status: "Graduated",
    details: "Completed Junior High School at FAITH Catholic School.",
    relevantCourses: [],
  },
];

const skills = {
  programmingLanguages: [
    { name: "C++", level: 85 },
    { name: "Python", level: 80 },
    { name: "Java", level: 70 },
    { name: "JavaScript", level: 75 },
    { name: "Verilog HDL", level: 65 },
  ],
  webDevelopment: [
    { name: "HTML / CSS", level: 85 },
    { name: "ReactJS", level: 75 },
  ],
  hardwareTools: [
    { name: "Arduino", level: 85 },
    { name: "Proteus (Simulation)", level: 70 },
    { name: "FPGA / Verilog", level: 65 },
    { name: "Multimeter & Oscilloscope", level: 75 },
    { name: "Xilinx / Quartus Prime", level: 70 },
    { name: "ESP32 & IoT", level: 80 },
    { name: "EasyEDA / PCB Design", level: 75 },
    { name: "MATLAB", level: 70 },
    { name: "Logic Analyzer", level: 70 },
  ],
  softSkills: ["Problem Solving", "Teamwork", "Communication", "Time Management", "Critical Thinking"],
};

const projects = [
  {
    id: 1,
    title: "Automatic Plate Number Recognition",
    category: "Software / AI",
    description: "A computer vision system that automatically detects and reads vehicle license plates from images or video streams, developed as a CPE Capstone Project (CPE-CP2).",
    tools: ["Python", "OpenCV", "Tesseract OCR", "Machine Learning"],
    role: "Lead Developer",
    github: "", demo: "", image: null,
  },
  {
    id: 2,
    title: "PyQt6-Based Component Management System with MySQL Integration",
    category: "Software / OOP",
    description: "An object-oriented desktop application built with PyQt6 that manages electronic components through a MySQL database backend, applying core OOP principles such as inheritance, encapsulation, and polymorphism.",
    tools: ["Python", "PyQt6", "MySQL", "OOP"],
    role: "Full-Stack Developer",
    github: "", demo: "", image: null,
  },
  {
    id: 3,
    title: "RLC Circuit Analyzer Using Laplace Transform Techniques",
    category: "Circuit / Math",
    description: "Mathematical analysis and simulation of RLC circuits using Laplace Transform methods to derive and verify time-domain and frequency-domain behavior for CPE Mathematics.",
    tools: ["MATLAB", "Laplace Transform", "Circuit Theory"],
    role: "Circuit Analyst",
    github: "", demo: "", image: null,
  },

  {
    id: 5,
    title: "FPGA-Based Elevator Control System",
    category: "FPGA / Digital Design",
    description: "A hardware-level elevator control system implemented on an FPGA using Verilog HDL, featuring floor selection logic, door timing control, and directional movement using finite state machines.",
    tools: ["Verilog HDL", "FPGA", "Quartus Prime", "FSM Design"],
    role: "FPGA Designer",
    github: "", demo: "", image: null,
  },
  {
    id: 6,
    title: "Two-Digit Decimal Counter Circuit",
    category: "Circuit / Electronics",
    description: "Hardware implementation of a two-digit (00–99) decimal counter circuit using 7-segment displays and cascaded BCD counter ICs on a breadboard or PCB.",
    tools: ["Digital ICs", "7-Segment Display", "BCD Counter", "Breadboard"],
    role: "Circuit Builder",
    github: "", demo: "", image: null,
  },
  {
    id: 7,
    title: "Automated Egg Incubation System",
    category: "Embedded / IoT",
    description: "An IoT-enabled automated egg incubator featuring feedback-controlled actuator management for temperature and humidity regulation, with real-time environmental monitoring and remote data logging.",
    tools: ["Arduino", "ESP32", "DHT22 Sensor", "PID Control", "IoT", "C++"],
    role: "Embedded Systems & IoT Developer",
    github: "", demo: "", image: null,
  },
  {
    id: 8,
    title: "RISC-V Register File Design and Testbench Development",
    category: "FPGA / Digital Design",
    description: "Design and simulation of a RISC-V register file architecture in Verilog HDL, including a comprehensive testbench to verify read/write operations and data integrity across all registers.",
    tools: ["Verilog HDL", "RISC-V Architecture", "ModelSim", "Testbench"],
    role: "Hardware Designer",
    github: "", demo: "", image: null,
  },
  {
    id: 9,
    title: "Boolean Expression Calculator and Simplifier using Boolean Algebra",
    category: "Software / OOP",
    description: "A desktop application featuring a graphical user interface that simplifies Boolean expressions using Karnaugh Map and algebraic methods, with dynamic visual rendering of the resulting logic gate circuit.",
    tools: ["Python", "Tkinter", "Boolean Algebra", "K-Map"],
    role: "Developer & UI Designer",
    github: "", demo: "", image: null,
  },
  {
    id: 10,
    title: "ESP32-Based Embedded System with Peripheral Interfacing",
    category: "Embedded / IoT",
    description: "An embedded system project built around the ESP32 microcontroller, integrating multiple peripherals such as sensors, displays, and communication modules to demonstrate real-time data acquisition and control.",
    tools: ["ESP32", "C++", "Arduino IDE", "I2C", "SPI", "UART"],
    role: "Embedded Systems Developer",
    github: "", demo: "", image: null,
  },
  {
    id: 11,
    title: "Digital System Design Troubleshooting",
    category: "Circuit / Electronics",
    description: "Systematic identification and resolution of faults in digital logic circuits, including combinational and sequential designs, using oscilloscopes, logic analyzers, and simulation tools.",
    tools: ["Oscilloscope", "Logic Analyzer", "Proteus", "Digital ICs"],
    role: "Systems Troubleshooter",
    github: "", demo: "", image: null,
  },
  {
    id: 12,
    title: "32-bit ALU Architecture Design",
    category: "FPGA / Digital Design",
    description: "Design and implementation of a 32-bit Arithmetic Logic Unit (ALU) capable of performing arithmetic and logical operations, synthesized and simulated using Verilog HDL on Xilinx.",
    tools: ["Verilog HDL", "Xilinx", "FPGA"],
    role: "Hardware Designer",
    github: "", demo: "", image: null,
  },
];



const competitions = [
  {
    name: "Collegiate Varsity Chess Player",
    year: "2017 – Present",
    role: "Competitive Player",
    award: "",
    organizer: "NCAA SOUTH PLAYER CHESS",
    description: "Representing the school as a competitive chess player at the varsity level in the NCAA South.",
  },
  {
    name: "CPE Olympics Chess Champion",
    year: "2026",
    role: "Gold Medalist",
    award: "",
    organizer: "CPE Olympics",
    description: "Competed and won the Gold Medal in chess at the CPE Olympics 2026.",
  },
];



const certificates = [
  {
    title: "Building Sustainable Future: Empowering Communities through HIV Awareness and Education",
    organizer: "FAITH Colleges",
    date: "2024",
    image: "/certificates/building sustainable.jpg",
  },
  {
    title: "Engineering the Future: Career Stories and Industry Insights",
    organizer: "FAITH Colleges — College of Engineering",
    date: "2024",
    image: "/certificates/Engineering the Future.png",
  },
  {
    title: "Arduino Workshop Part 2: Integration of Hardware",
    organizer: "FAITH Colleges — CPE Department",
    date: "2024",
    image: "/certificates/arduino workshop.png",
  },
  {
    title: "Backend Development Foundations: From Concepts to Practice",
    organizer: "FAITH Colleges — CITE Department",
    date: "2024",
    image: "/certificates/backend.png",
  },
  {
    title: "2026 Collaborative Project Presentation and Prototype Exhibition",
    organizer: "FAITH Colleges — College of Engineering",
    date: "2026",
    image: "/certificates/2026 collab.PNG",
  },
];

const navLinks = [
  { label: "Home", to: "home" },
  { label: "About", to: "about" },
  { label: "Education", to: "education" },
  { label: "Skills", to: "skills" },
  { label: "Projects", to: "projects" },
  { label: "Extracurricular", to: "competitions" },
  { label: "Certificates", to: "certificates" },
  { label: "Resume", to: "resume" },
  { label: "Contact", to: "contact" },
];

// ============================================================
// COMPONENTS
// ============================================================

function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <div className="navbar__brand">
          <span className="navbar__initials">DJV</span>
          <span className="navbar__name">{personalInfo.firstName}</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          <button className={`navbar__toggle ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to} smooth={false} duration={0} offset={-70} spy={true} activeClass="active" onClick={() => setMenuOpen(false)}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <section id="home" className="home">
      <div className="home__grid" />
      <div className="container home__container">
        <div className="home__content">
          <p className="home__pre-label"><span className="home__dot" />// init :: portfolio.exe — Hello, World! I am</p>
          <h1 className="home__name">
            {personalInfo.name.split(' ').map((word, i) => (
              <span key={i} className="home__name-word" style={{ animationDelay: `${i * 0.1}s` }}>{word} </span>
            ))}
          </h1>
          <div className="home__title-row">
            <span className="home__title-bar" />
            <p className="home__title">{personalInfo.title}</p>
            <span className="home__title-bar" />
          </div>
          <p className="home__subtitle">{personalInfo.subtitle}</p>
          <blockquote className="home__tagline">"{personalInfo.tagline}"</blockquote>
          <div className="home__meta">
            <span className="home__meta-item"><span className="home__meta-dot" />{personalInfo.school}</span>
            <span className="home__meta-sep">·</span>
            <span className="home__meta-item"><span className="home__meta-dot" />{personalInfo.yearLevel} — {personalInfo.course}</span>
          </div>
          <div className="home__actions">
            <Link to="projects" smooth={true} duration={600} offset={-70}><button className="btn btn-primary">View My Work</button></Link>
            <Link to="contact" smooth={true} duration={600} offset={-70}><button className="btn btn-outline">Get in Touch</button></Link>
          </div>
          <div className="home__socials">
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /></a>
            <a href={`mailto:${personalInfo.email}`}><FiMail /></a>
          </div>
        </div>
        <div className="home__photo-wrapper">
          <div className="home__photo-frame">
            {personalInfo.photo ? (
              <img src={personalInfo.photo} alt={personalInfo.name} className="home__photo" />
            ) : (
              <div className="home__photo-placeholder">
                <span className="home__photo-initials">DJV</span>
                <p>Add photo in<br /><code>App.js</code></p>
              </div>
            )}
          </div>
          <div className="home__photo-deco" />
          <div className="home__photo-deco-2" />
          <div className="home__photo-deco-3" />
        </div>
      </div>
      <Link to="about" smooth={true} duration={600} offset={-70} className="home__scroll-hint">
        <span>Scroll Down</span>
        <FiArrowDown className="home__scroll-icon" />
      </Link>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header">
          <span className="section-label">01. About</span>
          <h2 className="section-title">Who I <span>Am</span></h2>
          <div className="section-divider" />
        </div>
        <div className="about__grid">
          <div className="about__text">
            <p className="about__intro">{aboutMe.intro}</p>
            <p className="about__para">{aboutMe.whyCPE}</p>
            <p className="about__para">{aboutMe.interests}</p>
            <p className="about__para">{aboutMe.goals}</p>
            <div className="about__details">
              <div className="about__detail-item"><span className="about__detail-label">School</span><span className="about__detail-value">{personalInfo.school}</span></div>
              <div className="about__detail-item"><span className="about__detail-label">Course</span><span className="about__detail-value">{personalInfo.course}</span></div>
              <div className="about__detail-item"><span className="about__detail-label">Year Level</span><span className="about__detail-value">{personalInfo.yearLevel}</span></div>
              <div className="about__detail-item"><span className="about__detail-label">Focus Area</span><span className="about__detail-value">Embedded Systems & IoT</span></div>
              <div className="about__detail-item"><span className="about__detail-label">Extracurricular</span><span className="about__detail-value">Varsity Chess — NCAA South (2017 – Present)</span></div>
            </div>
          </div>
          <div className="about__strengths-col">
            <div className="card">
              <h3 className="about__strengths-title">Core Strengths</h3>
              <ul className="about__strengths-list">
                {aboutMe.strengths.map((s) => <li key={s} className="about__strength-item"><span className="about__strength-icon">◆</span>{s}</li>)}
              </ul>
            </div>
            <div className="card about__quote-card">
              <p className="about__quote">"The best engineers are those who love learning — because technology never stops evolving."</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section" style={{ position: 'relative' }}>
      <div className="edu__bg-deco" />
      <div className="container">
        <div className="section-header">
          <span className="section-label">02. Education</span>
          <h2 className="section-title">Academic <span>Background</span></h2>
          <div className="section-divider" />
        </div>
        <div className="edu__timeline">
          {education.map((edu, i) => (
            <div key={i} className={`edu__item ${edu.status === 'Current' ? 'edu__item--current' : ''}`}>
              <div className="edu__line-col">
                <div className="edu__dot" />
                {i < education.length - 1 && <div className="edu__connector" />}
              </div>
              <div className="card edu__card">
                {edu.status === 'Current' && <span className="edu__badge">Current</span>}
                <div className="edu__header">
                  <div><h3 className="edu__school">{edu.school}</h3><p className="edu__degree">{edu.degree}</p></div>
                  <div className="edu__period-badge">{edu.period}</div>
                </div>
                {edu.yearLevel && <p className="edu__year">Year Level: <strong>{edu.yearLevel}</strong></p>}
                <p className="edu__details-text">{edu.details}</p>
                {edu.relevantCourses.length > 0 && (
                  <div>
                    <p className="edu__courses-label">Relevant Coursework</p>
                    <div className="edu__courses-list">{edu.relevantCourses.map((c) => <span key={c} className="tag">{c}</span>)}</div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillTag({ name }) {
  return <span className="skills__soft-tag">{name}</span>;
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">03. Skills</span>
          <h2 className="section-title">Technical <span>Expertise</span></h2>
          <div className="section-divider" />
        </div>
        <div className="skills__grid">
          <div className="card">
            <h3 className="skills__col-title"><span className="skills__col-icon">{'</>'}</span> Programming Languages</h3>
            <div className="skills__tag-list">{skills.programmingLanguages.map((s) => <SkillTag key={s.name} name={s.name} />)}</div>
            <h3 className="skills__col-title" style={{ marginTop: 28 }}><span className="skills__col-icon">⚡</span> Web Development</h3>
            <div className="skills__tag-list">{skills.webDevelopment.map((s) => <SkillTag key={s.name} name={s.name} />)}</div>
          </div>
          <div className="card">
            <h3 className="skills__col-title"><span className="skills__col-icon">🔧</span> Hardware & Tools</h3>
            <div className="skills__tag-list">{skills.hardwareTools.map((s) => <SkillTag key={s.name} name={s.name} />)}</div>
          </div>
        </div>
        <div className="skills__soft">
          <h3 className="skills__soft-title">Soft Skills</h3>
          <div className="skills__soft-list">{skills.softSkills.map((s) => <span key={s} className="skills__soft-tag">{s}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

const PROJECT_CATEGORIES = ['All', 'Software / AI', 'Software / OOP', 'Embedded / IoT', 'FPGA / Digital Design', 'Circuit / Electronics', 'Circuit / PCB Design', 'Circuit / Math'];

function Projects() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">04. Projects & Achievements</span>
          <h2 className="section-title">Projects & <span>Achievements</span></h2>
          <div className="section-divider" />
        </div>
        <div className="projects__filters">
          {PROJECT_CATEGORIES.map((cat) => (
            <button key={cat} className={`projects__filter-btn ${filter === cat ? 'active' : ''}`} onClick={() => setFilter(cat)}>{cat}</button>
          ))}
        </div>
        <div className="projects__grid">
          {filtered.map((proj) => (
            <div key={proj.id} className="card project-card">
              <div className="project-card__body">
                <span className="project-card__category">{proj.category}</span>
                <h3 className="project-card__title">{proj.title}</h3>
                <p className="project-card__desc">{proj.description}</p>
                <p className="project-card__role"><span className="project-card__role-label">Role: </span>{proj.role}</p>
                <div className="project-card__tools">{proj.tools.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                <div className="project-card__links">
                  {proj.demo && <a href={proj.demo} target="_blank" rel="noreferrer" className="project-card__link"><FiExternalLink /> Demo</a>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Competitions() {
  return (
    <section id="competitions" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">05. Extracurricular</span>
          <h2 className="section-title">Competitions & <span>Extracurricular</span></h2>
          <div className="section-divider" />
        </div>
        {competitions.length === 0 ? (
          <div className="empty-state"><span style={{ fontSize: '2rem' }}>🥇</span><p>Add your activities in the <code style={{ color: 'var(--gold)' }}>competitions</code> array in App.js</p></div>
        ) : (
          <div className="competitions__list">
            {competitions.map((comp, i) => (
              <div key={i} className="card competition-card">
                <div className="competition-card__left"><span className="competition-card__number">{String(i + 1).padStart(2, '0')}</span></div>
                <div className="competition-card__body">
                  <h3 className="competition-card__name">{comp.name}</h3>
                  <div className="competition-card__meta">
                    <span className="competition-card__meta-item">📅 {comp.year}</span>
                    <span className="competition-card__meta-item">👤 {comp.role}</span>
                    <span className="competition-card__meta-item">🏢 {comp.organizer}</span>
                  </div>
                  {comp.description && <p className="competition-card__desc" style={{ marginTop: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{comp.description}</p>}
                  {comp.award && <span className="competition-card__award" style={{ marginTop: '8px', display: 'inline-block' }}>🏆 {comp.award}</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}



function Certificates() {
  const [selected, setSelected] = useState(null);
  return (
    <section id="certificates" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">08. Certificates</span>
          <h2 className="section-title">Certificates & <span>Seminars</span></h2>
          <div className="section-divider" />
        </div>
        {certificates.length === 0 ? (
          <div className="empty-state"><span style={{ fontSize: '2rem' }}>📜</span><p>Add your certificates in the <code style={{ color: 'var(--gold)' }}>certificates</code> array in App.js</p></div>
        ) : (
          <div className="certificates__grid">
            {certificates.map((cert, i) => (
              <div key={i} className="card cert-card" onClick={() => cert.image && setSelected(cert)}>
                <div className="cert-card__img-area">
                  {cert.image ? <img src={cert.image} alt={cert.title} className="cert-card__img" /> : <div className="cert-card__img-placeholder"><span>📜</span></div>}
                </div>
                <div className="cert-card__body">
                  <h3 className="cert-card__title">{cert.title}</h3>
                  <p className="cert-card__organizer">{cert.organizer}</p>
                  <span className="cert-card__date">{cert.date}</span>
                </div>
              </div>
            ))}
          </div>
        )}
        {selected && (
          <div className="cert-modal" onClick={() => setSelected(null)}>
            <div className="cert-modal__inner" onClick={(e) => e.stopPropagation()}>
              <button className="cert-modal__close" onClick={() => setSelected(null)}>✕</button>
              <img src={selected.image} alt={selected.title} className="cert-modal__img" />
              <h3 className="cert-modal__title">{selected.title}</h3>
              <p className="cert-modal__sub">{selected.organizer} — {selected.date}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Resume() {
  const [showResume, setShowResume] = useState(false);
  return (
    <section id="resume" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">09. Resume</span>
          <h2 className="section-title">My <span>Resume</span></h2>
          <div className="section-divider" />
        </div>
        <div className="resume__card card">
          <div className="resume__deco" />
          <div className="resume__content">
            <span className="resume__icon">📄</span>
            <h3 className="resume__name">{personalInfo.name}</h3>
            <p className="resume__title-text">{personalInfo.title}</p>
            <p className="resume__school-text">{personalInfo.course} — {personalInfo.school}</p>
            <p className="resume__note">Download or view the full resume to learn more about my academic background, skills, projects, and achievements.</p>
            <div className="resume__actions">
              <a href="/resume.png" download className="btn btn-primary"><FiDownload /> Download Resume</a>
              <button onClick={() => setShowResume(true)} className="btn btn-outline"><FiEye /> View Resume</button>
            </div>
          </div>
        </div>
        {showResume && (
          <div className="cert-modal" onClick={() => setShowResume(false)}>
            <div className="cert-modal__inner" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '800px', width: '95%' }}>
              <button className="cert-modal__close" onClick={() => setShowResume(false)}>✕</button>
              <img src="/resume.png" alt="Resume" className="cert-modal__img" style={{ marginBottom: 0, maxHeight: '85vh', objectFit: 'contain' }} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Contact() {
  const FORMSPREE_URL = 'https://formspree.io/f/mgorpwrd';
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, subject: form.subject, message: form.message }),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };
  const contactItems = [
    { icon: <FiMail />, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: <FiLinkedin />, label: 'LinkedIn', value: 'linkedin.com/in/darwin-jr-villanueva-8b2858380', href: personalInfo.linkedin },
    { icon: <FiMapPin />, label: 'Location', value: personalInfo.location, href: null },
  ];
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">10. Contact</span>
          <h2 className="section-title">Get In <span>Touch</span></h2>
          <div className="section-divider" />
          <p className="contact__subtitle">Have a project in mind, want to collaborate, or just want to say hi?</p>
        </div>
        <div className="contact__grid">
          <div className="contact__info">
            <h3 className="contact__info-title">Let's Connect</h3>
            <p className="contact__info-text">I'm always open to new opportunities, whether it's an internship, project collaboration, or just a conversation about technology.</p>
            <div className="contact__items">
              {contactItems.map((item) => (
                <div key={item.label} className="contact__item">
                  <div className="contact__item-icon">{item.icon}</div>
                  <div>
                    <p className="contact__item-label">{item.label}</p>
                    {item.href ? <a href={item.href} target="_blank" rel="noreferrer" className="contact__item-value contact__item-value--link">{item.value}</a> : <p className="contact__item-value">{item.value}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card contact__form-card">
            {status === 'success' ? (
              <div className="contact__success"><span>✅</span><p>Message sent! I'll get back to you soon.</p></div>
            ) : status === 'error' ? (
              <div className="contact__success"><span>❌</span><p>Something went wrong. Please try again or email me directly.</p></div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__form-row">
                  <div className="contact__field"><label className="contact__label">Your Name</label><input name="name" value={form.name} onChange={handleChange} placeholder="Juan dela Cruz" className="contact__input" required /></div>
                  <div className="contact__field"><label className="contact__label">Your Email</label><input name="email" type="email" value={form.email} onChange={handleChange} placeholder="juan@email.com" className="contact__input" required /></div>
                </div>
                <div className="contact__field"><label className="contact__label">Subject</label><input name="subject" value={form.subject} onChange={handleChange} placeholder="Project Collaboration" className="contact__input" required /></div>
                <div className="contact__field"><label className="contact__label">Message</label><textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project..." className="contact__input contact__textarea" rows={5} required /></div>
                <button type="submit" className="btn btn-primary contact__submit" disabled={status === 'sending'}>
                  <FiSend /> {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__initials">DJV</span>
          <div><p className="footer__fname">{personalInfo.name}</p><p className="footer__ftitle">{personalInfo.title}</p></div>
        </div>
        <p className="footer__copy">© {new Date().getFullYear()} {personalInfo.name}. Built with ReactJS.</p>
        <div className="footer__socials">
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /></a>
          <a href={`mailto:${personalInfo.email}`}><FiMail /></a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Home />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Competitions />
        <Certificates />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;