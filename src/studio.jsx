import React from 'react';
import { createRoot } from 'react-dom/client';
import Dashboard from './components/Dashboard.jsx';
import { startSync } from './store.js';
import './styles.css';
import './motion.js';

startSync('studio').finally(() => createRoot(document.getElementById('root')).render(<Dashboard />));
