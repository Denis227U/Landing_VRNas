import { checkResize } from '../utils/checkResize.js';

function partnersZoom() {
  const wrapper = document.querySelector('.partners__block');
  const items = document.querySelectorAll('.partners__item');

  const open = (item) => {
    closeAll();
    item.classList.add('partners__item--active');
  };

  const close = (item) => {
    item.classList.remove('partners__item--active');
  };

  const closeAll = () => {
    items.forEach((elem) => {
      close(elem);
    });
  };

  function zoomEvent(e) {
    if (e.target.closest('.partners__item')) {
      const partner = e.target.closest('.partners__item');

      partner.classList.contains('partners__item--active')
        ? close(partner)
        : open(partner);
    }
  }

  return (mode = 'create') => {
    if (mode === 'create') {
      wrapper.addEventListener('click', zoomEvent);
    }

    if (mode === 'destroy') {
      wrapper.removeEventListener('click', zoomEvent);
    }
  };
}

export function partners() {
  const zoom = partnersZoom();

  checkResize((isMObile) => {
    if (isMObile) {
      console.log(isMObile);
      zoom('create');
    } else {
      console.log(isMObile);
      zoom('destroy');
    }
  });
}
