
import Link from "next/link";
import { profile, projects } from "../lib/portfolio-data";

export default function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-content">
          <div className="hero-intro">
            <span className="status-dot" />
            MCA STUDENT · ASPIRING DEVELOPER
          </div>

          <p className="eyebrow">
            HELLO, I'M {profile.name.toUpperCase()}
          </p>

          <h1>
            Building ideas
            <br />
            into <em>digital</em>
            <br />
            solutions<span className="heading-period">.</span>
          </h1>

          <p className="hero-description">
            {profile.summary}
          </p>

          <div className="hero-actions">
            <Link href="/projects" className="primary-button">
              Explore my projects ↗
            </Link>

            <Link href="/contact" className="secondary-button">
              Get in touch
            </Link>
          </div>

          <div className="hero-bottom-note">
            <span>BASED IN BENGALURU</span>
            <span>✦</span>
            <span>OPEN TO OPPORTUNITIES</span>
          </div>
        </div>

        <div className="hero-visual">
          <span className="floating-note note-top">
            Curious mind ✦
          </span>

          <div className="profile-frame">
            <div className="profile-frame-top">
              <span>PORTFOLIO / 2026</span>
              <span>01 — 05</span>
            </div>

            <div className="profile-art">
              <div className="profile-orbit" />
              <div className="profile-orbit orbit-two" />
              <div className="profile-circle">S.</div>
            </div>

            <div className="profile-caption">
              <p>Hello, I'm</p>
              <h2>Sonu Acharya</h2>
            </div>

            <div className="profile-frame-bottom">
              <span>CODE · CREATE · LEARN</span>
              <span>✦</span>
            </div>
          </div>

          <span className="floating-note note-bottom">
            SOFTWARE · AI/ML · WEB
          </span>
        </div>
      </section>

      <div className="intro-strip">
        <span>SOFTWARE DEVELOPMENT</span>
        <span>✦</span>
        <span>ARTIFICIAL INTELLIGENCE</span>
        <span>✦</span>
        <span>CONTINUOUS LEARNING</span>
      </div>

      <section className="home-about">
        <div className="home-about-heading">
          <p className="eyebrow">A LITTLE ABOUT ME</p>

          <h2 className="section-title">
            Learning today.
            <br />
            <span>Building tomorrow.</span>
          </h2>

          <div className="about-decoration">
            <span>✳</span>
            <p>Curiosity drives my journey in technology.</p>
          </div>
        </div>

        <div className="home-about-content">
          <p className="home-about-text">
            I'm {profile.name}, currently pursuing my
            Master of Computer Applications at PES University,
            Bengaluru. My interests include software development,
            web technologies, databases and machine learning.
          </p>

          <div className="education-box">
            <div className="education-icon">✦</div>

            <div>
              <p className="eyebrow">CURRENT EDUCATION</p>
              <h3>Master of Computer Applications</h3>
              <p>PES University · Bengaluru</p>
            </div>
          </div>

          <Link href="/about" className="text-link">
            More about me ↗
          </Link>
        </div>
      </section>

      <section className="home-projects">
        <div className="home-projects-inner">
          <div className="projects-heading-row">
            <div>
              <p className="eyebrow">SELECTED WORK</p>

              <h2 className="section-title">
                Projects with
                <br />
                <span>purpose.</span>
              </h2>
            </div>

            <p className="projects-heading-description">
              Academic projects exploring web development,
              machine learning and cloud security.
            </p>
          </div>

          <div className="project-preview-grid">
            {projects.map((project) => (
              <article
                className="project-preview"
                key={project.number}
              >
                <div className="project-preview-top">
                  <span>
                    {project.number} / {project.category}
                  </span>
                  <span className="project-arrow">↗</span>
                </div>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="projects-button-row">
            <Link href="/projects" className="primary-button">
              View all projects ↗
            </Link>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <p className="eyebrow">LET'S CONNECT</p>

        <h2>
          Have an idea or opportunity?
          <br />
          <span>Let's talk.</span>
        </h2>

        <Link href="/contact" className="primary-button">
          Get in touch ↗
        </Link>
      </section>
    </main>
  );
}
