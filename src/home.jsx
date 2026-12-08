import React from 'react';
import { createRoot } from 'react-dom/client';
import Main from './components/Main.jsx';
import { startSync } from './store.js';
import './styles.css';
import './motion.js';

startSync('site').finally(() => createRoot(document.getElementById('root')).render(<Main />));
