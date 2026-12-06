export default function About({ lang }) {
  const fr = lang === "fr"

  // Select the CV according to the current language
  const cvFile = fr ? "CV_Marriet_Benoit_FR.pdf" : "CV_Marriet_Benoit_EN.pdf"

  // Create the correct file path for local and GitHub Pages deployment
  const cvUrl = `${import.meta.env.BASE_URL}cv/${cvFile}`

  // Professional and educational background
  const timeline = [
    [
      "2026–2027",
      "OpenClassrooms",
      "Formation Intégrateur Web, reprise en septembre 2026 et fin prévue en février 2027.",
      "Web integration training, resumed in September 2026 and due to finish in February 2027.",
    ],
    [
      "2023",
      fr ? "Immersions professionnelles" : "Work experience placements",
      "Deux immersions auprès du développeur freelance Mohamed Royer.",
      "Two placements with freelance developer Mohamed Royer.",
    ],
    [
      "2022",
      "La Fabrique du Numérique",
      "Formation en développement web et mobile.",
      "Web and mobile development training.",
    ],
    [
      "2004–2011",
      "Yachting",
      "Sept années sur des yachts à voile classiques, de stewardess à Chief Stewardess.",
      "Seven years on classic sailing yachts, progressing from stewardess to Chief Stewardess.",
    ],
  ]

  // Key figures
  const stats = [
    ["7", fr ? "Années dans le yachting" : "Years in yachting"],
    ["9", fr ? "Projets web" : "Web projects"],
    ["2", fr ? "Langues maternelles" : "Native languages"],
  ]

  return (
    <section className="container section">
      {/* Introduction */}
      <p className="eyebrow">{fr ? "MON PARCOURS" : "MY BACKGROUND"}</p>

      <h1>{fr ? "À propos de moi" : "About me"}</h1>

      <p className="intro">
        {fr
          ? "Je suis intégratrice web junior en reconversion professionnelle. J’aime transformer des maquettes en interfaces accessibles, responsive et intuitives."
          : "I am a junior web integrator changing careers. I enjoy turning designs into accessible, responsive and intuitive interfaces."}
      </p>

      <p>
        {fr
          ? "Mon expérience dans le yachting m’a appris à travailler en équipe, à gérer les priorités et à m’adapter aux imprévus. Aujourd’hui, je développe mes compétences en JavaScript et React à travers des projets concrets, notamment Kasa et mon projet personnel L’Unique Beauty."
          : "My yachting experience taught me teamwork, prioritisation and adaptability. Today I develop my JavaScript and React skills through practical projects, including Kasa and my personal project L’Unique Beauty."}
      </p>

      {/* Download the CV in the selected language */}
      <div className="cv-download">
        <a className="button primary cv-button" href={cvUrl} download={cvFile}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v12" />
            <path d="m7 10 5 5 5-5" />
            <path d="M5 16v5h14v-5" />
          </svg>

          {fr ? "Télécharger mon CV" : "Download my CV"}
          {" (PDF)"}
        </a>
      </div>

      {/* Key figures */}
      <div className="stats-grid">
        {stats.map(([number, label]) => (
          <div className="case-section stat" key={label}>
            <strong>{number}</strong>
            <p>{label}</p>
          </div>
        ))}
      </div>

      {/* Career timeline */}
      <h2>{fr ? "Mon parcours" : "My journey"}</h2>

      <div className="timeline">
        {timeline.map(([date, title, french, english]) => (
          <article key={date}>
            <p className="eyebrow">{date}</p>
            <h3>{title}</h3>
            <p>{fr ? french : english}</p>
          </article>
        ))}
      </div>

      {/* Professional ambitions */}
      <h2>{fr ? "Mes ambitions" : "My ambitions"}</h2>

      <p>
        {fr
          ? "Je souhaite rejoindre une équipe dynamique, contribuer à des projets concrets et continuer à développer mes compétences, notamment en React et WordPress. Je suis ouverte à une alternance Bac+4 dès le printemps si le calendrier de formation le permet. Le français et l’anglais sont mes deux langues maternelles."
          : "I am eager to join a dynamic team, contribute to real-world projects and further develop my skills, particularly in React and WordPress. I am open to a Bac+4 apprenticeship as early as spring if the training schedule allows. French and English are both my native languages."}
      </p>
    </section>
  )
}
