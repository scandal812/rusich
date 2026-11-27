// Сигнатура: выбор услуги меняет фото справа (наведение на ПК, тап на телефоне)
const svcs = [...document.querySelectorAll('.svc')];
const shots = [...document.querySelectorAll('.services__media img')];
const pick = (btn) => {
  svcs.forEach((b) => {
    const on = b === btn;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  shots.forEach((img, i) => img.classList.toggle('is-active', i === Number(btn.dataset.img)));
};
const canHover = window.matchMedia('(hover: hover)').matches;
svcs.forEach((b) => {
  b.addEventListener('click', () => pick(b));
  b.addEventListener('focus', () => pick(b));
  if (canHover) b.addEventListener('pointerenter', () => pick(b));
});

// Появление блоков по мере прокрутки; шаг 50 мс внутри группы
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll('.services__list, .steps, .reviews__list, .contacts__list').forEach((group) => {
  [...group.children].forEach((el, i) => { el.style.setProperty('--d', `${i * 50}ms`); });
});
document.querySelectorAll('.rise').forEach((el) => {
  if (el.closest('.hero, .bar')) return;
  io.observe(el);
});

// Первый экран и шапка появляются сразу, по лестнице задержек из CSS
requestAnimationFrame(() => {
  document.querySelectorAll('.hero .rise, .bar .rise').forEach((el) => el.classList.add('is-in'));
});

// На телефоне липкая кнопка звонка выезжает после первого экрана, там своя кнопка
const callbar = document.querySelector('.callbar');
const onScroll = () => {
  callbar.classList.toggle('is-on', window.scrollY > window.innerHeight * 0.6);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Яндекс Метрика. shortcut: только для демо грузится без согласия; на боевом сайте вызывать loadMetrika() после «Принять» (152-ФЗ)
const loadMetrika = () => {
  if (window.ym) return;
  window.ym = function () { (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = Date.now();
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://mc.yandex.ru/metrika/tag.js?id=114725351';
  document.head.appendChild(s);
  window.ym(114725351, 'init', { ssr: true, webvisor: true, clickmap: true, ecommerce: 'dataLayer', referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true });
};
loadMetrika();

// Cookie: показываем после первого экрана один раз, согласие запоминаем
const cookie = document.querySelector('.cookie');
let agreed = false;
try { agreed = localStorage.getItem('rusich-cookie') === '1'; } catch (e) { /* приватный режим */ }
const showCookie = () => {
  if (agreed || window.scrollY < window.innerHeight * 0.8) return;
  cookie.hidden = false;
  window.removeEventListener('scroll', showCookie);
};
window.addEventListener('scroll', showCookie, { passive: true });
cookie.querySelector('.cookie__ok').addEventListener('click', () => {
  cookie.hidden = true;
  agreed = true;
  try { localStorage.setItem('rusich-cookie', '1'); } catch (e) { /* приватный режим */ }
});
