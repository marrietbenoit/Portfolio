import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import { projects } from "../data/projects"

const pages = {
  "/": [
    ["Développeuse Front-End Junior – React", "Développeuse front-end junior et intégratrice web en Loire-Atlantique. React, JavaScript, HTML, CSS et Sass. Disponible dès mars 2027, emploi ou alternance."],
    ["Junior Front-End Developer – React", "Junior front-end developer and web integrator in Loire-Atlantique. React, JavaScript, HTML, CSS and Sass. Available from March 2027 for a junior role or apprenticeship."],
  ],
  "/projets": [
    ["Projets web", "Neuf projets d’intégration web et de développement front-end, de la maquette responsive aux applications React."],
    ["Web Projects", "Nine web integration and front-end development projects, from responsive design implementation to React applications."],
  ],
  "/competences": [
    ["Compétences", "Compétences en HTML5, CSS3, Sass, JavaScript, React, Git, accessibilité, SEO et performance web, illustrées par des projets."],
    ["Skills", "HTML5, CSS3, Sass, JavaScript, React, Git, accessibility, SEO and web performance skills illustrated through projects."],
  ],
  "/a-propos": [
    ["À propos", "Parcours de Marriet Benoit, intégratrice web bilingue en formation chez OpenClassrooms. Découvrez sa reconversion et téléchargez son CV."],
    ["About", "Meet Marriet Benoit, a bilingual web integrator training at OpenClassrooms. Explore her career change and download her CV."],
  ],
  "/contact": [
    ["Contact", "Contactez Marriet Benoit pour un poste junior, un CDI, un CDD ou une alternance Bac+4 dès mars 2027, à Nantes, Angers ou à distance."],
    ["Contact", "Contact Marriet Benoit for a permanent or fixed-term junior role or Bac+4 apprenticeship from March 2027 in Nantes, Angers or remotely."],
  ],
}

const notFound = [
  ["Page introuvable", "Cette page est introuvable. Retrouvez l’accueil et les projets de Marriet Benoit."],
  ["Page Not Found", "This page could not be found. Return to Marriet Benoit’s homepage and projects."],
]

export default function PageMetadata({ lang }) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fr = lang === "fr"
    const path = pathname.replace(/\/+$/, "") || "/"
    const project = projects.find(({ id }) => path === `/projets/${id}`)
    const [label, description] = project
      ? [project.title, fr ? project.description : project.en]
      : (pages[path] ?? notFound)[fr ? 0 : 1]

    document.documentElement.lang = lang
    document.title = `Marriet Benoit | ${label}`
    document.querySelector('meta[name="description"]').content = description
  }, [lang, pathname])

  return null
}
