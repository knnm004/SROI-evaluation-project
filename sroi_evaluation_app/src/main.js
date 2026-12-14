import { initLanguageToggle } from './lib/i18n.js';
import './style.css';
import { appState } from './app.js';

// Attach to window so inline HTML event listeners (onclick="appState.xxx") can access it
window.appState = appState;

document.addEventListener('DOMContentLoaded', () => {
    appState.init();
});
// Public pages' TH/EN switch (the module runs after the markup is parsed).
initLanguageToggle();
