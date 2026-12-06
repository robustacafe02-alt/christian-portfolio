import React, { useState, useEffect } from "react";

import {
  UserRound,
  Code2,
  FolderKanban,
  BriefcaseBusiness,
  Mail,
  ArrowUpRight,
  Sparkles,
  Command,
  ArrowUp,
} from "lucide-react";

// ========================================
// SCROLL REVEAL ANIMATION
// ========================================

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);
}

// ========================================
// DATA
// ========================================

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "Python",
  "REST API",
  "SQLite",
];

const projects = [
  {
    number: "01",
    name: "Sania Collection",
    type: "Full-Stack E-commerce & Delivery Platform",
    description:
      "A full-stack e-commerce platform featuring product catalog, shopping cart, checkout, QRIS payment integration through GoPay Merchant, and a custom payment management system. Includes an admin dashboard for product, inventory, order, payment, and flash sale management, plus SasaMove courier management with real-time location sharing, delivery tracking, courier balance, and withdrawal features.",
    tags: [
      "React",
      "Vite",
      "Node.js",
      "SQLite",
      "QRIS",
      "Real-time Tracking",
    ],
    status: "Featured project",
  },
  {
    number: "02",
    name: "Business Dashboard",
    type: "Demo project · planned",
    description:
      "Konsep dashboard untuk membantu pemilik usaha melihat ringkasan data, mengelola daftar produk, dan memantau aktivitas operasional.",
    tags: ["React", "CSS", "REST API"],
    status: "Coming next",
  },
  {
    number: "03",
    name: "REST API Starter",
    type: "Demo project · planned",
    description:
      "Contoh layanan backend dengan endpoint terstruktur, validasi input, dan dokumentasi penggunaan API.",
    tags: ["Node.js", "Python", "API"],
    status: "Coming next",
  },
];

const services = [
  {
    title: "Website Development",
    description:
      "Landing page, website profil bisnis, dan website katalog yang responsif.",
    index: "01",
  },
  {
    title: "Full-Stack Applications",
    description:
      "Aplikasi web dengan frontend, backend, database, dan alur data yang terhubung.",
    index: "02",
  },
  {
    title: "Backend & API",
    description:
      "Pembuatan endpoint, integrasi API, dan automasi sederhana sesuai kebutuhan.",
    index: "03",
  },
];

const navigation = [
  { name: "About", icon: UserRound },
  { name: "Skills", icon: Code2 },
  { name: "Projects", icon: FolderKanban },
  { name: "Services", icon: BriefcaseBusiness },
  { name: "Contact", icon: Mail },
];

// ========================================
// REUSABLE COMPONENT
// ========================================

function Arrow() {
  return (
    <ArrowUpRight
      size={16}
      strokeWidth={1.8}
      aria-hidden="true"
    />
  );
}

// ========================================
// PROJECT ARCHITECTURE
// ========================================

function ProjectArchitecture() {
  return (
    <div className="project-architecture">
      <div className="architecture-heading">
        <span>01 / SYSTEM OVERVIEW</span>

        <h4>Project Architecture</h4>

        <p>
          A connected e-commerce ecosystem powered by
          a shared backend and database.
        </p>
      </div>

      <div className="architecture-clients">
        <div className="architecture-card">
          <span>01</span>
          <h5>Storefront</h5>
          <p>React + Vite</p>
        </div>

        <div className="architecture-card">
          <span>02</span>
          <h5>Admin Dashboard</h5>
          <p>Management System</p>
        </div>

        <div className="architecture-card">
          <span>03</span>
          <h5>SasaMove</h5>
          <p>Courier System</p>
        </div>
      </div>

      <div className="architecture-connector">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="architecture-backend">
        <span>BACKEND LAYER</span>
        <h5>Node.js</h5>
        <p>Shared Backend</p>
      </div>

      <div className="architecture-connector single">
        <span></span>
      </div>

      <div className="architecture-database">
        <span>DATABASE</span>
        <h5>SQLite</h5>
      </div>

      <div className="architecture-payment">
        <span>PAYMENT INTEGRATION</span>
        <h5>QRIS · GoPay Merchant</h5>
      </div>
    </div>
  );
}

// ========================================
// PROJECT HIGHLIGHTS
// ========================================

function ProjectHighlights() {
  return (
    <div className="project-highlights">
      <div className="highlight-item">
        <span>01 / STOREFRONT</span>
        <h4>E-commerce Experience</h4>
        <p>
          Product catalog, shopping cart, checkout,
          and QRIS payment integration.
        </p>
      </div>

      <div className="highlight-item">
        <span>02 / ADMIN</span>
        <h4>Business Management</h4>
        <p>
          Product, inventory, order, payment,
          and flash sale management.
        </p>
      </div>

      <div className="highlight-item">
        <span>03 / COURIER</span>
        <h4>SasaMove Operations</h4>
        <p>
          Courier accounts, order handling,
          balance management, and withdrawals.
        </p>
      </div>

      <div className="highlight-item">
        <span>04 / TRACKING</span>
        <h4>Delivery Tracking</h4>
        <p>
          Customers can track delivery progress
          and courier location.
        </p>
      </div>
    </div>
  );
}


function TechnicalChallenges() {
  const challenges = [
    {
      number: "01",
      title: "Shared Backend Architecture",
      challenge:
        "Connecting the customer storefront, admin dashboard, and courier system into one integrated application.",
      solution:
        "Built a centralized Node.js backend with a shared SQLite database to support all three applications.",
      label: "BACKEND ARCHITECTURE",
    },
    {
      number: "02",
      title: "Real-Time Delivery Tracking",
      challenge:
        "Allowing customers to monitor delivery progress and courier location.",
      solution:
        "Developed a delivery tracking system that shares courier location with customers.",
      label: "REAL-TIME TRACKING",
    },
    {
      number: "03",
      title: "QRIS Payment Integration",
      challenge:
        "Integrating QRIS payments with a custom payment management system.",
      solution:
        "Connected the payment system to GoPay Merchant to support QRIS transactions.",
      label: "PAYMENT INTEGRATION",
    },
  ];

  return (
    <div className="technical-challenges">
      <div className="challenges-heading">
        <span>PROBLEM SOLVING</span>
        <h4>Technical Challenges & Solutions</h4>
        <p>
          Key engineering challenges and the solutions implemented
          while building Sania Collection.
        </p>
      </div>

      <div className="challenges-list">
        {challenges.map((item) => (
          <article className="challenge-card" key={item.number}>
            <div className="challenge-top">
              <span>{item.number}</span>
              <span>{item.label}</span>
            </div>

            <h5>{item.title}</h5>

            <div className="challenge-section">
              <span>THE CHALLENGE</span>
              <p>{item.challenge}</p>
            </div>

            <div className="challenge-section solution">
              <span>THE SOLUTION</span>
              <p>{item.solution}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}


function ProjectDevelopmentStatus() {
  const developmentAreas = [
    {
      number: "01",
      title: "Customer Storefront",
      description:
        "E-commerce interface, product catalog, shopping cart, and checkout experience.",
      status: "In Development",
    },
    {
      number: "02",
      title: "Backend & Database",
      description:
        "Node.js backend and SQLite database supporting the connected applications.",
      status: "In Development",
    },
    {
      number: "03",
      title: "Admin Dashboard",
      description:
        "Product, inventory, order, payment, and flash sale management.",
      status: "In Development",
    },
    {
      number: "04",
      title: "Courier System",
      description:
        "SasaMove courier operations, delivery tracking, and balance management.",
      status: "In Development",
    },
    {
      number: "05",
      title: "Payment Integration",
      description:
        "QRIS payment integration through GoPay Merchant and custom payment management.",
      status: "In Development",
    },
  ];

  return (
    <div className="development-status">
      <div className="development-heading">
        <span>PROJECT PROGRESS</span>
        <h4>Development Status</h4>
        <p>
          An overview of the main components currently
          being developed for Sania Collection.
        </p>
      </div>

      <div className="development-list">
        {developmentAreas.map((area) => (
          <div className="development-item" key={area.number}>
            <span className="development-number">
              {area.number}
            </span>

            <div className="development-info">
              <h5>{area.title}</h5>
              <p>{area.description}</p>
            </div>

            <span className="development-badge">
              {area.status}
            </span>
          </div>
        ))}
      </div>

      <div className="development-footer">
        <span className="development-indicator"></span>
        PROJECT CURRENTLY IN DEVELOPMENT
      </div>
    </div>
  );
}

// ========================================
// MAIN APP
// ========================================

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useScrollReveal();

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* HEADER */}

      <header className="site-header">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="Christian, ke beranda"
        >
          <span className="brand-mark">C.</span>

          <span>
            CHRISTIAN<span className="brand-dot">/DEV</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Buka navigasi"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
        </button>

        <nav
          className={menuOpen ? "nav nav-open" : "nav"}
          aria-label="Navigasi utama"
        >
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.name}
                href={`#${item.name.toLowerCase()}`}
                onClick={closeMenu}
              >
                <Icon size={16} strokeWidth={1.8} />
                {item.name}
              </a>
            );
          })}

          <a
            className="nav-cta"
            href="#contact"
            onClick={closeMenu}
          >
            Let's talk <Arrow />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}

        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot"></span>
              OPEN TO DISCUSS PROJECTS
            </div>

            <p className="hero-kicker">
              HELLO, I'M CHRISTIAN
            </p>

            <h1>
              Building digital
              <br />
              <span>experiences</span> that work.
            </h1>

            <p className="hero-description">
              Full-Stack Developer yang berfokus pada website modern,
              aplikasi web, e-commerce, dan solusi backend untuk kebutuhan bisnis.
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary"
                href="#projects"
              >
                Explore my work <Arrow />
              </a>

              <a className="text-link" href="#contact">
                Get in touch <Arrow />
              </a>
            </div>

            <div className="hero-meta">
              <span>BASED IN INDONESIA</span>
              <span className="meta-line"></span>
              <span>WEB DEVELOPMENT</span>
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Ilustrasi kode dan teknologi"
          >
            <div className="visual-glow"></div>

            <div className="code-card">
              <div className="code-top">
                <div className="window-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>

                <span>developer.js</span>

                <span className="code-top-right">
                  •••
                </span>
              </div>

              <div className="code-content">
                <div>
                  <span className="line-no">01</span>
                  <span className="syntax-purple">const</span>{" "}
                  developer = {"{"}
                </div>

                <div>
                  <span className="line-no">02</span>
                  &nbsp; name:{" "}
                  <span className="syntax-green">
                    "Christian"
                  </span>
                  ,
                </div>

                <div>
                  <span className="line-no">03</span>
                  &nbsp; role:{" "}
                  <span className="syntax-green">
                    "Full-Stack Developer"
                  </span>
                  ,
                </div>

                <div>
                  <span className="line-no">04</span>
                  &nbsp; focus: [
                </div>

                <div>
                  <span className="line-no">05</span>
                  &nbsp;&nbsp;{" "}
                  <span className="syntax-orange">
                    "Web Apps"
                  </span>
                  ,
                </div>

                <div>
                  <span className="line-no">06</span>
                  &nbsp;&nbsp;{" "}
                  <span className="syntax-orange">
                    "E-commerce"
                  </span>
                  ,
                </div>

                <div>
                  <span className="line-no">07</span>
                  &nbsp;&nbsp;{" "}
                  <span className="syntax-orange">
                    "APIs"
                  </span>
                </div>

                <div>
                  <span className="line-no">08</span>
                  &nbsp; ]
                </div>

                <div>
                  <span className="line-no">09</span>
                  {"}"};
                </div>

                <div className="code-cursor">
                  <span className="line-no">10</span>
                  <span className="syntax-purple">
                    console
                  </span>
                  .log(developer);
                  <b></b>
                </div>
              </div>

              <div className="code-footer">
                <span>●</span> READY TO BUILD
                <span className="code-footer-right">
                  UTF-8
                </span>
              </div>
            </div>

            <div className="floating-chip chip-one">
              <Sparkles size={16} />
              Clean code
            </div>

            <div className="floating-chip chip-two">
              <Command size={16} />
              Full-stack mindset
            </div>

            <div className="visual-index">
              01 / 05
            </div>
          </div>
        </section>

        {/* INTRO STRIP */}

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>FROM IDEA</span>
            <Sparkles size={14} />
            <span>TO INTERFACE</span>
            <Sparkles size={14} />
            <span>TO FUNCTIONAL PRODUCT</span>
          </div>
        </section>

        {/* ABOUT */}

        <section
          className="content-section section-wrap reveal"
          id="about"
        >
          <div className="section-heading">
            <p className="eyebrow">01 — ABOUT</p>

            <h2>
              Developer with a
              <br />
              <span>builder's mindset.</span>
            </h2>
          </div>

          <div className="about-content">
            <p className="about-lead">
              Saya Christian, developer yang senang mengubah ide menjadi
              produk digital yang berguna dan mudah digunakan.
            </p>

            <p className="muted">
              Saya memiliki pengalaman praktik membangun Sania Collection,
              sebuah proyek e-commerce dengan frontend dan backend.
              Saya terus mengembangkan kemampuan dalam membangun antarmuka,
              menghubungkan layanan, dan menyusun solusi web sesuai kebutuhan pengguna.
            </p>

            <div className="about-facts">
              <div>
                <strong>01</strong>
                <span>
                  Product-minded
                  <br />
                  development
                </span>
              </div>

              <div>
                <strong>02</strong>
                <span>
                  Frontend to
                  <br />
                  backend
                </span>
              </div>

              <div>
                <strong>03</strong>
                <span>
                  Continuous
                  <br />
                  learning
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}

        <section
          className="skills-section reveal"
          id="skills"
        >
          <div className="section-wrap">
            <div className="section-heading heading-row">
              <div>
                <p className="eyebrow">02 — TOOLKIT</p>

                <h2>
                  Technologies I
                  <br />
                  <span>work with.</span>
                </h2>
              </div>

              <p className="muted heading-note">
                Tools yang pernah saya gunakan dalam proses belajar
                dan pengembangan proyek.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-card" key={skill}>
                  <span className="skill-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <strong>{skill}</strong>

                  <span className="skill-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}

        <section
  className="content-section section-wrap"
  id="projects"
>
          <div className="section-heading heading-row">
            <div>
              <p className="eyebrow">03 — SELECTED WORK</p>

              <h2>
                Projects &
                <br />
                <span>experiments.</span>
              </h2>
            </div>

            <p className="muted heading-note">
              Beberapa karya yang menunjukkan proses dan pendekatan
              saya dalam membangun produk digital.
            </p>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <article
                className={`project-row ${
                  project.number === "01"
                    ? "project-featured"
                    : "project-upcoming"
                }`}
                key={project.number}
              >
                <span className="project-number">
                  {project.number}
                </span>

                <div className="project-main">
                  {project.number === "01" && (
                    <span className="project-featured-label">
                      <Sparkles size={12} />
                      FEATURED PROJECT
                    </span>
                  )}

                  <div className="project-type">
                    {project.type}
                  </div>

                  <h3>{project.name}</h3>

                  <p className="muted">
                    {project.description}
                  </p>

                  {project.number === "01" && (
                    <ProjectHighlights />
                  )}

                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  {project.number === "01" && (
                    <>
                      <a
                        className="project-demo-link"
                        href="https://saniacollection.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit Live Website
                        <ArrowUpRight size={16} />
                      </a>

                      <div className="project-preview">
                        <div className="project-preview-header">
                          <span className="preview-dot"></span>
                          <span className="preview-dot"></span>
                          <span className="preview-dot"></span>

                          <span className="preview-url">
                            saniacollection.com
                          </span>
                        </div>

                        <iframe
                          src="https://saniacollection.com/"
                          title="Sania Collection Website Preview"
                          loading="lazy"
                          className="project-preview-frame"
                        />
                      </div>

                      <ProjectArchitecture />
                      <TechnicalChallenges />
                      <ProjectDevelopmentStatus />
                    </>
                  )}
                </div>

                <span className="project-status">
                  {project.status}
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* SERVICES */}

        <section
          className="services-section reveal"
          id="services"
        >
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">04 — SERVICES</p>

              <h2>
                How I can
                <br />
                <span>help your business.</span>
              </h2>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article
                  className="service-card"
                  key={service.index}
                >
                  <span className="service-index">
                    {service.index} / SERVICE
                  </span>

                  <h3>{service.title}</h3>

                  <p className="muted">
                    {service.description}
                  </p>

                  <a
                    href="#contact"
                    className="service-link"
                  >
                    Discuss a project <Arrow />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section
          className="contact-section section-wrap reveal"
          id="contact"
        >
          <p className="eyebrow">05 — CONTACT</p>

          <div className="contact-status">
            <span className="status-dot"></span>
            OPEN TO DISCUSS PROJECTS
          </div>

          <h2>
            Have a project
            <br />
            in <span>mind?</span>
          </h2>

          <p className="muted contact-copy">
            Punya ide website atau aplikasi?
            Mari diskusikan dan bangun sesuatu yang bermanfaat bersama.
          </p>

          <div className="contact-email-card">
            <div className="contact-email-info">
              <span className="contact-email-label">
                EMAIL ADDRESS
              </span>

              <span className="contact-email">
                christianwijaya211107@gmail.com
              </span>
            </div>

            <Mail size={22} />
          </div>

          <a
            className="button button-primary"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=christianwijaya211107@gmail.com&su=Project%20Inquiry"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Mail size={17} />
            Let's talk
            <Arrow />
          </a>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">C.</span>

          <span>
            CHRISTIAN<span className="brand-dot">/DEV</span>
          </span>
        </a>

        <span>
          Designed & built by Christian · {new Date().getFullYear()}
        </span>

        <a href="#home" className="back-top">
          BACK TO TOP <ArrowUp size={14} />
        </a>
      </footer>
    </>
  );
}