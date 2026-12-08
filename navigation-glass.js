import {createGlassRail} from './nav-rail.js';

const nav = document.querySelector('.tabbar');
const buttons = [...nav.querySelectorAll('.tab')];
const current = buttons.findIndex(button => button.getAttribute('aria-current') === 'page');

createGlassRail(nav, buttons, nav.querySelector('.nav-selection'), {
  initial: Math.max(0, current)
});
