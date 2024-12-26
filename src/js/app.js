import { isWebp } from './utils/isWebp.js';

import { mobileMenu } from './modules/mobile-menu.js';
import { scrollHeader } from './modules/header.js';

document.addEventListener('DOMContentLoaded', init);

function init() {
  isWebp();

  mobileMenu();
  scrollHeader();
}
