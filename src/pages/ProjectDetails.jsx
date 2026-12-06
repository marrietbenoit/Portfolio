import { useParams, Link } from "react-router-dom"
import { projects } from "../data/projects"
import { details } from "../data/details"
import Icon from "../components/Icon"
import Gallery from "../components/Gallery"
import { galleryDescriptions } from "../data/galleryDescriptions"
import { galleries } from "../data/galleries"

export default function ProjectDetails({ lang }) {
  const { id } = useParams()
  const project = projects.find((item) => item.id === id)
  const fr = lang === "fr"
  if (!project)
    return (
      <section className="container section">
        <h1>404</h1>
        <Link to="/projets">
          {fr ? "Retour aux projets" : "Back to projects"}
        </Link>
      </section>
    )
  const headings = fr
    ? [
        "Contexte",
        "Objectifs",
        "Stack technique",
        "Compétences développées",
        "Résultats et impact",
        "Perspectives d’amélioration",
      ]
    : [
        "Context",
        "Objectives",
        "Technical stack",
        "Skills developed",
        "Results and impact",
        "Future improvements",
      ]
  const copy = details[id]
  const sections = [...copy.slice(0, 2), null, ...copy.slice(2)]
  const stack = ["unique", "kasa"].includes(id)
    ? [...project.skills, "Vite", "React Router"]
    : project.skills
  const imagePath = `${import.meta.env.BASE_URL}images/`
  return (
    <section className="container section">
      <Link to="/projets">← {fr ? "Tous les projets" : "All projects"}</Link>
      <p className="eyebrow">
        {id === "unique"
          ? fr
            ? "PROJET PERSONNEL"
            : "PERSONAL PROJECT"
          : "OPENCLASSROOMS"}
      </p>
      <h1>{project.title}</h1>
      <p className="intro">{fr ? project.description : project.en}</p>
      <div className="split-layout project-overview">
        <img
          className="detail-image"
          src={imagePath + project.image}
          alt={galleryDescriptions[project.image][fr ? 0 : 1]}
        />
        <div className="case-section">
          <h2>{fr ? "Présentation du projet" : "Project overview"}</h2>
          <p>{fr ? project.description : project.en}</p>
          <ul className="tags">
            {project.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <div className="actions">
            {project.github && (
              <a
                className="button secondary"
                href={`https://github.com/marrietbenoit/${project.github}`}
              >
                GitHub ↗
              </a>
            )}
            {project.live && (
              <a
                className="button primary"
                href={`https://marrietbenoit.github.io/${project.live}`}
              >
                {fr ? "Voir le site" : "Live website"} ↗
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="case-grid">
        {sections.map((section, index) => (
          <div key={headings[index]} className="case-section">
            <p className="eyebrow">0{index + 1}</p>
            <h2>{headings[index]}</h2>
            {section ? (
              <p>{section[fr ? 0 : 1]}</p>
            ) : (
              <ul className="tags">
                {stack.map((skill) => (
                  <li className="tag-with-icon" key={skill}>
                    <Icon name={skill} />
                    {skill}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <h2>{fr ? "Captures d’écran" : "Screenshots"}</h2>
      {id === "unique" && (
        <div className="case-section">
          <h2>Lighthouse</h2>
          <div className="stats-grid audit-grid">
            {[97, 100, 100, 100].map((score, i) => (
              <div className="stat" key={i}>
                <strong>{score}</strong>
                <p>
                  {
                    (fr
                      ? [
                          "Performance",
                          "Accessibilité",
                          "Bonnes pratiques",
                          "SEO",
                        ]
                      : [
                          "Performance",
                          "Accessibility",
                          "Best practices",
                          "SEO",
                        ])[i]
                  }
                </p>
              </div>
            ))}
          </div>
          <p>
            {fr
              ? "Audit du 29 novembre 2026, appareil non précisé."
              : "Audit on 29 November 2026, device unspecified."}
          </p>
        </div>
      )}
      <Gallery images={galleries[id]} title={project.title} lang={lang} />
      <nav
        className="project-navigation"
        aria-label={fr ? "Navigation entre projets" : "Project navigation"}
      >
        <Link
          to={`/projets/${projects[(projects.indexOf(project) + projects.length - 1) % projects.length].id}`}
        >
          ← {fr ? "Projet précédent" : "Previous project"}
        </Link>
        <Link
          to={`/projets/${projects[(projects.indexOf(project) + 1) % projects.length].id}`}
        >
          {fr ? "Projet suivant" : "Next project"} →
        </Link>
      </nav>
    </section>
  )
}
