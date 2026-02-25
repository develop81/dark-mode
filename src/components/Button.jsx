import {useContext} from 'react'
import {ThemeContext} from '../context/ThemeContext.jsx'
import {FaSun, FaMoon }from 'React-icons/fa';
export default function Button() {
  const {theme, toggleTheme} = useContext(ThemeContext)

  return (
    <div className='conteneurButton'>
      <button onClick={toggleTheme} className='text'>
        Passer au mode {theme === 'light' ? 'sombre' : 'clair'}
        {theme === 'light' ? (
          <span role='img'>🌑<FaMoon /></span>
        ) : (
          <span role='img'>🌞☼<FaSun /></span>
        )}
      </button>
    </div>
  )
}


