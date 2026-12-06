import { useRef, useState } from "react"
import { NavLink } from "react-router-dom"

export default function Header({ lang, setLang }) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)

  function closeMenuOnEscape(event) {
    const toggle = toggleRef.current
    if (event.key !== "Escape" || !open || !toggle.getClientRects().length) return
    setOpen(false)
    toggle.focus()
  }

  const links = [
    ["/", "Accueil", "Home"],
    ["/projets", "Projets", "Projects"],
    ["/competences", "Compétences", "Skills"],
    ["/a-propos", "À propos", "About"],
    ["/contact", "Contact", "Contact"],
  ]
  return (
    <header className="header" onKeyDown={closeMenuOnEscape}>
      <div className="container header-inner">
        <NavLink className="brand" to="/" onClick={() => setOpen(false)}>
          MB<span>.</span>
        </NavLink>
        <button
          ref={toggleRef}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "×" : "☰"}
          <span className="sr-only">Menu</span>
        </button>
        <nav id="navigation" className={open ? "nav open" : "nav"}>
          {links.map(([path, fr, en]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={() => setOpen(false)}
            >
              {lang === "fr" ? fr : en}
            </NavLink>
          ))}
          <button
            className="language"
            lang={lang === "fr" ? "en" : "fr"}
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            aria-label={
              lang === "fr" ? "EN — Switch to English" : "FR — Passer en français"
            }
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
        </nav>
      </div>
    </header>
  )
}
