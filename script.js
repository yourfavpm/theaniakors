const calmMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Envelope gate
const loader = document.getElementById('loader');
const envelope = document.getElementById('invStage');
const envSeal = document.getElementById('envSeal');
const envHint = document.getElementById('envHint');
const bgAudio = document.getElementById('bgAudio');
const musicButton = document.getElementById('musicToggle');
bgAudio.volume = 0.45;
let experienceStarted = false;
let musicOn = false;

function setMusicState(playing) {
  musicOn = playing;
  musicButton.classList.toggle('paused', !playing);
  musicButton.setAttribute('aria-pressed', String(playing));
  musicButton.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
}

function startExperience() {
  if (experienceStarted) return;
  experienceStarted = true;
  envHint.classList.add('gone');
  try {
    const playback = bgAudio.play();
    if (playback && typeof playback.then === 'function') playback.then(() => setMusicState(true)).catch(() => setMusicState(false));
    else setMusicState(true);
  } catch (error) {
    setMusicState(false);
  }
  if (calmMotion) {
    loader.classList.add('hide');
    document.body.classList.remove('gate-locked');
    window.setTimeout(() => { loader.style.display = 'none'; }, 40);
    return;
  }
  envelope.classList.add('opened');
  window.setTimeout(() => loader.classList.add('parting'), 520);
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
  chip.addEventListener('click', () => {
    const active = chip.classList.toggle('active');
    chip.setAttribute('aria-pressed', String(active));
    const status = document.getElementById('rsvpStatus');
    if (status) status.textContent = '';
    updateSelectedEvents();
  });
});

function updateSelectedEvents() {
  const selected = Array.from(document.querySelectorAll('.event-chip.active'));
  const detail = document.getElementById('selectedEventDetails');
  const copy = {
    'Court Wedding': 'Saturday, March 20, 2027, 9:00 AM, Lagos; venue to be confirmed.',
    'Igba Nkwu': 'Saturday, August 14, 2027, 10:00 AM, Lagos; venue to be confirmed. Igba Nkwu, white wedding and reception follow on the same day.'
  };
  detail.textContent = selected.length ? selected.map(chip => {
    const key = chip.textContent.includes('Court Wedding') ? 'Court Wedding' : 'Igba Nkwu';
    return copy[key];
  }).join(' ') : 'Select only the celebration or celebrations named on your invitation.';
}
function submitRSVP(e) {
  e.preventDefault();
  const status = document.getElementById('rsvpStatus');
  if (!document.querySelector('.event-chip.active')) {
    status.textContent = 'Choose the celebration or celebrations you plan to attend.';
    document.querySelector('[data-chip]').focus();
    return;
  }
  document.getElementById('rsvpSelectedEvents').textContent = 'Selected: ' + Array.from(document.querySelectorAll('.event-chip.active')).map(chip => chip.textContent.trim()).join(' and ');
  document.getElementById('rsvpForm').style.display = 'none';
  document.getElementById('rsvpConfirm').classList.add('show');
}

// Guestbook
function submitGuestbook(e) {
  e.preventDefault();
  const name = document.getElementById('gbName').value;
  const msg = document.getElementById('gbMsg').value;
  const wall = document.getElementById('gbWall');
  const empty = wall.querySelector('.gb-empty');
  if (empty) empty.remove();
  const note = document.createElement('div');
  note.className = 'gb-note';
  const message = document.createElement('p');
  message.textContent = String.fromCharCode(0x201c) + msg + String.fromCharCode(0x201d);
  const byline = document.createElement('div');
  byline.className = 'gb-from';
  byline.textContent = String.fromCharCode(0x2014) + ' ' + name;
  note.append(message, byline);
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
  document.querySelectorAll('.faq-item').forEach(i => {
    i.classList.remove('open');
    const button = i.querySelector('.faq-q');
    if (button) button.setAttribute('aria-expanded', 'false');
  });
  if (!wasOpen) {
    item.classList.add('open');
    el.setAttribute('aria-expanded', 'true');
  }
}

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');

const galleryItems = Array.from(document.querySelectorAll('.g-item'));
let activeGalleryIndex = 0;
let lightboxOpener = null;
function showGalleryItem(index) {
  if (!galleryItems.length) return;
  activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[activeGalleryIndex];
  const image = item.querySelector('img');
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = image.alt;
}
galleryItems.forEach((item, index) => item.addEventListener('click', () => {
  lightboxOpener = item;
  activeGalleryIndex = index;
  showGalleryItem(index);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.querySelector('.lightbox-close').focus();
}));
document.querySelector('.lightbox-prev').addEventListener('click', (event) => { event.stopPropagation(); showGalleryItem(activeGalleryIndex - 1); });
document.querySelector('.lightbox-next').addEventListener('click', (event) => { event.stopPropagation(); showGalleryItem(activeGalleryIndex + 1); });
let slideshowTimer = null;
const slideshowButton = document.querySelector('.lightbox-play');
slideshowButton.addEventListener('click', (event) => {
  event.stopPropagation();
  if (slideshowTimer) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
    slideshowButton.textContent = 'Play slideshow';
    slideshowButton.setAttribute('aria-label', 'Start slideshow');
  } else {
    showGalleryItem(activeGalleryIndex + 1);
    slideshowTimer = window.setInterval(() => showGalleryItem(activeGalleryIndex + 1), 4500);
    slideshowButton.textContent = 'Pause slideshow';
    slideshowButton.setAttribute('aria-label', 'Pause slideshow');
  }
});
function openLightbox(src, caption) {
  if (lightboxImage && src) { lightboxImage.src = src; lightboxImage.alt = caption || 'Wedding photo'; }
  if (lightboxCaption) lightboxCaption.textContent = caption || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  if (lightboxOpener) lightboxOpener.focus();
  if (slideshowTimer) { clearInterval(slideshowTimer); slideshowTimer = null; }
  if (slideshowButton) { slideshowButton.textContent = 'Play slideshow'; slideshowButton.setAttribute('aria-label', 'Start slideshow'); }
  if (lightboxImage) {
    lightboxImage.removeAttribute('src');
    lightboxImage.alt = '';
  }
  if (lightboxCaption) lightboxCaption.textContent = '';
}

document.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('open')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showGalleryItem(activeGalleryIndex - 1);
    if (e.key === 'ArrowRight') showGalleryItem(activeGalleryIndex + 1);
    if (e.key === 'Tab') {
      const controls = Array.from(lightbox.querySelectorAll('button')).filter(button => !button.disabled);
      const first = controls[0], last = controls[controls.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
});

// Music remains user controlled: the seal click or music button starts playback.
function toggleMusic() {
  if (musicOn) {
    bgAudio.pause();
    setMusicState(false);
    return;
  }
  try {
    const playback = bgAudio.play();
    if (playback && typeof playback.then === 'function') playback.then(() => setMusicState(true)).catch(() => setMusicState(false));
    else setMusicState(true);
  } catch (error) {
    setMusicState(false);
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
