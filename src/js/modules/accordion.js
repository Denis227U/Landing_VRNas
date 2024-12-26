import { toggleAttribute } from '../utils/toggleAttribute.js';

export function createAccordion(
  accordionClass,
  itemClass,
  contentClass,
  itemButtonClass,
  itemActiveClass,
) {
  const accordion = document.querySelector(`.${accordionClass}`);
  const accordionItems = document.querySelectorAll(`.${itemClass}`);

  accordionItems.forEach((elem) => {
    if (elem.classList.contains(itemActiveClass)) {
      console.log(elem);
      elem.children[1].style.height = elem.children[1].scrollHeight + 'px';
    }
  });

  const open = (button, dropDown, item) => {
    closeAllDrops(button, dropDown);
    dropDown.style.height = dropDown.scrollHeight + 'px';
    item.classList.add(itemActiveClass);
    button.setAttribute('aria-expanded', 'true');
  };

  const close = (button, dropDown, item) => {
    dropDown.style.height = '';
    item.classList.remove(itemActiveClass);
    button.setAttribute('aria-expanded', 'false');
  };

  const closeAllDrops = (button, dropDown) => {
    accordionItems.forEach((elem) => {
      if (elem.children[0] !== button && elem.children[1] !== dropDown) {
        const closedBtn = elem.children[0].children[0];

        close(elem.children[0], elem.children[1], elem);
        closedBtn.setAttribute('aria-expanded', 'false');
      }
    });
  };

  const accordionEvent = (event) => {
    const target = event.target;
    if (target.closest(`.${itemButtonClass}`)) {
      const parent = target.closest(`.${itemClass}`);
      const content = parent.querySelector(`.${contentClass}`);
      parent.classList.contains(itemActiveClass)
        ? close(target, content, parent)
        : open(target, content, parent);
    }
  };

  return (mode = 'create') => {
    if (mode === 'create') {
      accordion.addEventListener('click', accordionEvent);
    }

    if (mode === 'destroy') {
      accordion.removeEventListener('click', accordionEvent);
    }
  };
}
