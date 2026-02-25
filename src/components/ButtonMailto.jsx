import PropTypes from 'prop-types'
import { Link } from 'react-router-dom';
// import { FaMailBulk } from 'react-icons/fa'

// function ButtonMailto({ mailto, label }) {
function ButtonMailto() {
  const ButtonMailto = ({mailto, label}) => {
    return (
      <a
        href={mailto}
        onClick={(e) => {
          window.location.href = mailto
          e.preventDefault()
        }}
        style={{textDecoration: 'none', color: 'inherit', cursor: 'pointer'}}>
        {label}
        <FaMailBulk className='icone-mail' />
      </a>
    )
  }

  ButtonMailto.propTypes = {
    mailto: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
  }
}
export default ButtonMailto

// import {ThemeContext} from '../context/ThemeContext.jsx'
// import {useTheme} from '../hooks/useTheme.js'
// // import {ThemeContext} from '../context/ThemeContext.jsx'
// import {FaSun, FaMoon} from 'React-icons/fa'
// export default function ButtonBis() {
//   const {theme, toggleTheme} = useTheme()

//   return (
//     <div className='containeur-bis'>
//       <button onClick={toggleTheme}>
//         Passer au mode {theme === 'light' ? 'sombre' : 'clair'}
//         {theme === 'light' ? <FaMoon /> : <FaSun />}
//       </button>
//     </div>
//   )
// }
