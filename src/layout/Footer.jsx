import {Link} from 'react-router-dom'
import logoFooter from '../assets/logo-6.png'

export default function Footer() {
  return (
    <div className='footer text background'>
      <div className='footer-logo'>
        <Link to='/'>
          {/* Sans source le navigateur va chercher le logo dans le dossier public */}
          <img className='footer-logo' src={logoFooter} alt='logo footer' />
        </Link>
      </div>
      <div className='footer-text text'>© 2024 Develop 81. All rights reserved</div>
    </div>
  )
}

// export default function Footer() {
//     return (
//       <div className='containerFooter background'>
//         <div >
//           <h1 className='text'>C'est le Footer</h1>
//           <p className='text'>Ceci est un footer</p>
//           <p className='text'>Footer</p>
//         </div>
//       </div>
//     )
// }
