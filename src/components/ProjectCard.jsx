import { Link } from "react-router-dom"
import Icon from "./Icon"

export default function ProjectCard({ project, lang, heading: Heading = "h3" }) {
  return (
    <article className="project-card">
      <img
        src={`${import.meta.env.BASE_URL}images/${project.image}`}
        alt=""
        loading="lazy"
        width="600"
        height="340"
      />
      <Heading>{project.title}</Heading>
      {project.id === "unique" && (
        <p className="eyebrow">
          {lang === "fr" ? "Projet personnel" : "Personal project"}
        </p>
      )}
      <p>{lang === "fr" ? project.description : project.en}</p>
      <ul className="tags">
        {project.skills.map((skill) => (
          <li className="tag-with-icon" key={skill}>
            <Icon name={skill} size={16} />
            {skill}
          </li>
        ))}
      </ul>
      <Link to={`/projets/${project.id}`}>
        {lang === "fr" ? "Découvrir le projet" : "Explore project"}{" "}
        <span aria-hidden="true">↗</span>
        <span className="sr-only"> — {project.title}</span>
      </Link>
    </article>
  )
}
