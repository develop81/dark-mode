// import React from 'react'
import {Link} from 'react-router-dom'
import Main from '../layout/Main.jsx'
import fond from '../assets/arbre.jpg'
import '../styles/scss/error.scss'

function Error() {
  return (
    <Main>
      <div className='fond' style={{backgroundImage: `url(${fond})`}}>

        <div className='error text'>
          <h1>404</h1>
          <h2>Oups! la page que vous avez demandez n&apos;existe pas.</h2>

          <Link className='error-link text' to='/'>
            Retourner sur la page d’accueil
          </Link>
        </div>
      </div>
    </Main>
  )
}

export default Error
