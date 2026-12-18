import React, { useState } from "react";
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiBookOpen,
  FiCode,
  FiDatabase,
  FiGrid,
  FiHome,
  FiMapPin,
  FiMonitor,
  FiShoppingCart,
} from "react-icons/fi";
import {
  SiCplusplus,
  SiCss3,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPython,
  SiReact,
  SiSupabase,
} from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";

const projects = [
  {
    title: "BiteKart",
    category: "E-commerce platform",
    description:
      "A full-stack e-commerce web application featuring a responsive React interface and Supabase backend. Includes user authentication, product catalog filtering, cart and checkout workflows, inventory management, and order management.",
    technologies: ["React", "Supabase"],
    Icon: FiShoppingCart,
    tone: "mint",
  },
  {
    title: "University Management Portal",
    category: "Desktop application",
    description:
      "A desktop management application for student registration, course enrollment, timetable scheduling, and cafeteria operations, featuring role-based authentication and automated reporting.",
    technologies: ["C#", "SQL Server", "WinForms"],
    Icon: FiGrid,
    tone: "blue",
  },
  {
    title: "Hybrid Spell Checker",
    category: "Data structures",
    description:
      "A console-based spell checker combining an Unordered Hash Set for fast word lookups with a Trie data structure for predictive word suggestions.",
    technologies: ["C++", "Data Structures"],
    Icon: FiCode,
    tone: "lavender",
  },
  {
    title: "Hotel Management System",
    category: "Software project",
    description: "A Hotel Management System developed using C++.",
    technologies: ["C++"],
    Icon: FiHome,
    tone: "peach",
  },
  {
    title: "Parking Allocation System",
    category: "Software project",
    description: "A Parking Allocation System developed using Python.",
    technologies: ["Python"],
    Icon: FiMapPin,
    tone: "yellow",
  },
];

const skillGroups = [
  {
    title: "Programming languages",
    skills: [
      { name: "C++", Icon: SiCplusplus },
      { name: "Python", Icon: SiPython },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "HTML", Icon: SiHtml5 },
      { name: "CSS", Icon: SiCss3 },
      { name: "SQL", Icon: FiDatabase },
    ],
  },
  {
    title: "Frameworks & tools",
    skills: [
      { name: "React", Icon: SiReact },
      { name: "Supabase", Icon: SiSupabase },
      { name: "MySQL", Icon: SiMysql },
      { name: "SQL Server", Icon: FiDatabase },
      { name: "WinForms", Icon: FiMonitor },
      { name: "Git", Icon: SiGit },
    ],
  },
];

const competencies = [
  "Data Structures & Algorithms",
  "Database Management Systems",
  "Software Engineering",
  "Problem Solving",
  "Critical Thinking",
  "Communication",
  "Adaptability",
];

const education = [
  {
    qualification: "Bachelor of Science in Computer Science",
    abbreviation: "BSCS",
    institution: "Mohammad Ali Jinnah University, Karachi",
    duration: "2024 – Present",
    current: true,
  },
  {
    qualification: "Intermediate",
    abbreviation: "HSSC",
    institution: "Government Degree Science & Commerce College, Karachi",
    duration: "2022 – 2024",
  },
  {
    qualification: "Matriculation",
    abbreviation: "SSC",
    institution: "National Grammar Secondary School, Karachi",
    duration: "Completed 2022",
  },
];

const certifications = [
  {
    name: "CS403: Introduction to Modern Database Systems",
    provider: "Saylor University",
    date: "June 2026",
  },
  {
    name: "Python for Data Science, AI & Development",
    provider: "IBM",
    date: "August 2026",
  },
  {
    name: "Getting Started with Git and GitHub",
    provider: "IBM",
    date: "July 2026",
  },
  {
    name: "Introduction to DevOps",
    provider: "IBM",
    date: "July 2026",
  },
  {
    name: "Competitive Programming",
    provider: "MAJU",
    date: "February 2026",
  },
];

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p className="section-intro">{children}</p>}
    </div>
  );
}

function ProjectCard({ project, index }) {
  const { Icon } = project;

  return (
    <article
      className="project-card"
      style={{ "--card-index": index }}
      aria-labelledby={`project-title-${index}`}
    >
      <div className={`project-art project-art-${project.tone}`} aria-hidden="true">
        <span className="project-art-orbit" />
        <Icon className="project-art-icon" />
        <span className="project-art-label">PROJECT / {String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="project-card-content">
        <p className="project-category">{project.category}</p>
        <h3 id={`project-title-${index}`}>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="tag-list" aria-label="Technologies used">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function ContactForm() {
  const [emailLink, setEmailLink] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);

    setEmailLink(
      `mailto:muhammadahadhere07@gmail.com?subject=${subject}&body=${body}`
    );
  }

  return (
    <form
      aria-label="Contact form"
      className="contact-form"
      onSubmit={handleSubmit}
    >
      <div className="form-row">
        <label>
          Your name
          <input
            autoComplete="name"
            name="name"
            placeholder="Name"
            required
          />
        </label>
        <label>
          Email address
          <input
            autoComplete="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            required
          />
        </label>
      </div>
      <label>
        Message
        <textarea
          name="message"
          rows="5"
          placeholder="What would you like to discuss?"
          required
        />
      </label>
      <div className="form-actions">
        <button className="button button-dark" type="submit">
          Prepare email <FiArrowUpRight aria-hidden="true" />
        </button>
        {emailLink && (
          <a className="prepared-email" href={emailLink}>
            Open in your email app <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
      <p className="form-note">
        Your message stays in your browser; this form opens a prefilled email
        and does not send or store information.
      </p>
    </form>
  );
}

function Portfolio() {
  return (
    <>
      <section className="hero-section section-wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            Computer Science undergraduate <span /> Karachi, Pakistan
          </p>
          <h1>
            Muhammad
            <br />
            <span>Ahad</span>
          </h1>
          <p className="hero-role">Software Developer</p>
          <p className="hero-description">
            I’m a Computer Science undergraduate building a strong foundation
            in software development and full-stack web technologies. I enjoy
            turning ideas into practical projects and learning through
            thoughtful problem solving.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#projects">
              Explore my work <FiArrowDownRight aria-hidden="true" />
            </a>
            <a className="text-link" href="#contact">
              Get in touch <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="hero-location">
            <FiMapPin aria-hidden="true" />
            Karachi, Pakistan
          </div>
        </div>

        <div className="hero-visual" aria-label="Illustration of a code editor">
          <div className="editor-window">
            <div className="editor-topbar">
              <span className="window-dot dot-coral" />
              <span className="window-dot dot-amber" />
              <span className="window-dot dot-green" />
              <span className="editor-filename">profile.js</span>
            </div>
            <div className="editor-content">
              <span className="line-number">01</span>
              <code><span className="code-muted">const</span> developer = {"{"}</code>
              <span className="line-number">02</span>
              <code>&nbsp;&nbsp;name: <span className="code-green">"Muhammad Ahad"</span>,</code>
              <span className="line-number">03</span>
              <code>&nbsp;&nbsp;focus: <span className="code-green">"building & learning"</span>,</code>
              <span className="line-number">04</span>
              <code>&nbsp;&nbsp;location: <span className="code-green">"Karachi"</span></code>
              <span className="line-number">05</span>
              <code>{"}"};</code>
              <span className="line-number">06</span>
              <code><span className="code-muted">const</span> nextStep = <span className="code-blue">"create"</span>;</code>
            </div>
            <div className="editor-status">
              <span><span className="status-indicator" /> Learn · Build · Improve</span>
              <span>UTF-8</span>
            </div>
          </div>
          <div className="visual-caption">
            <span className="caption-mark">AH</span>
            <span>Curious by nature.<br />Building with purpose.</span>
          </div>
        </div>
      </section>

      <section className="about-section section-wrap section-block" id="about">
        <div className="about-label">
          <p className="eyebrow">01 / About</p>
          <span className="about-line" />
        </div>
        <div className="about-copy">
          <SectionHeading eyebrow="A little about me" title="Learning by building.">
            I’m pursuing a BS in Computer Science at Mohammad Ali Jinnah
            University in Karachi. My interests span full-stack web development,
            software development, and the fundamentals that make software
            reliable.
          </SectionHeading>
          <p className="about-detail">
            I’m strengthening my knowledge of Data Structures and Algorithms,
            Database Management Systems, and software engineering through
            coursework and hands-on projects. I value clear communication,
            critical thinking, adaptability, and steady progress.
          </p>
          <a className="inline-link" href="#education">
            More about my studies <FiArrowDownRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="skills-section section-wrap section-block" id="skills">
        <SectionHeading
          eyebrow="02 / Technical skills"
          title="Tools I’m learning and using."
          children="A practical toolkit built through coursework and personal projects."
        />
        <div className="skills-layout">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="skill-list">
                {group.skills.map(({ name, Icon }) => (
                  <li className="skill-item" key={name}>
                    <Icon aria-hidden="true" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="skill-group competencies-group">
            <h3>Core competencies</h3>
            <ul className="competency-list">
              {competencies.map((competency) => (
                <li key={competency}>{competency}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="projects-section section-wrap section-block" id="projects">
        <SectionHeading
          eyebrow="03 / Selected projects"
          title="Things I’ve worked on."
          children="A selection of academic and personal projects."
        />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="education-section section-wrap section-block" id="education">
        <SectionHeading
          eyebrow="04 / Education"
          title="The foundations."
          children="My academic journey in Karachi, Pakistan."
        />
        <div className="education-list">
          {education.map((item, index) => (
            <article
              className={`education-item${item.current ? " education-current" : ""}`}
              key={item.abbreviation}
            >
              <div className="education-index">0{index + 1}</div>
              <div className="education-main">
                <p className="education-type">{item.abbreviation}</p>
                <h3>{item.qualification}</h3>
                <p>{item.institution}</p>
              </div>
              <p className="education-date">{item.duration}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="certifications-section section-wrap section-block" id="certifications">
        <SectionHeading
          eyebrow="05 / Certifications"
          title="Continuing to learn."
          children="Courses and certifications shared in my professional profile."
        />
        <div className="certifications-list">
          {certifications.map((certification, index) => (
            <article className="certification-item" key={certification.name}>
              <div className="certification-icon" aria-hidden="true">
                {index === 0 ? <FiDatabase /> : <FiBookOpen />}
              </div>
              <div className="certification-main">
                <h3>{certification.name}</h3>
                <p>{certification.provider}</p>
              </div>
              <time className="certification-date">{certification.date}</time>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section section-wrap section-block" id="contact">
        <div className="contact-intro">
          <p className="eyebrow">06 / Contact</p>
          <h2>Let’s start a conversation.</h2>
          <p>
            Interested in a project, internship, or connecting about software
            development? I’d be glad to hear from you.
          </p>
          <div className="contact-details">
            <a href="mailto:muhammadahadhere07@gmail.com">
              muhammadahadhere07@gmail.com
              <FiArrowUpRight aria-hidden="true" />
            </a>
            <a href="tel:03221314032">03221314032</a>
            <span>Karachi, Pakistan</span>
          </div>
          <a
            className="social-link"
            href="https://www.linkedin.com/in/abdul-ahad-b8003242b/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedinIn aria-hidden="true" />
            Connect on LinkedIn
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <ContactForm />
      </section>
    </>
  );
}

export default Portfolio;
