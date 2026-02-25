import {BrowserRouter, Routes, Route} from 'react-router-dom'
// import  ThemeProvider  from "./context/ThemeContext.jsx";
// import { ThemeProvider } from "./provider/ThemeProvider.jsx";
import ThemeProvider from './provider/ThemeProvider.jsx'
import Footer from './layout/Footer.jsx'
import Header from './layout/Header.jsx'
import Home from './pages/Home'
import Error from './pages/Error'
import Contact from './pages/Contact'
// import './index.css'
import './styles/scss/index.scss'


export default function App() {
  return (
    <>
      <BrowserRouter>
        <ThemeProvider>
          <Header />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/Contact' element={<Contact />} />
            <Route path='*' element={<Error />} />
            {/* // reçoit les routes dont le path ne correspond à aucune route déclarée, redirigées vers 404 */}
          </Routes>
          <Footer />  
        </ThemeProvider>
      </BrowserRouter>
    </>
  )
}
