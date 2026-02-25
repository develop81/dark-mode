import {NavLink, Link} from 'react-router-dom'
// import {useContext} from 'react'
// import {ThemeContext} from '../context'
// import {ThemeSwitcher} from '../components/ThemeSwitcher'
// import styles from '../styles/scss/header.module.scss'
// import SwitchTheme from '../components/SwitchTheme'
// import logo from '../assets/logo-devellop-81.png';
// import logos from '../public/logo-6.png'
import { ThemeSwitcher } from '../components/ThemeSwitcher';
import logoHeader from '../assets/logo-6.png'
import Button from '../components/Button.jsx'
function Header() {
  // const {theme} = useContext(ThemeContext)

  return (
    // < className={`${styles.nav} ${styles[theme]}`}>

    <div className='header background'>
      <div className='header-logo'>
        <Link to='/'>
          {/* Sans source le navigateur va chercher le logo dans le dossier public */}
          <img className='header-logo' src={logoHeader} alt='logo header' />
        </Link>
      </div>

      <div className='header-nav'>
        <ul className='ul-nav'>
          <li>
            <NavLink
              to='/'
              // Si la classe est active on met la classe active sinon on ne met rien
              className={(nav) => (nav.isActive ? 'nav-active' : '')}>
              <p>Accueil</p>
            </NavLink>
          </li>

          <li>
            <NavLink
              to='/Contact'
              className={(nav) => (nav.isActive ? 'nav-active' : '')}>
              <p>Contact</p>
            </NavLink>
          </li>

          <li>
            <NavLink
              to='/MentionsLegales'
              className={(nav) => (nav.isActive ? 'nav-active' : '')}>
              <p>Mentions Légales</p>
            </NavLink>
          </li>
        </ul>
        <nav>
          <ul>
            <li>
              <ThemeSwitcher />
            </li>
          </ul>
        </nav>
      </div>
      {/* <div className='buttonSwitchter'> */}
      {/* <ThemeSwitcher /> */}
      {/* <Button/> */}
      {/* </div> */}
      {/* <div className='buttonAppearance'></div> */}
    </div>
  )
}

export default Header
