export function checkResize(cb, breakpoint = '768px') {
  const widthMediaQuery = window.matchMedia(`(max-width: ${breakpoint})`);

  window.addEventListener('DOMContentLoaded', function () {
    cb(widthMediaQuery.matches);
  });

  widthMediaQuery.addEventListener('change', function (event) {
    cb(event.matches);
  });
}
