
import { profile } from "../../lib/portfolio-data";

export default function Contact() {
  return (
    <main className="inner-page">
      <section className="page-heading">
        <p className="eyebrow">05 / GET IN TOUCH</p>

        <h1>
          Let's start a
          <br />
          <span>conversation.</span>
        </h1>

        <p>
          Interested in an opportunity, collaboration
          or technology discussion? Feel free to reach out.
        </p>
      </section>

      <section className="page-content contact-layout">
        <div>
          <p className="eyebrow">CONTACT INFORMATION</p>

          <h2>Let's connect.</h2>

          <p style={{ marginTop: 12 }}>
            I'm interested in software development
            opportunities and connecting with people
            who enjoy building useful technology.
          </p>

          <div className="contact-details">
            <article className="contact-item">
              <h3>Email</h3>
              <a href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </article>

            <article className="contact-item">
              <h3>Phone</h3>
              <a href={`tel:${profile.phone}`}>
                {profile.phone}
              </a>
            </article>

            <article className="contact-item">
              <h3>LinkedIn</h3>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                View my LinkedIn profile ↗
              </a>
            </article>

            <article className="contact-item">
              <h3>Location</h3>
              <p>{profile.location}</p>
            </article>
          </div>
        </div>

        <div className="info-card">
          <p className="eyebrow">OPEN TO OPPORTUNITIES</p>

          <h2>Let's build something meaningful.</h2>

          <p style={{ marginTop: 16 }}>
            I'm exploring opportunities as a Software
            Developer Intern, Java Developer, Full-Stack
            Developer, Backend Developer and Python Developer.
          </p>

          <a
            className="primary-button"
            style={{ marginTop: 28 }}
            href={`mailto:${profile.email}`}
          >
            Send me an email ↗
          </a>
        </div>
      </section>
    </main>
  );
}
