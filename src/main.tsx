import { BrowserRouter } from "react-router";import { createRoot } from 'react-dom/client'
import '@fontsource/chakra-petch/600.css';
import '@fontsource/inter/400.css';
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
