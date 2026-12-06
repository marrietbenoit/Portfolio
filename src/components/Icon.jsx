const iconFiles = {
  HTML: "html5-original",
  CSS: "css3-original",
  Sass: "sass-original",
  JavaScript: "javascript-original",
  React: "react-original",
  Git: "git-original",
  Jest: "jest-plain",
  email: "mail",
  GitHub: "github-original",
  LinkedIn: "linkedin-plain",
}

export default function Icon({ name, size = 20 }) {
  const file = iconFiles[name]
  if (!file) return null

  return (
    <img
      className="icon"
      src={`${import.meta.env.BASE_URL}icons/${file}.svg`}
      width={size}
      height={size}
      alt=""
    />
  )
}
