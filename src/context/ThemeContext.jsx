import {createContext} from 'react'

const ThemeContext = createContext()

export {ThemeContext}

// import { createContext, useState, useEffect } from 'react';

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
