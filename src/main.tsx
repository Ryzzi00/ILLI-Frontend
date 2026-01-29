import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { HelmetProvider } from "@dr.pogodin/react-helmet";
import "@fontsource/sofia-sans-semi-condensed/600.css";
import "@fontsource/sofia-sans-semi-condensed/800.css";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <HelmetProvider>
            <App />
        </HelmetProvider>
    </StrictMode>,
)
