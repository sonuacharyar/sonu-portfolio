
import { skillGroups } from "../../lib/portfolio-data";

export default function Skills() {
  return (
    <main className="inner-page">
      <section className="page-heading">
        <p className="eyebrow">02 / MY EXPERTISE</p>

        <h1>
          Tools I use.
          <br />
          <span>Things I build.</span>
        </h1>

        <p>
          Technical skills and tools explored through
          my coursework and projects.
        </p>
      </section>

      <section className="page-content skill-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.number}>
            <p className="eyebrow">{group.number}</p>

            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
