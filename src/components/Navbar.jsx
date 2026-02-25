import { useContext } from "react"
import { ThemeContext } from "../context/ThemeContext.jsx"
// import styles from "./navbar.module.scss"
import styles from "./navbar.module.scss"
import ButtonMailto from "./ButtonMailto.jsx"
export default function Navbar() {
  const { theme } = useContext(ThemeContext)
 // i can be either light or dark
  console.log(theme)
  return (
    <nav className={`${styles.nav} ${styles [theme]}`}>
      <h1 className="text">logo</h1>

    <ul className="text">
        <li>about</li>
        <li>Design</li>
        <li>Contact</li>
        <li>Blog</li>
      </ul>
      <ButtonMailto />
    </nav>
  )
}
