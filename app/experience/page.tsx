
import {
  education,
  careerInterests,
  relevantCoursework,
} from "../../lib/portfolio-data";

export default function Experience() {
  return (
    <main className="inner-page">
      <section className="page-heading">
        <p className="eyebrow">04 / MY JOURNEY</p>

        <h1>
          Growing through
          <br />
          <span>learning.</span>
        </h1>

        <p>
          My academic journey, technical development
          and the career paths I am working towards.
        </p>
      </section>

      <section className="page-content">
        <p className="eyebrow">EDUCATION</p>

        <div className="timeline">
          {education.map((item) => (
            <article className="timeline-item" key={item.course}>
              <p className="timeline-date">
                {item.period} 
                {item.result && ` · ${item.result}`}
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
        <p className="eyebrow">RELEVANT COURSEWORK</p>

        <div className="skill-tags">
          {relevantCoursework.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <section className="page-content section-spacing">
        <p className="eyebrow">CAREER INTERESTS</p>

        <h2 className="section-title">
          Areas I'm excited
          <br />
          <span>to grow in.</span>
        </h2>

        <div className="skill-tags">
          {careerInterests.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>
    </main>
  );
}
