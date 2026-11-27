
import Link from "next/link";
import {
  profile,
  education,
  languages,
  relevantCoursework,
} from "../../lib/portfolio-data";

export default function About() {
  return (
    <main className="inner-page">
      <section className="page-heading">
        <p className="eyebrow">01 / ABOUT ME</p>

        <h1>
          A little more
          <br />
          <span>about myself.</span>
        </h1>

        <p>
          Getting to know the person behind the code,
          ideas and projects.
        </p>
      </section>

      <section className="page-content">
        <h2 className="section-title">
          Hello, I'm {profile.name}.
        </h2>

        <p className="page-lead">
          {profile.summary}
        </p>

        <p className="page-lead" style={{ marginTop: 18 }}>
          I enjoy turning concepts into practical applications,
          experimenting with technologies and continuously
          improving my technical knowledge.
        </p>
      </section>

      <section className="page-content section-spacing">
        <p className="eyebrow">MY EDUCATION</p>

        <div className="timeline">
          {education.map((item) => (
            <article className="timeline-item" key={item.course}>
              <p className="timeline-date">
                {item.period}
                {item.result && `. ${item.result}`}
              </p>

              <h3>{item.course}</h3>

              {item.institution && (
                <p>{item.institution}</p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="page-content section-spacing">
        <div className="skill-grid">
          <article className="info-card">
            <p className="eyebrow">LANGUAGES</p>
            <h3>Communication</h3>

            <div className="skill-tags">
              {languages.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>

          <article className="info-card">
            <p className="eyebrow">RELEVANT COURSEWORK</p>
            <h3>Areas of study</h3>

            <div className="skill-tags">
              {relevantCoursework.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        </div>
      </section>

      <div className="page-content">
        <Link href="/projects" className="primary-button">
          Explore my projects ↗
        </Link>
      </div>
    </main>
  );
}
