import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
 const [theme, setTheme] = useState(() => {
 // Check local storage or default to 'dark'
 if (typeof window !== 'undefined') {
 const storedTheme = window.localStorage.getItem('theme');
 if (storedTheme) {
 return storedTheme;
 }
 // Optional: Check system preference
 if (window.matchMedia('(prefers-color-scheme: light)').matches) {
 return 'light';
 }
 }
 return 'dark'; // Defaulting to dark as it's the brand's primary aesthetic
 });

 useEffect(() => {
 const root = window.document.documentElement;
 root.classList.remove('light', 'dark');
 root.classList.add(theme);
 localStorage.setItem('theme', theme);
 }, [theme]);

 const toggleTheme = () => {
 setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
 };

 return (
 <ThemeContext.Provider value={{ theme, toggleTheme }}>
 {children}
 </ThemeContext.Provider>
 );
};

export const useTheme = () => {
 const context = useContext(ThemeContext);
 if (context === undefined) {
 throw new Error('useTheme must be used within a ThemeProvider');
 }
 return context;
};


