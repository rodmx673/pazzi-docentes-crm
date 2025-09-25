import { initTheme } from './utils.js';
import { bindNav, bindTopbar } from './dom.js';
import { render } from './router.js';

function init(){
  initTheme();
  bindNav();
  bindTopbar();
  render();
}
document.removeEventListener('DOMContentLoaded', init);
document.addEventListener('DOMContentLoaded', init);