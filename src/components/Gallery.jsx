import { useRef, useState } from "react"
import { galleryDescriptions } from "../data/galleryDescriptions"

export default function Gallery({ images, title, lang }) {
  const fr = lang === "fr"
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const closeButton = useRef(null)
  const opener = useRef(null)
  const path = `${import.meta.env.BASE_URL}images/`

  function description(image) {
    return galleryDescriptions[image]?.[fr ? 0 : 1] ?? ""
  }

  function openImage(event, imageIndex) {
    opener.current = event.currentTarget
    setIndex(imageIndex)
    dialog.current.showModal()
    closeButton.current.focus()
  }

  function restoreFocus() {
    setIndex(null)
    opener.current?.focus()
  }

  function changeImage(direction) {
    setIndex((current) => (current + direction + images.length) % images.length)
  }

  function handleArrowKeys(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    if (images.length > 1) changeImage(event.key === "ArrowRight" ? 1 : -1)
  }

  return (
    <>
      <div className="gallery-grid">
        {images.map((image, i) => {
          const caption = description(image)
          const label = `${fr ? "Agrandir" : "Enlarge"} — ${caption || `${title} (${i + 1})`}`
          return (
            <button
              key={image}
              onClick={(event) => openImage(event, i)}
              aria-label={label}
              aria-haspopup="dialog"
            >
              <img loading="lazy" src={path + image} alt="" />
              <span>{caption || title}</span>
            </button>
          )
        })}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={fr ? "Galerie agrandie" : "Expanded gallery"}
        onKeyDown={handleArrowKeys}
        onClose={restoreFocus}
      >
        <button ref={closeButton} className="close-gallery" onClick={() => dialog.current.close()}>
          {fr ? "Fermer" : "Close"} <span aria-hidden="true">×</span>
        </button>
        {index !== null && (
          <>
            <img src={path + images[index]} alt={description(images[index])} />
            <div className="gallery-controls">
              {images.length > 1 && (
                <button onClick={() => changeImage(-1)}>{fr ? "Précédente" : "Previous"}</button>
              )}
              <span aria-live="polite">
                {index + 1} / {images.length}
                {description(images[index]) && (
                  <span className="sr-only"> — {description(images[index])}</span>
                )}
              </span>
              {images.length > 1 && (
                <button onClick={() => changeImage(1)}>{fr ? "Suivante" : "Next"}</button>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
