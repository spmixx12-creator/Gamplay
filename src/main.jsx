import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import '@/index.css';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from '@/lib/CartContext';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
      <HelmetProvider>
        <App />
        <Toaster />
      </HelmetProvider>
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
);
  