/* =============================================================
   HAPPY NEW YEAR 2027 · FOR ISHA
   Clean Vanilla JavaScript
============================================================= */

(function () {
  'use strict';

  const PHOTOS = [
    { id: '01-mirror-hug.jpeg', url: 'public/assets/01-mirror-hug.jpeg', title: 'The Safest Hug', caption: 'Quiet rooms, silly mirror poses, and my favourite place in the world.' },
    { id: '02-pink-dupatta-smile.jpeg', url: 'public/assets/02-pink-dupatta-smile.jpeg', title: 'That Smile', caption: 'The kind of smile that quietly brightens my entire day.' },
    { id: '03-golden-hour-selfie.jpeg', url: 'public/assets/03-golden-hour-selfie.jpeg', title: 'Golden Hour', caption: 'Sunlight always feels a little warmer around you.' },
    { id: '04-cozy-couch-moment.jpeg', url: 'public/assets/04-cozy-couch-moment.jpeg', title: 'Ordinary Magic', caption: 'Doing absolutely nothing with you feels like everything.' },
    { id: '05-shopping-mirror-one.jpeg', url: 'public/assets/05-shopping-mirror-one.jpeg', title: 'Errands Turned Dates', caption: 'Even wandering store aisles becomes a favourite memory.' },
    { id: '06-shopping-mirror-two.jpeg', url: 'public/assets/06-shopping-mirror-two.jpeg', title: 'Never Serious For Long', caption: 'My forever partner in goofy poses and laughter.' },
    { id: '07-palace-arches-poster.jpeg', url: 'public/assets/07-palace-arches-poster.jpeg', title: 'Under the Arches', caption: 'A quiet afternoon I still smile about.' },
    { id: '08-palace-arches-soft.jpeg', url: 'public/assets/08-palace-arches-soft.jpeg', title: 'Walking Through Time', caption: 'Grateful for every step we take side by side.' },
    { id: '09-doorway-scrunch-smile.jpeg', url: 'public/assets/09-doorway-scrunch-smile.jpeg', title: 'The Little Scrunch', caption: 'My absolute favourite expression you make without trying.' },
    { id: '10-doorway-editorial.jpeg', url: 'public/assets/10-doorway-editorial.jpeg', title: 'Late Afternoon Light', caption: 'Warm sun, old wood, and my favourite company.' },
    { id: '11-doorway-golden-light.jpeg', url: 'public/assets/11-doorway-golden-light.jpeg', title: 'Golden Moment', caption: 'If I could bottle a single hour from this year, it would be this one.' },
    { id: '12-doorway-favourite.jpeg', url: 'public/assets/12-doorway-favourite.jpeg', title: 'My Favourite Photo', caption: 'Right here, side by side — where I always want to be.' },
  ];

  const WISHES = [
    { num: '01', title: 'Road trips without a destination', note: 'Windows down, playlists on repeat, and wrong turns that turn into stories.' },
    { num: '02', title: 'Watching sunsets together', note: 'Golden skies and quiet moments where words feel completely optional.' },
    { num: '03', title: 'Exploring new places', note: 'Unfamiliar streets, cozy cafés, and memories stamped across new cities.' },
    { num: '04', title: 'Laughing until it hurts', note: 'Inside jokes nobody else gets and giggles far past midnight.' },
    { num: '05', title: 'Celebrating every little win', note: 'Being the loudest cheerleader for every dream and milestone.' },
    { num: '06', title: 'Holding steady on hard days', note: 'Always showing up for each other, no matter how loud life gets.' },
    { num: '07', title: 'Growing together', note: 'Changing with every season while still choosing each other.' },
    { num: '08', title: 'Making ordinary days special', note: 'Because even a quiet evening with you feels like a gift.' },
  ];

  const DEFAULT_LETTER = `Dear Isha,

Another year is beginning, and I have so many things I could wish for.

More happiness, more peace, more adventures, more beautiful moments.

But somewhere in all those wishes, there's one person I hope stays in every chapter.

You.

I don't know what every tomorrow will look like, but I know I want to experience it with you.

I want the spontaneous trips, the random conversations, the silly arguments, the little surprises, and the quiet moments where doing absolutely nothing feels perfect.

I hope we get to see places we've only dreamed about, achieve things we've worked hard for, and create memories we'll smile about years from now.

I don't need every day to be perfect. I just hope we keep finding reasons to make it beautiful.

Happy New Year, my favourite person.

Here's to us, and to everything waiting for us in 2027.`;

  const CAP_KEY = 'isha-greeting-captions-v1';
  const LETTER_KEY = 'isha-greeting-letter-v1';

  let captions = {};
  try { captions = JSON.parse(localStorage.getItem(CAP_KEY) || '{}'); } catch {}
  const getCap = (p) => captions[p.id] || p.caption;

  /* -----------------------------------------------------------
     SOFT PIANO / CHIME AUDIO (Web Audio API, user-triggered)
  ----------------------------------------------------------- */
  const audio = {
    ctx: null,
    master: null,
    playing: false,
    timer: null,
    idx: 0,
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 392.0],
    ],
    start() {
      if (this.playing) return true;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!this.ctx) {
          this.ctx = new AC();
          this.master = this.ctx.createGain();
          this.master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
          this.master.connect(this.ctx.destination);
        }
        if (this.ctx.state === 'suspended') this.ctx.resume();
        this.master.gain.setTargetAtTime(0.2, this.ctx.currentTime, 0.7);
        this.playing = true;
        this.tick();
        return true;
      } catch {
        return false;
      }
    },
    stop() {
      this.playing = false;
      clearTimeout(this.timer);
      if (this.ctx && this.master) {
        this.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.35);
      }
    },
    toggle() {
      if (this.playing) { this.stop(); return false; }
      return this.start();
    },
    tick() {
      if (!this.playing || !this.ctx || !this.master) return;
      const now = this.ctx.currentTime;
      const chord = this.chords[this.idx % this.chords.length];
      chord.forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + i * 0.22);
        g.gain.setValueAtTime(0.0001, now + i * 0.22);
        g.gain.linearRampToValueAtTime(0.075, now + i * 0.22 + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.22 + 3.2);
        osc.connect(g).connect(this.master);
        osc.start(now + i * 0.22);
        osc.stop(now + i * 0.22 + 3.4);
      });
      this.idx += 1;
      this.timer = setTimeout(() => this.tick(), 3600);
    },
  };

  /* -----------------------------------------------------------
     COVER & AUDIO TOGGLE
  ----------------------------------------------------------- */
  const cover = document.getElementById('card-cover');
  const openCardBtn = document.getElementById('open-card-btn');
  const audioToggle = document.getElementById('audio-toggle');
  const audioDot = document.getElementById('audio-dot');
  const audioLabel = document.getElementById('audio-label');

  function syncAudio(isPlaying) {
    audioDot.classList.toggle('paused', !isPlaying);
    audioLabel.textContent = isPlaying ? 'Music On' : 'Play Music';
  }

  openCardBtn.addEventListener('click', () => {
    const ok = audio.start();
    syncAudio(ok);
    cover.classList.add('closing');
    document.body.classList.remove('cover-open');
    audioToggle.classList.remove('hidden');
    setTimeout(() => cover.classList.add('hidden'), 900);
  });

  audioToggle.addEventListener('click', () => syncAudio(audio.toggle()));

  /* -----------------------------------------------------------
     SCROLL REVEALS
  ----------------------------------------------------------- */
  const revealObs = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('in-view');
    }),
    { threshold: 0.14 }
  );
  function observeReveals() {
    document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));
  }

  /* -----------------------------------------------------------
     RENDER GALLERY & WISHES
  ----------------------------------------------------------- */
  const galleryGrid = document.getElementById('gallery-grid');
  function renderGallery() {
    galleryGrid.innerHTML = PHOTOS.map(
      (p, i) => `
      <button type="button" class="photo-card reveal" data-idx="${i}">
        <img src="${p.url}" alt="${p.title}" loading="lazy" />
        <h3>${p.title}</h3>
        <p>${getCap(p)}</p>
      </button>`
    ).join('');
    observeReveals();
  }
  renderGallery();

  const wishesGrid = document.getElementById('wishes-grid');
  wishesGrid.innerHTML = WISHES.map(
    (w) => `
    <article class="wish-card reveal">
      <span class="wish-num">${w.num}</span>
      <h3>${w.title}</h3>
      <p>${w.note}</p>
    </article>`
  ).join('');
  observeReveals();

  /* -----------------------------------------------------------
     VIDEO CONTROLS
  ----------------------------------------------------------- */
  const video = document.getElementById('memory-video');
  const vPlay = document.getElementById('video-play-btn');
  const vMute = document.getElementById('video-mute-btn');
  vPlay.addEventListener('click', () => {
    if (video.paused) { video.play().catch(() => {}); vPlay.textContent = '❚❚'; }
    else { video.pause(); vPlay.textContent = '▶'; }
  });
  vMute.addEventListener('click', () => {
    video.muted = !video.muted;
    vMute.textContent = video.muted ? '🔇' : '🔊';
  });

  /* -----------------------------------------------------------
     LIGHTBOX WITH EDITABLE CAPTIONS
  ----------------------------------------------------------- */
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbTitle = document.getElementById('lb-title');
  const lbText = document.getElementById('lb-text');
  const lbView = document.getElementById('lb-cap-view');
  const lbEdit = document.getElementById('lb-cap-edit');
  const lbInput = document.getElementById('lb-input');
  let lbIdx = 0;

  function showLb() {
    const p = PHOTOS[lbIdx];
    lbImg.src = p.url;
    lbImg.alt = p.title;
    lbTitle.textContent = p.title;
    lbText.textContent = getCap(p);
    lbView.classList.remove('hidden');
    lbEdit.classList.add('hidden');
  }

  galleryGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.photo-card');
    if (!card) return;
    lbIdx = Number(card.dataset.idx);
    lb.classList.remove('hidden');
    showLb();
  });

  document.getElementById('lb-close').addEventListener('click', () => lb.classList.add('hidden'));
  document.getElementById('lb-prev').addEventListener('click', () => {
    lbIdx = (lbIdx - 1 + PHOTOS.length) % PHOTOS.length;
    showLb();
  });
  document.getElementById('lb-next').addEventListener('click', () => {
    lbIdx = (lbIdx + 1) % PHOTOS.length;
    showLb();
  });
  document.getElementById('lb-edit-btn').addEventListener('click', () => {
    lbInput.value = getCap(PHOTOS[lbIdx]);
    lbView.classList.add('hidden');
    lbEdit.classList.remove('hidden');
    lbInput.focus();
  });
  document.getElementById('lb-save-btn').addEventListener('click', () => {
    const p = PHOTOS[lbIdx];
    const val = lbInput.value.trim() || p.caption;
    captions[p.id] = val;
    try { localStorage.setItem(CAP_KEY, JSON.stringify(captions)); } catch {}
    showLb();
    renderGallery();
  });
  document.addEventListener('keydown', (e) => {
    if (lb.classList.contains('hidden')) return;
    if (document.activeElement === lbInput) return;
    if (e.key === 'Escape') lb.classList.add('hidden');
    if (e.key === 'ArrowRight') { lbIdx = (lbIdx + 1) % PHOTOS.length; showLb(); }
    if (e.key === 'ArrowLeft') { lbIdx = (lbIdx - 1 + PHOTOS.length) % PHOTOS.length; showLb(); }
  });

  /* -----------------------------------------------------------
     ENVELOPE & TYPEWRITER LETTER
  ----------------------------------------------------------- */
  let letterText = localStorage.getItem(LETTER_KEY) || DEFAULT_LETTER;
  let typeTimer = null;

  const envWrap = document.getElementById('envelope-wrap');
  const letterWrap = document.getElementById('letter-wrap');
  const letterBody = document.getElementById('letter-body');
  const letterFoot = document.getElementById('letter-foot');
  const skipBtn = document.getElementById('skip-type-btn');
  const editBtn = document.getElementById('edit-letter-btn');
  const readDiv = document.getElementById('letter-read');
  const editDiv = document.getElementById('letter-edit');
  const textarea = document.getElementById('letter-textarea');

  function startTyping() {
    clearInterval(typeTimer);
    let i = 0;
    letterBody.textContent = '';
    letterFoot.classList.add('hidden');
    skipBtn.classList.remove('hidden');
    typeTimer = setInterval(() => {
      i += 2;
      if (i >= letterText.length) {
        letterBody.textContent = letterText;
        clearInterval(typeTimer);
        skipBtn.classList.add('hidden');
        letterFoot.classList.remove('hidden');
      } else {
        letterBody.textContent = letterText.slice(0, i);
      }
    }, 24);
  }

  document.getElementById('open-envelope-btn').addEventListener('click', () => {
    envWrap.classList.add('hidden');
    letterWrap.classList.remove('hidden');
    startTyping();
  });
  skipBtn.addEventListener('click', () => {
    clearInterval(typeTimer);
    letterBody.textContent = letterText;
    skipBtn.classList.add('hidden');
    letterFoot.classList.remove('hidden');
  });
  document.getElementById('seal-btn').addEventListener('click', () => {
    clearInterval(typeTimer);
    letterWrap.classList.add('hidden');
    envWrap.classList.remove('hidden');
  });
  editBtn.addEventListener('click', () => {
    const opening = editDiv.classList.contains('hidden');
    if (opening) {
      clearInterval(typeTimer);
      textarea.value = letterText;
      readDiv.classList.add('hidden');
      editDiv.classList.remove('hidden');
      skipBtn.classList.add('hidden');
      editBtn.textContent = 'Cancel';
    } else {
      readDiv.classList.remove('hidden');
      editDiv.classList.add('hidden');
      editBtn.textContent = 'Edit Note';
    }
  });
  document.getElementById('save-letter-btn').addEventListener('click', () => {
    letterText = textarea.value.trim() || DEFAULT_LETTER;
    try { localStorage.setItem(LETTER_KEY, letterText); } catch {}
    letterBody.textContent = letterText;
    readDiv.classList.remove('hidden');
    editDiv.classList.add('hidden');
    editBtn.textContent = 'Edit Note';
    letterFoot.classList.remove('hidden');
  });
  document.getElementById('reset-letter-btn').addEventListener('click', () => {
    letterText = DEFAULT_LETTER;
    textarea.value = DEFAULT_LETTER;
    try { localStorage.removeItem(LETTER_KEY); } catch {}
  });

  /* -----------------------------------------------------------
     SOFT SPARKLES (COVER) & CONFETTI CELEBRATION (2027)
  ----------------------------------------------------------- */
  function startSparkles(canvasId) {
    const c = document.getElementById(canvasId);
    if (!c) return;
    const ctx = c.getContext('2d');
    let w = 0, h = 0;
    const resize = () => {
      const p = c.parentElement;
      w = p ? p.clientWidth : window.innerWidth;
      h = p ? p.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const dots = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.5 + Math.random() * 2.5,
      vy: 0.18 + Math.random() * 0.25,
      a: 0.25 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
    }));

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.y -= d.vy;
        if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
        ctx.fillStyle = `rgba(184, 147, 82, ${d.a * (0.65 + 0.35 * Math.sin(t * 0.002 + d.phase))})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }
  startSparkles('cover-sparkles');

  const confCanvas = document.getElementById('confetti-canvas');
  const confCtx = confCanvas.getContext('2d');
  let cw = 0, ch = 0, confs = [];
  const CONF_COLORS = ['#B89352', '#E5C58E', '#C97F8A', '#F4D5D9', '#D9B675'];

  function resizeConf() {
    cw = confCanvas.parentElement.clientWidth;
    ch = confCanvas.parentElement.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    confCanvas.width = cw * dpr;
    confCanvas.height = ch * dpr;
    confCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeConf();
  window.addEventListener('resize', resizeConf);

  function burstConfetti(count = 65) {
    for (let i = 0; i < count; i++) {
      confs.push({
        x: cw / 2 + (Math.random() - 0.5) * cw * 0.5,
        y: ch * 0.55,
        vx: (Math.random() - 0.5) * 6,
        vy: -3 - Math.random() * 5,
        size: 4 + Math.random() * 5,
        color: CONF_COLORS[Math.floor(Math.random() * CONF_COLORS.length)],
        alpha: 1,
        rot: Math.random() * Math.PI,
      });
    }
  }
  function drawConf() {
    confCtx.clearRect(0, 0, cw, ch);
    for (let i = confs.length - 1; i >= 0; i--) {
      const p = confs[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.12;
      p.rot += 0.08;
      p.alpha -= 0.011;
      if (p.alpha <= 0) { confs.splice(i, 1); continue; }
      confCtx.save();
      confCtx.translate(p.x, p.y);
      confCtx.rotate(p.rot);
      confCtx.globalAlpha = p.alpha;
      confCtx.fillStyle = p.color;
      confCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      confCtx.restore();
    }
    requestAnimationFrame(drawConf);
  }
  drawConf();

  document.getElementById('sparkle-btn').addEventListener('click', () => burstConfetti(80));
  const cheersObs = new IntersectionObserver(
    ([entry]) => { if (entry.isIntersecting && confs.length < 5) burstConfetti(48); },
    { threshold: 0.45 }
  );
  cheersObs.observe(document.getElementById('cheers'));

  /* -----------------------------------------------------------
     FINAL QUESTION HEARTS
  ----------------------------------------------------------- */
  const heartsLayer = document.getElementById('hearts-layer');
  const answerMsg = document.getElementById('answer-msg');

  document.querySelectorAll('.answer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isYes = btn.dataset.choice === 'yes';
      answerMsg.textContent = isYes
        ? 'Seat reserved. Forever sounds just right with you, Isha.'
        : 'That just made my entire 2027. Here is to us, always.';
      answerMsg.classList.remove('hidden');

      heartsLayer.innerHTML = '';
      for (let i = 0; i < 20; i++) {
        const h = document.createElement('span');
        h.className = 'float-heart';
        h.textContent = i % 2 === 0 ? '❤️' : '🤍';
        h.style.left = `${10 + Math.random() * 80}%`;
        h.style.animationDelay = `${Math.random() * 0.5}s`;
        h.style.fontSize = `${1 + Math.random() * 0.9}rem`;
        heartsLayer.appendChild(h);
      }
    });
  });

  /* -----------------------------------------------------------
     REPLAY
  ----------------------------------------------------------- */
  document.getElementById('replay-btn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    cover.classList.remove('hidden', 'closing');
    document.body.classList.add('cover-open');
    audioToggle.classList.add('hidden');
  });
})();
