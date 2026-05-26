
// ── Waveform ──
const wf = document.getElementById('waveform');
const hs = [14,22,35,18,40,26,32,16,38,24,28,12,36,20,42,17,30,25,39,15,33,22,37,19,44,16,31,23,40,18,34,21,38,14,27,36,20,43,17,32,26,39,15,29,22,41,18,35,24,28];
hs.forEach(h => {
  const b = document.createElement('div');
  b.className = 'wbar';
  b.style.height = h + 'px';
  wf.appendChild(b);
});
const bars = Array.from(document.querySelectorAll('.wbar'));

// ── Audio ──
const aud = document.getElementById('aud');
const playIco = document.getElementById('playIco');
const pauseIco = document.getElementById('pauseIco');
const pfill = document.getElementById('pfill');
const ctime = document.getElementById('ctime');
const dtime = document.getElementById('dtime');

function fmt(s) {
  if (!isFinite(s) || isNaN(s)) return '--:--';
  return Math.floor(s/60) + ':' + String(Math.floor(s % 60)).padStart(2,'0');
}

aud.addEventListener('loadedmetadata', () => { dtime.textContent = fmt(aud.duration); });

aud.addEventListener('timeupdate', () => {
  if (!aud.duration) return;
  const pct = aud.currentTime / aud.duration;
  pfill.style.width = (pct * 100) + '%';
  ctime.textContent = fmt(aud.currentTime);
  const idx = Math.floor(pct * bars.length);
  bars.forEach((b, i) => b.classList.toggle('played', i <= idx && pct > 0));
});

aud.addEventListener('ended', () => {
  playIco.style.display = ''; pauseIco.style.display = 'none';
  bars.forEach(b => b.classList.remove('played'));
  pfill.style.width = '0%'; ctime.textContent = '0:00';
});

function togglePlay() {
  if (aud.paused) {
    aud.play();
    playIco.style.display = 'none'; pauseIco.style.display = '';
  } else {
    aud.pause();
    playIco.style.display = ''; pauseIco.style.display = 'none';
  }
}

function trackSeek(e) {
  if (!aud.duration) return;
  const r = e.currentTarget.getBoundingClientRect();
  aud.currentTime = ((e.clientX - r.left) / r.width) * aud.duration;
}

function waveSeek(e) {
  if (!aud.duration) return;
  const r = wf.getBoundingClientRect();
  aud.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * aud.duration;
}

// ── Scroll reveal ──
const obs = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
