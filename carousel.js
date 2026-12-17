'use strict';

const carousel = document.querySelector('[data-variant]');
const variant = carousel.dataset.variant;
const slides = [...carousel.querySelectorAll('.slide')];
const buttons = [...carousel.querySelectorAll('.pagination button')];
const rotation = document.getElementById('rotation');
const seconds = Number(new URLSearchParams(location.search).get('interval'));
const delay = Number.isFinite(seconds) && seconds > 0 && seconds <= 2147483.647
  ? Math.max(1, Math.round(seconds * 1000)) : 4000;
let current = 0;
let timer;

function show(next) {
  if (next === current) return;
  slides[current].hidden = true;
  slides[next].hidden = false;
  buttons[current].classList.remove('is-current');
  buttons[next].classList.add('is-current');
  if (variant === 'A') buttons[current].removeAttribute('aria-current');
  if (variant === 'B') buttons[current].setAttribute('aria-current', 'false');
  if (variant !== 'C') buttons[next].setAttribute('aria-current', 'true');
  current = next;
}

function start() {
  timer = window.setInterval(() => show((current + 1) % slides.length), delay);
}

buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    show(index);
    if (timer !== undefined) {
      clearInterval(timer);
      start();
    }
  });
});

rotation.addEventListener('click', () => {
  if (timer === undefined) {
    start();
    rotation.textContent = 'Pause rotation';
  } else {
    clearInterval(timer);
    timer = undefined;
    rotation.textContent = 'Start rotation';
  }
});

start();
