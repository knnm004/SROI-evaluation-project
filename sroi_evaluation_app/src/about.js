// about.html is a static informational page -- no auth, no Supabase, no wizard
// state -- so it gets its own tiny script rather than importing all of app.js.
import './style.css';
import { initLanguageToggle } from './lib/i18n.js';

initLanguageToggle();
