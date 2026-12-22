import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AppProvider } from './context/AppContext.jsx'

// Permanently force dark mode for the Tech-Anime aesthetic
document.documentElement.classList.add('dark');

createRoot(document.getElementById('root')).render(
 <StrictMode>
 <AppProvider>
 <App />
 </AppProvider>
 </StrictMode>,
)


