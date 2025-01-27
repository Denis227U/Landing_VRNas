import { isWebp } from './utils/isWebp.js';

import { mobileMenu } from './modules/mobile-menu.js';
import { scrollHeader } from './modules/header.js';
import { ourService } from './modules/our-service.js';
import { chooseUs } from './modules/choose-us.js';
import { getStarted } from './modules/get-started.js';
import { testimonial } from './modules/testimonial.js';
import { partners } from './modules/partners.js';
import { articlesCorousel } from './modules/our-articles.js';

document.addEventListener('DOMContentLoaded', init);

function init() {
  isWebp();

  mobileMenu();
  scrollHeader();
  ourService();
  chooseUs();
  getStarted();
  testimonial();
  partners();
  articlesCorousel();
}
