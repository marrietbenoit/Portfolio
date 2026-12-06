import Icon from "../components/Icon"

export default function Skills({ lang }) {
  const fr = lang === "fr"
  const groups = [
    [
      fr ? "Intégration web" : "Web integration",
      ["HTML5", "CSS3", "Sass", "Flexbox", "Responsive design", fr ? "Intégration de maquettes" : "Design implementation"],
    ],
    [
      "JavaScript & React",
      [
        "DOM",
        fr ? "Événements" : "Events",
        "Fetch API",
        fr ? "API REST" : "REST APIs",
        fr ? "Composants réutilisables" : "Reusable components",
        "JSX",
        "Props",
        "useState",
        "React Router",
      ],
    ],
    [
      fr ? "Qualité web" : "Web quality",
      [
        "SEO", "Lighthouse", "Jest",
        fr ? "Accessibilité web" : "Web accessibility",
        fr ? "Performance web" : "Web performance",
        fr ? "Tests et débogage" : "Testing and debugging",
        fr ? "Qualité du code" : "Code quality",
      ],
    ],
    [
      fr ? "Outils" : "Tools",
      ["Git", "GitHub", "Figma", "Trello", "VS Code", "Canva"],
    ],
    [
      fr ? "Compétences humaines" : "Soft skills",
      [
        fr ? "Autonomie" : "Independence",
        "Organisation",
        fr ? "Rigueur" : "Attention to detail",
        fr ? "Gestion des priorités" : "Prioritisation",
        fr ? "Adaptabilité" : "Adaptability",
        fr ? "Travail en équipe" : "Teamwork",
      ],
    ],
  ]
  return (
    <section className="container section">
      <h1>{fr ? "Mes compétences" : "My skills"}</h1>
      <p className="intro">
        {fr
          ? "Des compétences mises en pratique à travers mes projets et que je continue à développer."
          : "Skills practised through my projects and continually developing."}
      </p>
      <p>
        {fr
          ? "Je souhaite approfondir React et apprendre à créer et maintenir des sites avec WordPress et d’autres CMS."
          : "I want to deepen my React skills and learn to build and maintain websites with WordPress and other CMS platforms."}
      </p>
      <div className="skill-grid">
        {[
          ["HTML5", "HTML", "Booki"],
          ["CSS3", "CSS", "Booki"],
          ["Sass", "Sass", "Ohmyfood"],
          ["JavaScript", "JavaScript", "Sophie Bluel"],
          ["React", "React", "Kasa"],
          ["Git", "Git", "L’Unique Beauty"],
        ].map(([name, icon, example]) => (
          <article className="case-section skill-tile" key={name}>
            <span className="skill-mark" aria-hidden="true">
              <Icon name={icon} size={44} />
            </span>
            <h2>{name}</h2>
            <p>
              {fr ? "En pratique : " : "In practice: "}
              {example}
            </p>
          </article>
        ))}
      </div>
      <div className="case-grid">
        {groups.map(([title, skills]) => (
          <article className="case-section" key={title}>
            <h2>{title}</h2>
            <ul className="tags">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
