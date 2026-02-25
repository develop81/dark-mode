import Button from '../components/Button.jsx'
import Navbar from '../components/Navbar.jsx'
// import Footer from '../layout/Footer.jsx'
import ButtonMailto from '../components/ButtonMailto.jsx'
import ButtonMail from '../components/ButtonMail.jsx'
import ContactForm from '../components/ContactForm.jsx'
import ButtonColor from '../components/ButtonColor.jsx'
import ButtonColo from '../components/ButtonColo.jsx'
import Header from '../layout/Header.jsx'
import  Main from '../layout/Main.jsx'
export default function Home() {
  return (
    <Main>
      <div className='containerHome background'>
        
        <Navbar />

        <h1 className='text'>Hello!</h1>
        <p className='text'>
          Je vais faire un bouton pour changer le mode sombre et clair.
        </p>
        <Button />

      </div>
    </Main>
  )
}
