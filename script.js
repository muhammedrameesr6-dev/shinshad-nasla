// ============================================================
// FALLING FLOWERS â€” SVG petals drift from top to bottom
// ============================================================
(function () {
  const field = document.getElementById('flowerField');
  if (!field) return;

  // Colour palette matching the dark crimson theme
  const colours = [
    '#C8393A', '#9a1a20', '#F5EBE6',
    '#C4909A', '#e05050', '#7a0e14',
    '#F0E4E0', '#A84350'
  ];

  // Four SVG flower shapes (as inline SVG strings)
  const shapes = [
    // 5-petal rounded flower
    (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40" fill="${c}" opacity="0.65" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="20" cy="8"  rx="5" ry="9" transform="rotate(0   20 20)"/>
      <ellipse cx="20" cy="8"  rx="5" ry="9" transform="rotate(72  20 20)"/>
      <ellipse cx="20" cy="8"  rx="5" ry="9" transform="rotate(144 20 20)"/>
      <ellipse cx="20" cy="8"  rx="5" ry="9" transform="rotate(216 20 20)"/>
      <ellipse cx="20" cy="8"  rx="5" ry="9" transform="rotate(288 20 20)"/>
      <circle  cx="20" cy="20" r="5" fill="${c}" opacity="0.8"/>
    </svg>`,

    // 6-petal daisy
    (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40" fill="${c}" opacity="0.6" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="20" cy="7"  rx="4" ry="8" transform="rotate(0   20 20)"/>
      <ellipse cx="20" cy="7"  rx="4" ry="8" transform="rotate(60  20 20)"/>
      <ellipse cx="20" cy="7"  rx="4" ry="8" transform="rotate(120 20 20)"/>
      <ellipse cx="20" cy="7"  rx="4" ry="8" transform="rotate(180 20 20)"/>
      <ellipse cx="20" cy="7"  rx="4" ry="8" transform="rotate(240 20 20)"/>
      <ellipse cx="20" cy="7"  rx="4" ry="8" transform="rotate(300 20 20)"/>
      <circle  cx="20" cy="20" r="4.5" fill="${c}" opacity="0.8"/>
    </svg>`,

    // Single petal / leaf shape
    (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40" fill="${c}" opacity="0.55" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 4 C 28 12, 28 28, 20 36 C 12 28, 12 12, 20 4 Z"/>
    </svg>`,

    // 4-petal sakura style
    (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40" fill="${c}" opacity="0.6" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="20" cy="8"  rx="5.5" ry="10" transform="rotate(0   20 20)"/>
      <ellipse cx="20" cy="8"  rx="5.5" ry="10" transform="rotate(90  20 20)"/>
      <ellipse cx="20" cy="8"  rx="5.5" ry="10" transform="rotate(180 20 20)"/>
      <ellipse cx="20" cy="8"  rx="5.5" ry="10" transform="rotate(270 20 20)"/>
      <circle  cx="20" cy="20" r="4" fill="${c}" opacity="0.75"/>
    </svg>`,
  ];

  const TOTAL = 10;  // number of flowers in the pool
  const rnd = (a, b) => Math.random() * (b - a) + a;
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  for (let i = 0; i < TOTAL; i++) {
    const el = document.createElement('div');
    el.className = 'flower';

    const size = rnd(14, 32);                   // px
    const colour = pick(colours);
    const shapeIdx = Math.floor(rnd(0, shapes.length));
    const duration = rnd(7, 18);                    // fall speed (s)
    const spinSpeed = rnd(4, 14);                    // rotation speed (s)
    const delay = rnd(-duration, 0);             // stagger so they're already mid-air
    const leftPct = rnd(0, 100);                   // horizontal start
    const drift = `${rnd(-80, 80)}px`;           // horizontal wander during fall

    el.style.cssText = `
      left: ${leftPct}%;
      --drift: ${drift};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;

    el.innerHTML = shapes[shapeIdx](colour, Math.round(size));

    // Apply spin speed to the inner svg
    const svg = el.querySelector('svg');
    if (svg) {
      svg.style.animationDuration = `${spinSpeed}s`;
    }

    field.appendChild(el);
  }
})();


const NIKAH_DATE = new Date('2026-12-27T11:30:00+05:30').getTime();

const cdDays = document.getElementById('cd-days');
const cdHours = document.getElementById('cd-hours');
const cdMins = document.getElementById('cd-mins');
const cdSecs = document.getElementById('cd-secs');

function pad(n) { return String(n).padStart(2, '0'); }

function updateCountdown() {
  const now = Date.now();
  let diff = NIKAH_DATE - now;

  if (diff <= 0) {
    cdDays.textContent = '00';
    cdHours.textContent = '00';
    cdMins.textContent = '00';
    cdSecs.textContent = '00';
    return;
  }

  const days = Math.floor(diff / 86400000); diff -= days * 86400000;
  const hours = Math.floor(diff / 3600000); diff -= hours * 3600000;
  const mins = Math.floor(diff / 60000); diff -= mins * 60000;
  const secs = Math.floor(diff / 1000);

  cdDays.textContent = pad(days);
  cdHours.textContent = pad(hours);
  cdMins.textContent = pad(mins);
  cdSecs.textContent = pad(secs);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ============================================================
// SPLASH SCREEN â€” dismiss on "Open Invitation" click + autoplay music
// ============================================================
const splashOverlay = document.getElementById('splashOverlay');
const openInvitationBtn = document.getElementById('openInvitationBtn');
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
const musicRing = document.getElementById('musicRing');
const iconOn = musicBtn.querySelector('.music-icon--on');
const iconOff = musicBtn.querySelector('.music-icon--off');

const YT_VIDEO_ID = 'wv5javw-3Mc';
let ytPlayer = null;
let ytReady = false;
let wantMusicPlay = false;

window.onYouTubeIframeAPIReady = function () {
  if (typeof YT === 'undefined' || !YT.Player) return;
  ytPlayer = new YT.Player('ytMusicPlayer', {
    height: '1',
    width: '1',
    videoId: YT_VIDEO_ID,
    playerVars: {
      autoplay: 0,
      controls: 0,
      loop: 1,
      playlist: YT_VIDEO_ID,
      playsinline: 1
    },
    events: {
      onReady: function (event) {
        ytReady = true;
        event.target.setVolume(55);
        if (wantMusicPlay) {
          event.target.playVideo();
        }
      },
      onStateChange: function (event) {
        if (event.data === YT.PlayerState.PLAYING) {
          syncMusicBtn(true);
        } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
          syncMusicBtn(false);
        }
      }
    }
  });
};

// Update button appearance to match actual playing state
function syncMusicBtn(playing) {
  if (playing) {
    iconOn.style.display = '';
    iconOff.style.display = 'none';
    musicBtn.setAttribute('aria-label', 'Pause music');
    musicRing.classList.add('spinning');
  } else {
    iconOn.style.display = 'none';
    iconOff.style.display = '';
    musicBtn.setAttribute('aria-label', 'Play music');
    musicRing.classList.remove('spinning');
  }
}

function isMusicPlaying() {
  if (ytReady && ytPlayer && typeof ytPlayer.getPlayerState === 'function') {
    return ytPlayer.getPlayerState() === YT.PlayerState.PLAYING;
  }
  return !bgMusic.paused;
}

function playMusic() {
  wantMusicPlay = true;
  if (ytReady && ytPlayer && typeof ytPlayer.playVideo === 'function') {
    ytPlayer.setVolume(55);
    ytPlayer.playVideo();
    syncMusicBtn(true);
    return;
  }
  bgMusic.volume = 0.55;
  bgMusic.play().then(() => {
    syncMusicBtn(true);
  }).catch(() => {
    syncMusicBtn(false);
  });
}

function pauseMusic() {
  wantMusicPlay = false;
  if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
    ytPlayer.pauseVideo();
  }
  if (!bgMusic.paused) {
    bgMusic.pause();
  }
  syncMusicBtn(false);
}

// Attempt autoplay when user clicks "Open Invitation"
openInvitationBtn.addEventListener('click', () => {
  splashOverlay.classList.add('hidden');
  splashOverlay.addEventListener('transitionend', () => {
    splashOverlay.remove();
  }, { once: true });

  // Make the floating music toggle button visible
  musicBtn.classList.add('visible');

  playMusic();
});

// Toggle play / pause via floating button
musicBtn.addEventListener('click', () => {
  if (isMusicPlaying()) {
    pauseMusic();
  } else {
    playMusic();
  }
});

// Keep button in sync if fallback audio changes state
bgMusic.addEventListener('pause', () => {
  if (!ytReady) syncMusicBtn(false);
});
bgMusic.addEventListener('play', () => {
  if (!ytReady) syncMusicBtn(true);
});

// ============================================================
// REVEAL ON SCROLL
// ============================================================
const revealTargets = document.querySelectorAll(
  '.occasion-card, .family-card, .countdown-grid, .venue-card, .rsvp-card, .section-title, .section-eyebrow, .invite-note p, .couples-img-container, .wish-card'
);

revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(el => observer.observe(el));

// ============================================================
// RSVP & WISHES VIA WHATSAPP
// ============================================================

const RSVP_WHATSAPP_NUMBER = '917736497388';

// Attendance Radio Button Toggle (Hides guest count dropdown when declining)
function toggleGuestCount(show) {
  const guestGroup = document.getElementById('guestCountGroup');
  if (guestGroup) {
    guestGroup.style.display = show ? 'flex' : 'none';
  }
}

// Form Submission Handler — opens WhatsApp with formatted RSVP & wishes
function submitRsvpForm(e) {
  if (e && e.preventDefault) e.preventDefault();

  const nameInput = document.getElementById('rsvpName');
  const msgInput  = document.getElementById('rsvpMessage');
  const guestsEl  = document.getElementById('rsvpGuests');
  const attendEl  = document.querySelector('input[name="rsvpAttend"]:checked');

  const name = nameInput ? nameInput.value.trim() : '';
  const attendance = attendEl ? attendEl.value : 'Joyfully Accept';
  const isDecline = attendance === 'Regretfully Decline';
  const guests = isDecline ? '0 Persons' : (guestsEl ? guestsEl.value : '1 Person');
  const message = msgInput ? msgInput.value.trim() : '';

  if (!name) {
    if (nameInput) {
      nameInput.focus();
      nameInput.style.borderColor = 'var(--gold)';
      nameInput.style.boxShadow = '0 0 0 3px rgba(200,57,58,0.25)';
      setTimeout(() => {
        nameInput.style.borderColor = '';
        nameInput.style.boxShadow = '';
      }, 2200);
    }
    return;
  }

  const lines = [
    '*Wedding RSVP — Shinshad & Nasla*',
    `Name: ${name}`,
    `Attendance: ${attendance}`,
    ...(isDecline ? [] : [`Guests: ${guests}`]),
    ...(message ? [`Wishes: ${message}`] : [])
  ];

  const waUrl = `https://wa.me/${RSVP_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(waUrl, '_blank', 'noopener');

  const form = document.getElementById('rsvpForm');
  const successBox = document.getElementById('rsvpSuccessBox');
  if (form) form.hidden = true;
  if (successBox) successBox.hidden = false;
}

// Reset form for another response
function resetRsvpForm() {
  const form = document.getElementById('rsvpForm');
  const successBox = document.getElementById('rsvpSuccessBox');
  if (form) {
    form.reset();
    form.hidden = false;
  }
  if (successBox) {
    successBox.hidden = true;
  }
  toggleGuestCount(true);
}


