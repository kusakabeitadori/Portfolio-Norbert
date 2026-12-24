import Image from "next/image";
import Navbar from "@/src/components/public/Navbar";
import Skills from "@/src/components/public/Skills";
import Contact from "@/src/components/public/Contact";
import { portfolio } from "@/src/data/portfolio";

export default function Home() {
  const { profile } = portfolio;
  return (
    <>
      <Navbar />
      <main>
        <section className="hero section" id="accueil">
          <div className="hero-copy">
            <p className="eyebrow">Profil</p>
            <h1>Bonjour, je suis <span>{profile.name}</span></h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-text">{profile.introduction}</p>
            <div className="hero-actions">
              <a className="primary-button" href="#projets">Voir mes projets</a>
              <a className="secondary-button" href="#contact">Me contacter</a>
            </div>
          </div>
          <div className="hero-photo">
            <Image
              src={profile.photo}
              alt={`Portrait de ${profile.name}`}
              width={768}
              height={768}
              quality={95}
              priority
            />
          </div>
        </section>

        <section className="section" id="competences">
          <p className="section-kicker">Expertise</p>
          <h2>Compétences</h2>
          <Skills skills={portfolio.skills} />
        </section>

        <section className="section" id="experiences">
          <p className="section-kicker">Parcours</p>
          <h2>Expériences</h2>
          <div className="timeline">
            {portfolio.experiences.map((item) => (
              <article className="timeline-item" key={item.title}>
                <span className="timeline-dot" />
                <p className="period">{item.period}</p>
                <h3>{item.title}</h3>
                <p className="muted">{item.organization}</p>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="formation">
          <p className="section-kicker">Etudes</p>
          <h2>Formation & certifications</h2>
          <div className="education-grid">
            {portfolio.education.map((item) => (
              <article className="card" key={`${item.institution}-${item.period}`}>
                <p className="period">{item.period}</p>
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
                {item.status && <span className="status">{item.status}</span>}
              </article>
            ))}
          </div>
          <div className="certifications">
            {portfolio.certifications.map((item) => (
              <span className="certification" key={item.name}>{item.name}</span>
            ))}
          </div>
        </section>

        <section className="section" id="projets">
          <p className="section-kicker">Realisations</p>
          <h2>Projets</h2>
          <div className="projects-grid">
            {portfolio.projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-preview" aria-hidden="true">
                  <span>{project.title.slice(0, 1)}</span>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="tags">
                    {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section cv-section" id="cv">
          <div className="cv-copy">
            <p className="section-kicker">Curriculum vitae</p>
            <h2>Mon CV</h2>
            <p>Consultez mon parcours complet ou téléchargez la version PDF.</p>
            <div className="hero-actions">
              <a className="primary-button" href={profile.cv} target="_blank" rel="noopener noreferrer">
                Ouvrir le CV
              </a>
              <a className="secondary-button" href={profile.cv} download>
                Télécharger le PDF
              </a>
            </div>
          </div>
          <div className="cv-preview">
            <div className="cv-document" aria-label="Aperçu du CV PDF">
              <div className="cv-document-header">
                <div className="cv-avatar">
                  <Image src={profile.photo} alt="" width={72} height={72} />
                </div>
                <div>
                  <strong>{profile.name}</strong>
                  <span>{profile.role}</span>
                </div>
              </div>
              <div className="cv-document-line" />
              <div className="cv-document-columns">
                <div>
                  <span className="cv-document-label">Expériences</span>
                  <i />
                  <i />
                  <i />
                </div>
                <div>
                  <span className="cv-document-label">Formation</span>
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <span className="cv-file-label">PDF · CV_Wadja_Norbert_Stage.pdf</span>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div>
            <p className="section-kicker">Echangeons</p>
            <h2>Contactez-moi</h2>
            <p>Vous avez une opportunite ou un projet ? Envoyez-moi un message.</p>
            <p><strong>E-mail :</strong> <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <p><strong>Téléphone :</strong> <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></p>
            <p><strong>Téléphone Togo :</strong> <a href={`tel:${profile.phoneTogo.replace(/\s/g, "")}`}>{profile.phoneTogo}</a></p>
          </div>
          <Contact />
        </section>
      </main>
      <footer>
        <p>© 2026 {profile.name}</p>
        <a href="#accueil">Retour en haut</a>
      </footer>
    </>
  );
}
