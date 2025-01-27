import Swiper from 'swiper';
import { Autoplay, Pagination, Keyboard } from 'swiper/modules';

export function articlesCorousel() {
  const articlesSwiper = new Swiper('.our-articles__corousel', {
    modules: [Autoplay, Pagination, Keyboard],
    grabCursor: true,
    speed: 700,
    spaceBetween: 15,
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.our-articles__corousel-pagination',
      clickable: true,
      renderBullet: function (index, className) {
        return `<span data-index="${index}" class="${className}" tabindex="0"></span>`;
      },
    },
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
    a11y: {
      containerMessage: 'Corousel of popular articles',
      containerRoleDescriptionMessage: 'Slider Container',
      paginationBulletMessage: 'Button to jump to slide {{index}}',
      slideLabelMessage: 'Slide {{index}} of {{slidesLength}}',
      slideRole: 'group',
      itemRoleDescriptionMessage: 'Slide group',
    },
  });
}
