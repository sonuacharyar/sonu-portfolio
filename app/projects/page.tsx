
import { projects } from "../../lib/portfolio-data";

export default function Projects() {
  return (
    <main className="inner-page">
      <section className="page-heading">
        <p className="eyebrow">03 / SELECTED WORK</p>

        <h1>
          Ideas turned
          <br />
          <span>into reality.</span>
        </h1>

        <p>
          Academic projects reflecting my learning
          across web development, machine learning
          and cloud security.
        </p>
      </section>

      <section className="page-content project-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div>
              <p className="project-number">
                {project.number} / {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>
            </div>

            <div className="tech-stack">
              {project.technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
