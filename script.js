// Envelope gate
const loader = document.getElementById('loader');
const envelope = document.getElementById('envelope');
const envSeal = document.getElementById('envSeal');
const envHint = document.getElementById('envHint');

// Hold the page still until the seal is broken
document.body.classList.add('gate-locked');

// Custom thread cursor
const dot = document.getElementById('threadDot');
const threadPath = document.getElementById('threadPath');
let trail = [];
let mouseX = window.innerWidth/2, mouseY = window.innerHeight/2;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  dot.style.left = mouseX + 'px';
  dot.style.top = mouseY + 'px';
  trail.push({x: mouseX, y: mouseY});
  if (trail.length > 14) trail.shift();
  let d = '';
  trail.forEach((p, i) => { d += (i === 0 ? 'M' : 'L') + p.x + ' ' + p.y + ' '; });
  threadPath.setAttribute('d', d);
});

document.querySelectorAll('a, button, .g-item, .event-chip, .faq-q, .party-card').forEach(el => {
  el.addEventListener('mouseenter', () => dot.style.background = 'var(--gold)');
  el.addEventListener('mouseleave', () => dot.style.background = 'var(--rose)');
});

// Easter egg: click anywhere spawns a small heart
document.addEventListener('click', (e) => {
  if (document.body.classList.contains('gate-locked')) return;
  if (e.target.closest('button, a, input, textarea, select, .g-item, .event-chip, .faq-q')) return;
  const heart = document.createElement('div');
  heart.className = 'egg-heart';
  heart.textContent = '♥';
  heart.style.left = (e.clientX - 8) + 'px';
  heart.style.top = (e.clientY - 8) + 'px';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1600);
});

// Nav scroll state
const navToggle = document.getElementById('navToggle');
const navClose = document.getElementById('navClose');
const mobileMenu = document.getElementById('mobileMenu');
const mobileBackdrop = document.getElementById('mobileBackdrop');
let backdropHideTimer = null;

function openMobileMenu() {
  if (backdropHideTimer) {
    clearTimeout(backdropHideTimer);
    backdropHideTimer = null;
  }
  mobileMenu.classList.add('open');
  mobileBackdrop.hidden = false;
  requestAnimationFrame(() => {
    mobileBackdrop.classList.add('show');
    document.body.classList.add('menu-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    navToggle.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
  });
}

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  mobileBackdrop.classList.remove('show');
  document.body.classList.remove('menu-open');
  mobileMenu.setAttribute('aria-hidden', 'true');
  navToggle.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  backdropHideTimer = window.setTimeout(() => {
    mobileBackdrop.hidden = true;
    backdropHideTimer = null;
  }, 520);
}

function toggleMobileMenu() {
  if (mobileMenu.classList.contains('open')) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
}

navToggle.addEventListener('click', toggleMobileMenu);
navClose.addEventListener('click', closeMobileMenu);
mobileBackdrop.addEventListener('click', closeMobileMenu);
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 900) closeMobileMenu();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMobileMenu();
});

window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 40);
});

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in');
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// Timeline progress line
const timeline = document.getElementById('timeline');
window.addEventListener('scroll', () => {
  if (!timeline) return;
  const rect = timeline.getBoundingClientRect();
  const vh = window.innerHeight;
  const total = rect.height;
  let progress = (vh * 0.75 - rect.top) / total;
  progress = Math.max(0, Math.min(1, progress));
  timeline.style.setProperty('--tl-progress', (progress * 100) + '%');
});

// Countdown timers
function updateCountdowns() {
  document.querySelectorAll('[data-countdown]').forEach(box => {
    const target = new Date(box.getAttribute('data-countdown')).getTime();
    const now = Date.now();
    const diff = target - now;
    const units = box.querySelectorAll('.num');
    if (diff <= 0) {
      units[0].textContent = '0'; units[1].textContent = '0'; units[2].textContent = '0';
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hrs = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    units[0].textContent = days;
    units[1].textContent = hrs;
    units[2].textContent = mins;
  });
}
updateCountdowns();
setInterval(updateCountdowns, 60000);

// RSVP chips
document.querySelectorAll('[data-chip]').forEach(chip => {
  chip.addEventListener('click', () => chip.classList.toggle('active'));
});

function submitRSVP(e) {
  e.preventDefault();
  document.getElementById('rsvpForm').style.display = 'none';
  document.getElementById('rsvpConfirm').classList.add('show');
}

// Guestbook
function submitGuestbook(e) {
  e.preventDefault();
  const name = document.getElementById('gbName').value;
  const msg = document.getElementById('gbMsg').value;
  const wall = document.getElementById('gbWall');
  const note = document.createElement('div');
  note.className = 'gb-note';
  note.innerHTML = `<p>"${msg}"</p><div class="gb-from">— ${name}</div>`;
  wall.prepend(note);
  document.getElementById('gbName').value = '';
  document.getElementById('gbMsg').value = '';
}

// FAQ accordion
function toggleFaq(el) {
  const item = el.parentElement;
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');

function openLightbox(src, caption) {
  if (lightboxImage && src) {
    lightboxImage.src = src;
    lightboxImage.alt = caption || 'Wedding photo';
  }
  if (lightboxCaption) {
    lightboxCaption.textContent = caption || '';
  }
  lightbox.classList.add('open');
}

function closeLightbox() {
  lightbox.classList.remove('open');
  if (lightboxImage) {
    lightboxImage.removeAttribute('src');
    lightboxImage.alt = '';
  }
  if (lightboxCaption) lightboxCaption.textContent = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// Music toggle
const bgAudio = document.getElementById('bgAudio');
bgAudio.volume = 0.45;
let musicOn = false;
let experienceStarted = false;

async function startExperience() {
  if (experienceStarted) return;
  experienceStarted = true;

  // Break the seal and open the flap straight away
  envelope.classList.add('opened');
  envHint.classList.add('gone');

  // Start the music on the same gesture, so autoplay policies allow it
  try {
    bgAudio.muted = false;
    await bgAudio.play();
    musicOn = true;
    document.getElementById('musicToggle').classList.remove('paused');
  } catch (err) {
    try {
      bgAudio.muted = true;
      await bgAudio.play();
      musicOn = true;
      document.getElementById('musicToggle').classList.remove('paused');
      window.setTimeout(() => { bgAudio.muted = false; }, 120);
    } catch (fallbackErr) {
      bgAudio.muted = false;
      musicOn = false;
      document.getElementById('musicToggle').classList.add('paused');
    }
  }

  // Let the letter rise, then lift the whole thing away and hand over to the page
  window.setTimeout(() => envelope.classList.add('lifting'), 1500);
  window.setTimeout(() => {
    loader.classList.add('hide');
    document.body.classList.remove('gate-locked');
  }, 2150);
  window.setTimeout(() => {
    loader.style.display = 'none';
  }, 3300);
}

envSeal.addEventListener('click', startExperience);
envSeal.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    startExperience();
  }
});

function toggleMusic() {
  musicOn = !musicOn;
  document.getElementById('musicToggle').classList.toggle('paused', !musicOn);
  if (musicOn) {
    bgAudio.play().catch(() => {});
  } else {
    bgAudio.pause();
  }
}
