import { useRef, useState } from "react"
import Icon from "../components/Icon"

export default function Contact({ lang }) {
  const fr = lang === "fr"
  const [status, setStatus] = useState("")
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
  const isConfigured = Boolean(accessKey && accessKey !== "your-web3forms-access-key")
  const sending = useRef(false)
  async function sendMessage(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (!isConfigured || sending.current || !form.reportValidity()) return

    const data = new FormData(form)
    // Keep the honeypot outside the visible form and reject it when filled.
    if (data.has("botcheck")) {
      setStatus("error")
      return
    }

    data.set("access_key", accessKey)
    sending.current = true
    setStatus("sending")
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })
      if (!response.ok || (await response.json())?.success !== true) {
        throw new Error("Web3Forms did not confirm submission")
      }
      form.reset()
      setStatus("success")
    } catch {
      setStatus("error")
    } finally {
      sending.current = false
    }
  }
  return (
    <section className="container section">
      <p className="eyebrow">CONTACT</p>
      <h1>{fr ? "Construisons ensemble." : "Let’s build together."}</h1>
      <p className="intro">
        {fr
          ? "Vous recherchez une développeuse front-end junior ou une future alternante ? Échangeons !"
          : "Looking for a junior front-end developer or apprentice? Let’s talk!"}
      </p>
      <div className="split-layout">
        <div className="contact-info">
          <h2>{fr ? "Restons en contact" : "Get in touch"}</h2>
          <p>
            Email
            <br />
            <a className="contact-link" href="mailto:benoitmarriet@gmail.com">
              <Icon name="email" size={28} />
              <span>benoitmarriet@gmail.com</span>
            </a>
          </p>
          <p>
            <a className="contact-link" href="https://www.linkedin.com/in/marriet-benoit/">
              <Icon name="LinkedIn" size={28} />
              <span>LinkedIn ↗</span>
            </a>
          </p>
          <p>
            <a className="contact-link" href="https://github.com/marrietbenoit">
              <Icon name="GitHub" size={28} />
              <span>GitHub ↗</span>
            </a>
          </p>
          <p>
            {fr
              ? "Disponible dès mars 2027 · Loire-Atlantique, Nantes et Angers · Télétravail ou hybride"
              : "Available from March 2027 · Loire-Atlantique, Nantes and Angers · Open to remote or hybrid work"}
          </p>
          <p>
            {fr
              ? "Français et anglais : langues maternelles"
              : "French and English: native languages"}
          </p>
        </div>
        <form className="case-section contact-form" aria-labelledby="contact-form-title" onSubmit={sendMessage}>
          <h2 id="contact-form-title">{fr ? "Écrivez-moi" : "Write to me"}</h2>
          <label>
            {fr ? "Nom" : "Name"} *
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email *
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            {fr ? "Objet" : "Subject"} *<input name="subject" required />
          </label>
          <label>
            Message *<textarea name="message" rows="6" required />
          </label>
          <input type="checkbox" name="botcheck" hidden tabIndex={-1} />
          {!isConfigured && (
            <p>
              {fr
                ? "Formulaire en attente de configuration. Contactez-moi directement par email."
                : "Form awaiting configuration. Please contact me directly by email."}
            </p>
          )}
          <button
            type="submit"
            className="button primary"
            disabled={!isConfigured || status === "sending"}
          >
            {fr ? "Envoyer mon message" : "Send message"}
          </button>
          <p role="status">
            {status === "success"
              ? fr
                ? "Message envoyé."
                : "Message sent."
              : status === "error"
                ? fr
                  ? "Échec de l’envoi. Réessayez ou utilisez le lien email."
                  : "Sending failed. Try again or use the email link."
                : status === "sending"
                  ? fr
                    ? "Envoi…"
                    : "Sending…"
                  : ""}
          </p>
        </form>
      </div>
    </section>
  )
}
