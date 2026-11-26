// main.js — bootstrap: render the page for the current hash, re-render when
// the hash changes, and fill the footer year.
import { render } from './views.js';

window.addEventListener('hashchange', render);
document.getElementById('year').textContent = String(new Date().getFullYear());
render();
