import {useTheme} from '../hooks/useTheme'
// import {FaSun as Sun, FaMoon as Moon} from 'react-icons/fa'
import {Sun, Moon} from 'lucide-react'
// import {ThemeContext} from '../context'

// import '../styles/base/_main.scss'
// import { useContext } from 'react'



export const ThemeSwitcher = () => {
  // const {theme, setTheme} = useTheme(ThemeContext)

  const {theme, toggleTheme} = useTheme()
  const handleToggle = () => {
    toggleTheme()
  }

  return (
    <>
      
      {/* <form className='langage-selector' title='Sélectionner la langue'>
        <label className='language-selector-select'>langue</label>
        {/* <select className='language-selector-select' aria-label='Sélectionner la langue' name='hl' style ='display:none'> */}

      {/* </form> */}

      <div className='darkModeToggle_containeur'>
      <button
        className='darkModeToggle'
        onClick={handleToggle}
        aria-label='Désactiver le mode sombre'>
        {theme === 'light' ? <Moon className='icone' /> : <Sun className='icon' />}
      </button>
      </div>
    
    </>
  )
}
