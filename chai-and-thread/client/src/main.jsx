import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';
import App from './App.jsx';
import { AppProvider } from './context/AppContext.jsx';
import { SiteSettingsProvider } from './context/SiteSettingsContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter><SiteSettingsProvider><AppProvider><App /></AppProvider></SiteSettingsProvider></BrowserRouter>
);
