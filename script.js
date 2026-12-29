const calmMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Envelope gate
const loader = document.getElementById('loader');
const envelope = document.getElementById('invStage');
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
      markTick(units[0], '0'); markTick(units[1], '0'); markTick(units[2], '0');
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hrs = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    markTick(units[0], String(days));
    markTick(units[1], String(hrs));
    markTick(units[2], String(mins));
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
  note.classList.add('just-added');
  note.style.setProperty('--i', 0);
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
  window.setTimeout(() => loader.classList.add('parting'), 520);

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
  window.setTimeout(() => {
    loader.classList.add('hide');
    document.body.classList.remove('gate-locked');
  }, 2000);
  window.setTimeout(() => {
    loader.style.display = 'none';
    sowPetals();
  }, 3200);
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


/* =========================================================
   MOTION
   Scroll progress, nav behaviour, word reveals, staggered
   children, drifting petals and countdown ticks.
   All of it checks prefers-reduced-motion first.
   ========================================================= */

/* --- Scroll progress bar --- */
const progress = document.createElement('div');
progress.className = 'scroll-progress';
document.body.appendChild(progress);

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  progress.style.width = pct + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

/* --- Nav hides going down, comes back going up --- */
const navEl = document.getElementById('nav');
let lastY = window.scrollY;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 260 && y > lastY + 6) {
    navEl.classList.add('nav-hidden');
  } else if (y < lastY - 6) {
    navEl.classList.remove('nav-hidden');
  }
  lastY = y;
}, { passive: true });

/* --- Split section headings into words so they arrive in sequence --- */
document.querySelectorAll('section h2').forEach(h => {
  const words = h.textContent.trim().split(/\s+/);
  h.textContent = '';
  words.forEach((word, i) => {
    const span = document.createElement('span');
    span.className = 'word';
    span.style.setProperty('--w', i);
    span.textContent = word;
    h.appendChild(span);
    if (i < words.length - 1) h.appendChild(document.createTextNode(' '));
  });
});

/* --- Mark up containers whose children should arrive one by one --- */
const staggerTargets = ['.party-list', '.gallery-grid', '.registry-cards', '.gb-wall', '.act-schedule'];
staggerTargets.forEach(sel => {
  document.querySelectorAll(sel).forEach(box => {
    box.classList.add('stagger');
    Array.from(box.children).forEach((child, i) => child.style.setProperty('--i', i));
  });
});

/* One observer drives both the word reveals and the staggered groups */
const motionIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      motionIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('section h2, .stagger').forEach(el => motionIO.observe(el));

/* --- Petals drifting down the page --- */
function sowPetals() {
  if (calmMotion) return;
  if (window.innerWidth < 760) return;

  const field = document.createElement('div');
  field.className = 'petal-field';
  document.body.appendChild(field);

  const count = 12;
  for (let i = 0; i < count; i++) {
    const petal = document.createElement('div');
    const isRose = i % 5 === 0;
    petal.className = isRose ? 'petal rose' : 'petal';

    const size = isRose ? 16 + Math.random() * 10 : 13 + Math.random() * 12;
    petal.style.width = size + 'px';
    petal.style.height = size + 'px';
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.animationDuration = (20 + Math.random() * 22) + 's';
    petal.style.animationDelay = (-Math.random() * 34) + 's';
    petal.style.setProperty('--peak', (0.18 + Math.random() * 0.2).toFixed(2));

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', isRose ? '0 0 64 64' : '0 0 27 20');
    svg.setAttribute('aria-hidden', 'true');
    if (isRose) {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'bot-petal');
      [0, 72, 144, 216, 288].forEach(angle => {
        const el = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
        el.setAttribute('cx', '32');
        el.setAttribute('cy', '16');
        el.setAttribute('rx', '7.5');
        el.setAttribute('ry', '13');
        if (angle) el.setAttribute('transform', `rotate(${angle} 32 32)`);
        g.appendChild(el);
      });
      svg.appendChild(g);
    } else {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'bot-leaf');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M0 10 C7 0 20 0 27 10 C20 20 7 20 0 10 Z');
      g.appendChild(path);
      svg.appendChild(g);
    }
    petal.appendChild(svg);
    field.appendChild(petal);
  }
}

/* --- Countdown digits tick when the number actually changes --- */
function markTick(el, value) {
  if (el.textContent === value) return;
  el.textContent = value;
  if (calmMotion) return;
  el.classList.remove('tick');
  void el.offsetWidth;
  el.classList.add('tick');
}

/* --- Copy a palette code to the clipboard --- */
document.querySelectorAll('.swatch').forEach(swatch => {
  swatch.addEventListener('click', async () => {
    const hex = swatch.getAttribute('data-hex');
    try {
      await navigator.clipboard.writeText(hex);
    } catch (err) {
      // Older browsers, and pages opened straight from the file system
      const field = document.createElement('textarea');
      field.value = hex;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      try { document.execCommand('copy'); } catch (fallbackErr) { /* nothing more to try */ }
      field.remove();
    }
    document.querySelectorAll('.swatch.copied').forEach(s => s.classList.remove('copied'));
    swatch.classList.add('copied');
    window.setTimeout(() => swatch.classList.remove('copied'), 1800);
  });
});

/* The palette swatches arrive one by one like the other lists */
document.querySelectorAll('.swatch-grid, .day-palettes').forEach(box => {
  box.classList.add('stagger');
  Array.from(box.children).forEach((child, i) => child.style.setProperty('--i', i));
  motionIO.observe(box);
});
