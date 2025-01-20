export function createAccordion(
  accordionClass,
  itemClass,
  contentClass,
  itemButtonClass,
  itemActiveClass,
  openCb,
  closeCb,
) {
  const accordion = document.querySelector(`.${accordionClass}`);
  const accordionItems = document.querySelectorAll(`.${itemClass}`);

  accordionItems.forEach((elem) => {
    if (elem.classList.contains(itemActiveClass)) {
      const collapseContent = elem.querySelector(`.${contentClass}`);

      collapseContent.style.height = collapseContent.scrollHeight + 'px';
    }
  });

  const open = (button, dropDown, item) => {
    closeAllDrops(button, dropDown);
    if (!openCb) {
      dropDown.style.height = dropDown.scrollHeight + 'px';
    } else {
      openCb(button, dropDown, item);
    }
    item.classList.add(itemActiveClass);
    button.setAttribute('aria-expanded', 'true');
  };

  const close = (button, dropDown, item) => {
    if (!closeCb) {
      dropDown.style.height = '';
    } else {
      closeCb(button, dropDown, item);
    }
    item.classList.remove(itemActiveClass);
    button.setAttribute('aria-expanded', 'false');
  };

  const closeAllDrops = (button, dropDown) => {
    accordionItems.forEach((elem) => {
      const elemBtn = elem.querySelector(`.${itemButtonClass}`);
      const elemDropdown = elem.querySelector(`.${contentClass}`);

      if (elemBtn !== button && elemDropdown !== dropDown) {
        const collapseContent = elem.querySelector(`.${contentClass}`);

        close(elemBtn, collapseContent, elem);
        elemBtn.setAttribute('aria-expanded', 'false');
      }
    });
  };

  const accordionEvent = (event) => {
    const target = event.target;

    if (target.closest(`.${itemButtonClass}`)) {
      const parent = target.closest(`.${itemClass}`);
      const content = parent.querySelector(`.${contentClass}`);

      parent.classList.contains(itemActiveClass)
        ? close(target.closest(`.${itemButtonClass}`), content, parent)
        : open(target.closest(`.${itemButtonClass}`), content, parent);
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
