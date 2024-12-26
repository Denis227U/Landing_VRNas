import { toggleAttribute } from '../utils/toggleAttribute.js';
import { checkResize } from '../utils/checkResize.js';
import { createAccordion } from './accordion.js';

/**
 * @param {string} mode 'toggle' | 'close'
 */
function toggleMenuActivity(burgerBtn, menu, mode = 'toggle') {
  let method = mode;
  if (mode === 'close') method = 'remove';

  toggleAttribute(burgerBtn, 'aria-expanded', { true: 'true', false: 'false' });
  burgerBtn.classList[method]('burger--active');
  document.body.classList[method]('no-scroll');
  menu.classList[method]('header__nav--active');
}

function connectAccordion() {
  const headerAccordion = createAccordion(
    'header__nav',
    'nav__dropdown',
    'nav__dropdown-list',
    'nav__dropdown-btn',
    'nav__dropdown--active',
  );

  const dropDownBtns = document.querySelectorAll('.nav__dropdown-btn');

  checkResize((isMObile) => {
    if (isMObile) {
      headerAccordion('create');

      dropDownBtns.forEach((el) => el.setAttribute('aria-haspopup', 'false'));
    } else {
      headerAccordion('destroy');

      dropDownBtns.forEach((el) => el.setAttribute('aria-haspopup', 'true'));
    }
  });
}

export function mobileMenu() {
  const menu = document.querySelector('.header__nav');
  const menuBtn = document.querySelector('.burger');
  let isAnimate = false;

  menuBtn.addEventListener('click', function () {
    if (isAnimate) return;
    isAnimate = true;

    toggleMenuActivity(this, menu);

    setTimeout(() => {
      isAnimate = false;
    }, 300);
  });

  menu.addEventListener('click', function (e) {
    if (
      e.target.classList.contains('nav__link') ||
      e.target.closest('.header__link')?.classList.contains('header__link')
    ) {
      toggleMenuActivity(menuBtn, this, 'close');
    }
  });

  connectAccordion();
}
