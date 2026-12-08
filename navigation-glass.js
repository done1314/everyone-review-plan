import {createGlassRail} from './nav-rail.js?v=7';

const nav = document.querySelector('.bottom-nav');
const buttons = [...nav.querySelectorAll('.tab')];
const current = buttons.findIndex(button => button.getAttribute('aria-current') === 'page');

const solid = matchMedia('(prefers-reduced-transparency: reduce), (prefers-contrast: more)');
const syncSurface = () => document.documentElement.classList.toggle('glass-solid', solid.matches);
syncSurface();
solid.addEventListener('change', syncSurface);

createGlassRail(nav, buttons, nav.querySelector('.nav-selection'), {
  initial: Math.max(0, current)
});
