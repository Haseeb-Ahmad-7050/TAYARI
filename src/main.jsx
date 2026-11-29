import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { initErrorReporting } from './services/errorReporting.js';
import './index.css';

initErrorReporting({
  environment: import.meta.env.MODE,
  version: '0.1.0',
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
