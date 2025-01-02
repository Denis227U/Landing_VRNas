import { createAccordion } from './accordion.js';

export function chooseUs() {
  createAccordion(
    'choose-us__accordion',
    'choose-us__accordion-item',
    'choose-us__accordion-content',
    'choose-us__accordion-btn',
    'choose-us__accordion-item--active',
  )('create');
}
