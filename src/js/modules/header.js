export function scrollHeader() {
  const header = document.querySelector('.header');

  document.addEventListener('scroll', function () {
    if (window.scrollY > 0) {
      header.classList.add('header--scroll');
    } else {
      header.classList.remove('header--scroll');
    }
  });
}
