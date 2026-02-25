
// import {Link} from 'react-router-dom'
// import {Navigate} from 'react-router-dom'
// function ButtonMailto({ mailto, label }) {

import Main from '../layout/Main.jsx'
import ButtonMailto from '../components/ButtonMailto.jsx'
import ContactForm from '../components/ContactForm.jsx'
// import Mailto from '../components/Mailto.jsx'
// import ContactF from '../components/ContactF.jsx'
import NumeroDeTelephone from '../components/NumeroDeTelephone.jsx'
// import ContactButton from '../components/ContactButton.jsx'
import ButtonMail from '../components/ButtonMail.jsx'
// import FormulaireDeContact from '../components/FormulaireDeContact.jsx'
// import FormHook from '../components/FormHook.jsx'
// import ContactLink from '../components/ContactLink.jsx'
// import ButtonToggle from '../components/ButtonToggle.jsx'
// import ChangeTheme from '../components/ChangeTheme.jsx'
// import { Link } from 'react-router-dom'

function Contact() {
  return (
    <Main>
      <div className='contact background text'>
        <h1>Develop 81</h1>

        <div className='appel'>
          Tél : + 33 681850103
          <br /> En journée.
        </div>

        <div className='courriel'>
          Courriel : bal650@orange.fr
          <br />
          En journée ou en soirée.
        </div>

        <ContactForm />
        {/* <ContactButton /> */}
        {/* <ButtonMailto hello label='Écrivez moi un E-Mail' mailto='mailto:bal650@orange.fr' /> */}
        {/* // mailto='mailto:bal650@orange.fr' // label='Écrivez moi un E-Mail' */}
        {/* <FormulaireDeContact /> */}
        {/* <FormHook /> */}
        {/* 
        <ButtonToggle />
        <ChangeTheme /> */}
        {/* <div className='link'> */}
        {/* <Link to='onclick'>
              <p>bal650@orange.fr</p>
            </Link> */}
        {/* <ButtonMailto 
              label='Write me an E-Mail'
              mailto='mailto:no-reply@example.com'
            />  */}
        {/* 
          <div className='App'>
            <h1>Bienvenue sur notre site</h1>
            <ContactForm />
          </div> */}
        {/* <div
          className='on-click'
          onClick={(e) => {
            window.location.href = 'mailto:bal650@orange.fr'
          }}>
          bal650@orange.fr
        </div>  */}
        {/* <div className='ink'> */}
        {/* </div> */}
      </div>
    </Main>
  )
}

export default Contact
{
  /* <div className='link'>
        <Link>
          <a>https://clinsdoeil.wixsite.com/scalzotto-massages</a>
        </Link>
      </div> */
}

{
  /* <div className='div-ul'>
        <ul className='ul-ul'>
          <li>SIRET: 93053305400019</li>
  
        </ul>
      </div> */
}

{
  /* <div className='mentionsLegales'>
        <h2>Mention légales</h2>
        <p>
          Nom commercial: Develop 81,
          Jack CAUSSÉ, Entrepreneur individuel, 2 rue du Pioch 81 230 Lacaune
          adresse courriel: bal650@orange.fr
          propriété intellectuelle des images et texte Jack CAUSSÉ.
          Nom de domaine et hébergement raison sociale: adresse: Téléphone:
        </p>
      </div> */
}
