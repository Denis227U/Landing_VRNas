import { createAccordion } from './accordion.js';

function calcMinSpoilerOffset(bodyWidth) {
  return bodyWidth + 20 + 15;
}

export function testimonial() {
  createAccordion(
    'testimonial__clients',
    'testimonial__client',
    'testimonial__client-body',
    'testimonial__client-btn',
    'testimonial__client--active',
    (_, spoiler, item) => {
      const rect = item.getBoundingClientRect();
      const offsetRight = document.documentElement.clientWidth - rect.right;
      const spoilerWidth = spoiler.getBoundingClientRect().width;

      console.log(document.documentElement.clientWidth, rect.right);
      console.log(item, spoiler, spoilerWidth);

      if (offsetRight < calcMinSpoilerOffset(spoilerWidth)) {
        item.style.translate = `-${
          calcMinSpoilerOffset(spoilerWidth) - offsetRight
        }px 0`;
      }
    },
    (_, __, item) => {
      item.style.translate = '0 0';
    },
  )('create');
}
