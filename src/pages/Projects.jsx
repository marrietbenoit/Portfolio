import { useState } from "react"
import { projects } from "../data/projects"
import ProjectCard from "../components/ProjectCard"

export default function Projects({ lang }) {
  const [filter, setFilter] = useState("all")
  const visible =
    filter === "all"
      ? projects
      : projects.filter((project) =>
          filter === "personal"
            ? project.id === "unique"
            : project.skills.includes(filter),
        )
  return (
    <section className="container section">
      <h1>{lang === "fr" ? "Mes projets" : "My projects"}</h1>
      <p className="intro">
        {lang === "fr"
          ? "Neuf projets pour découvrir mon évolution et mes compétences."
          : "Nine projects showcasing my progress and skills."}
      </p>
      <div className="filters">
        {[
          "all",
          "HTML",
          "CSS",
          "personal",
          "JavaScript",
          "React",
          "Sass",
          "SEO",
          "Jest",
        ].map((skill) => (
          <button
            key={skill}
            aria-pressed={filter === skill}
            onClick={() => setFilter(skill)}
          >
            {skill === "all"
              ? lang === "fr"
                ? "Tous"
                : "All"
              : skill === "personal"
                ? lang === "fr"
                  ? "Projet personnel"
                  : "Personal project"
                : skill}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} lang={lang} heading="h2" />
        ))}
      </div>
    </section>
  )
}
