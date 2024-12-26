export function toggleAttribute(el, name, values = { true: '', false: '' }) {
  const isTrue = el.getAttribute(name) === values.true;

  if (isTrue) {
    el.setAttribute(name, values.false);
  } else {
    el.setAttribute(name, values.true);
  }
}
