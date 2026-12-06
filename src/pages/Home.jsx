import { Link } from "react-router-dom"
import CodeEditor from "../components/CodeEditor"
import ProjectCard from "../components/ProjectCard"
import { projects } from "../data/projects"

export default function Home({ lang }) {
  const fr = lang === "fr"
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <p className="eyebrow">
            {fr ? "DÉVELOPPEUSE FRONT-END JUNIOR" : "JUNIOR FRONT-END DEVELOPER"}
          </p>
          <h1 className="text-reveal">
            {fr ? "Bonjour, je suis" : "Hello, I’m"}{" "}
            <span>Marriet Benoit.</span>
          </h1>
          <p className="intro">
            {fr
              ? "Actuellement en formation d’intégratrice web chez OpenClassrooms, je recherche un poste de développeuse front-end junior, d’intégratrice web ou une alternance Bac+4 à partir de mars 2027."
              : "Currently completing my web integration training at OpenClassrooms, I am seeking a junior front-end developer position, a web integration role or an apprenticeship from March 2027."}
          </p>
          <p className="availability">
            {fr
              ? "Disponible dès mars 2027 · CDI, CDD ou alternance Bac+4"
              : "Available from March 2027 · Permanent, fixed-term or Bac+4 apprenticeship"}
          </p>
          <div className="actions">
            <Link className="button primary" to="/projets">
              {fr ? "Découvrir mes projets" : "Explore my projects"} ↗
            </Link>
            <Link className="button secondary" to="/contact">
              {fr ? "Me contacter" : "Contact me"}
            </Link>
          </div>
        </div>
        <CodeEditor />
      </section>
      <section className="container section">
        <p className="eyebrow">01 — {fr ? "RÉALISATIONS" : "WORK"}</p>
        <h2>{fr ? "Mes projets" : "My projects"}</h2>
        <div className="project-grid">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} lang={lang} />
          ))}
        </div>
        <Link className="text-link" to="/projets">
          {fr ? "Voir tous les projets" : "View all projects"} ↗
        </Link>
      </section>
      <section className="container section">
        <div className="home-about">
          <div>
            <p className="eyebrow">02 — {fr ? "PARCOURS" : "BACKGROUND"}</p>
            <h2>{fr ? "À propos" : "About me"}</h2>
          </div>
          <div>
            <p className="intro">
              {fr
                ? "Après sept années dans le yachting, je me reconvertis dans le développement web. Curieuse et organisée, j’aime apprendre et résoudre des problèmes."
                : "After seven years in yachting, I am transitioning into web development. Curious and organised, I enjoy learning and solving problems."}
            </p>
            <Link className="button secondary" to="/a-propos">
              {fr ? "Découvrir mon parcours" : "Discover my background"} ↗
            </Link>
          </div>
        </div>
      </section>
      <section className="container section home-contact">
        <h2>{fr ? "Construisons ensemble." : "Let’s build together."}</h2>
        <Link className="button primary" to="/contact">
          {fr ? "Me contacter" : "Contact me"} ↗
        </Link>
      </section>
    </>
  )
}
