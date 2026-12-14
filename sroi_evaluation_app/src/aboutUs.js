// about-us.html is a static informational page -- no auth, no Supabase, no wizard state --
// so, like about.js, it only needs the shared stylesheet (every page pulls style.css in
// through its own script) and the TH/EN switch.
import './style.css';
import { initLanguageToggle } from './lib/i18n.js';

initLanguageToggle();
