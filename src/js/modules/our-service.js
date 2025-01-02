import { checkResize } from '../utils/checkResize.js';
import { createAccordion } from './accordion.js';

export function ourService() {
  const ourServiceAccordion = createAccordion(
    'our-service__content',
    'our-service__item',
    'our-service__item-drop',
    'our-service__item-header',
    'our-service__item--active',
  );

  checkResize((isMObile) => {
    const dropDownBtns = document.querySelectorAll('.our-service__item-header');
    const dropDownsContent = document.querySelectorAll(
      '.our-service__item-drop',
    );

    if (isMObile) {
      ourServiceAccordion('create');

      dropDownBtns.forEach((el, idx) => {
        el.setAttribute('role', 'button');
        el.setAttribute('aria-expanded', 'false');
        el.setAttribute('aria-controls', `ourService-dropdown-${idx + 1}`);
      });

      dropDownsContent.forEach((el, idx) => {
        el.setAttribute('id', `ourService-dropdown-${idx + 1}`);
      });
    } else {
      ourServiceAccordion('destroy');

      dropDownBtns.forEach((el) => {
        el.removeAttribute('role');
        el.removeAttribute('aria-expanded');
        el.removeAttribute('aria-controls');
      });

      dropDownsContent.forEach((el) => {
        el.removeAttribute('id');
      });
    }
  });
}
