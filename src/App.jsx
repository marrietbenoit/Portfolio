import { useEffect, useRef, useState } from "react"
import { Routes, Route, Link, useLocation } from "react-router-dom"
import Header from "./components/Header"
import PageMetadata from "./components/PageMetadata"
import Home from "./pages/Home"
import Contact from "./pages/Contact"
import About from "./pages/About"
import Skills from "./pages/Skills"
import Projects from "./pages/Projects"
import ProjectDetails from "./pages/ProjectDetails"

export default function App() {
  const [lang, setLang] = useState("fr")
  const location = useLocation()
  const fr = lang === "fr"
  const mainRef = useRef(null)
  const previousPath = useRef(location.pathname)
  useEffect(() => {
    if (previousPath.current === location.pathname) return
    previousPath.current = location.pathname
    mainRef.current.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [location.pathname])
  return (
    <>
      <PageMetadata lang={lang} />
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          mainRef.current.focus()
        }}
      >
        {fr ? "Aller au contenu" : "Skip to content"}
      </a>
      <Header lang={lang} setLang={setLang} />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <span key={location.pathname} className="page-curtain" aria-hidden="true" />
        <Routes key={location.pathname}>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/projets" element={<Projects lang={lang} />} />
          <Route path="/projets/:id" element={<ProjectDetails lang={lang} />} />
          <Route path="/a-propos" element={<About lang={lang} />} />
          <Route path="/competences" element={<Skills lang={lang} />} />
          <Route path="/contact" element={<Contact lang={lang} />} />
          <Route
            path="*"
            element={
              <section className="container section">
                <h1>404</h1>
                <Link to="/">{fr ? "Retour à l’accueil" : "Back home"}</Link>
              </section>
            }
          />
        </Routes>
      </main>
      <footer>
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Marriet Benoit</span>
          <a href="https://github.com/marrietbenoit">GitHub</a>
          <a href="https://www.linkedin.com/in/marriet-benoit/">LinkedIn</a>
        </div>
      </footer>
    </>
  )
}
