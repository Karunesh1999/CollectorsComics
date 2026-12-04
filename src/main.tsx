import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { WatchlistProvider } from './context/WatchlistContext';
import './index.css';
import DesktopDeviceFrame from './components/layout/DesktopDeviceFrame';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <DesktopDeviceFrame>
      <WatchlistProvider>
        <App />
      </WatchlistProvider>
    </DesktopDeviceFrame>
    </BrowserRouter>
  </StrictMode>,
);
