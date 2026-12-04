import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { WatchlistProvider } from './context/WatchlistContext';
import './index.css';
import DesktopDeviceFrame from './components/layout/DesktopDeviceFrame';
import { OrdersProvider } from './context/OrdersContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <DesktopDeviceFrame>
        <WatchlistProvider>
          <OrdersProvider>
            <App />
          </OrdersProvider>
        </WatchlistProvider>
      </DesktopDeviceFrame>
    </BrowserRouter>
  </StrictMode>,
);
