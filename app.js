/* =========================================================
   IRTH PLATFORM — app.js
   Handles: screen switching, nav active state,
            nav style per screen, modal open/close,
            vote submit.
   ========================================================= */

/* ── Page → nav style mapping ── */
const PAGE_NAV_DARK = ['hero'];   /* pages where nav sits on dark bg */

/* ── Show a page ── */
function show(pageId) {
  const wrap = document.getElementById('root-wrap');

  /* Hide all pages */
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  /* Show target */
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  /* Update nav pill active state */
  document.querySelectorAll('.nav-pill').forEach(pill => {
    pill.classList.toggle('active', pill.dataset.page === pageId);
  });

  /* Nav style: transparent dark on hero */
  const nav = document.getElementById('nav');
  if (pageId === 'hero') {
    nav.classList.add('nav--hero');
  } else {
    nav.classList.remove('nav--hero');
  }

  /* Scroll wrap (and window) to top */
  wrap.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ── Quiz modal ── */
function openModal(name) {
  const bg = document.getElementById('modal-bg');
  document.getElementById('modal-quiz-name').textContent = name;
  bg.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-bg').style.display = 'none';
  document.body.style.overflow = '';
}

/* Close modal on Escape */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ── Vote submit ── */
function submitVote() {
  const chosen = document.querySelector('input[name="vote"]:checked');
  if (!chosen) {
    alert('يرجى اختيار إجابة أولاً');
    return;
  }
  /* Show thanks, disable form */
  document.getElementById('vote-thanks').style.display = 'block';
  document.querySelectorAll('input[name="vote"]').forEach(r => r.disabled = true);
  const btn = document.querySelector('.vote-submit');
  btn.disabled = true;
  btn.style.opacity = '0.45';
}

/* ── Init ── */
/* Hero is NOT a nav target — clicking "العنوان" goes to about page.
   On first load, show the hero screen. */
(function init() {
  /* Show hero first (not in nav — hero auto-navigates to about on tap) */
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-hero').classList.add('active');

  /* Nav: hero dark style */
  const nav = document.getElementById('nav');
  nav.classList.add('nav--hero');

  /* No pill is active on hero */
  document.querySelectorAll('.nav-pill').forEach(p => p.classList.remove('active'));

  /* Clicking anywhere on the hero navigates to about */
  const heroPage = document.getElementById('page-hero');
  heroPage.addEventListener('click', () => show('about'));
})();