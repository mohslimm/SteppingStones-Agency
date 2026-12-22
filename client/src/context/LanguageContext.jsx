import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(localStorage.getItem('ss-lang') || 'fr');
  const toggle = () => setLang(l => {
    const next = l === 'fr' ? 'en' : 'fr';
    localStorage.setItem('ss-lang', next);
    return next;
  });
  return (
    <LanguageContext.Provider value={{ lang, toggle }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);
export default LanguageContext;
