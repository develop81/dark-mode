import {useState} from 'react'
import PropTypes from 'prop-types'
import {ThemeContext} from '../context/ThemeContext.jsx'

const ThemeProvider = ({children}) => {
  // use string values for theme so they can be used directly as className
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
    document.body.classList.toggle('dark')
  }

  // Expose theme and a setter (and toggle) via the Provider
  return (
    <ThemeContext value={{theme, setTheme, toggleTheme}}>
      {children}
    </ThemeContext>
  )
}
ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

export default ThemeProvider

// import { createContext, useState, useEffect,  } from 'react';
// // import useContext from'../context/UseContext'

// const ThemeContext = createContext();

// export const ThemeProvider = ({ children }) => {
//   const [theme, setTheme] = useState(() => {
//     const savedTheme = localStorage.getItem('theme');
//     return savedTheme ? savedTheme : 'light';
//   });

//   useEffect(() => {
//     document.body.className = theme;
//     localStorage.setItem('theme', theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
//   };

//   return (
//     <ThemeContext value={{ theme, toggleTheme }}>
//       {children}
//     </ThemeContext>
//   );
// };
