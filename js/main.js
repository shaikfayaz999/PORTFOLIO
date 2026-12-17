'use strict';
const $ = (q, root = document) => root.querySelector(q);
const $$ = (q, root = document) => Array.from(root.querySelectorAll(q));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('js');

// All primary content and links are HTML. JS adds optional motion and controls.
const reveal = $$('.reveal');
let observer = null;
if ('IntersectionObserver' in window && !motion.matches) {
  observer = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  }, {threshold: 0.05});
  reveal.forEach(el => observer.observe(el));
} else reveal.forEach(el => el.classList.add('visible'));

const nav = $('#nav'), menu = $('.menu-toggle');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  menu.setAttribute('aria-label','Open navigation');
}
menu.addEventListener('click', () => {
  if (menu.getAttribute('aria-expanded') === 'true') closeMenu();
  else {
    nav.classList.add('open');
    menu.setAttribute('aria-expanded','true');
    menu.setAttribute('aria-label','Close navigation');
  }
});
nav.addEventListener('click', e => { if(e.target.closest('a')) closeMenu(); });
document.addEventListener('click', e => {
  if (!e.target.closest('.header') && nav.classList.contains('open')) closeMenu();
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); }
});
matchMedia('(min-width:781px)').addEventListener('change',closeMenu);

let queued = false;
const progress = $('.read-progress');
const contents = $$('.contents-nav a');
const sectionPairs = contents.map(a => [a, document.getElementById(a.hash.slice(1))]);
function updateScroll() {
  let max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + (max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0) + ')';
  let current = null;
  for (const [link, section] of sectionPairs) if(section && section.getBoundingClientRect().top <= 150) current = link;
  if (max > 0 && scrollY > max - 8 && sectionPairs.length) current = sectionPairs[sectionPairs.length - 1][0];
  for (const a of contents) {
    a.classList.toggle('active', a === current);
    if(a === current) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
  queued = false;
}
addEventListener('scroll', () => {
  if (!queued) { queued = true; requestAnimationFrame(updateScroll); }
}, {passive:true});
addEventListener('resize',updateScroll);
updateScroll();

// Explicit, accessible project filters.
const filterButtons = $$('[data-filter]');
const cards = $$('.project-card[data-category]');
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  let count = 0;
  for (const card of cards) {
    const visible = filter === 'all' || card.dataset.category === filter;
    card.hidden = !visible;
    if (visible) { count++; card.classList.add('visible'); }
  }
  const label = $('#filter-status');
  if(label) label.textContent = 'Showing ' + count + (count === 1 ? ' project' : ' projects');
}));

// Enlarge actual project screenshots using a native, keyboard-accessible dialog.
const dialog = $('#image-dialog');
const full = $('#full-image'), caption = $('#image-caption');
let trigger = null;
$$('[data-image]').forEach(button => button.addEventListener('click', () => {
  trigger = button;
  full.src = button.dataset.image;
  full.alt = button.dataset.caption;
  caption.textContent = button.dataset.caption;
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
    document.body.classList.add('dialog-open');
    $('[data-close]',dialog).focus();
  } else {
    window.open(button.dataset.image,'_blank','noopener');
  }
}));
$('[data-close]',dialog).addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  full.removeAttribute('src');
  if (trigger) trigger.focus({preventScroll:true});
});

const copy = $('#copy-email');
if(copy) copy.addEventListener('click', async () => {
  const email = copy.dataset.email, status = $('#copy-status');
  try {
    if(!navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(email);
    status.textContent = 'Email copied.';
  } catch {
    const t = document.createElement('textarea');
    t.value = email; t.readOnly = true;
    t.style.cssText = 'position:fixed;top:0;left:-9999px';
    document.body.append(t); t.select();
    let ok = false; try {ok = document.execCommand('copy');} catch {}
    t.remove(); copy.focus();
    status.textContent = ok ? 'Email copied.' : 'Email: ' + email;
  }
});
$('#year').textContent = new Date().getFullYear();

// Subtle pointer-driven portrait depth, without affecting touch or reduced motion.
const frame = $('.photo-frame'), photoArea = $('.hero-image');
if (frame && photoArea && !motion.matches && matchMedia('(hover:hover) and (pointer:fine)').matches) {
  photoArea.addEventListener('pointermove', e => {
    const r = photoArea.getBoundingClientRect();
    frame.style.setProperty('--tilt-x',(-((e.clientY-r.top)/r.height-.5)*7).toFixed(2)+'deg');
    frame.style.setProperty('--tilt-y',(((e.clientX-r.left)/r.width-.5)*7).toFixed(2)+'deg');
  });
  photoArea.addEventListener('pointerleave', () => {
    frame.style.setProperty('--tilt-x','0deg');
    frame.style.setProperty('--tilt-y','0deg');
  });
}
