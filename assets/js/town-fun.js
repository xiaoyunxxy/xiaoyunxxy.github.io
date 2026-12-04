// Town decorations: beach circus by day, campfire gathering by night (runs after town.js)
(() => {
  'use strict';
  const town = document.getElementById('town'), map = document.getElementById('town-map');
  if (!town || !map) return;
  const NS = 'http://www.w3.org/2000/svg';
  const G = (x, y) => [480 + .63 * x - .53 * y, 140 + .26 * x + .31 * y];
  let seed = 11; const rnd = () => ((seed = seed * 16807 % 2147483647) / 2147483647);
  const at = ([x, y]) => `translate(${x.toFixed(1)} ${y.toFixed(1)})`;

  // A little person; hat='bucket' is Xiaoyun's woven hat.
  function person({shirt = '#4b7bd0', skin = '#f2cfae', hat = '', pose = 'sit', flip = false} = {}) {
    let s = `<g transform="scale(${flip ? -1 : 1} 1)">`;
    s += pose === 'sit'
      ? `<path d="M-3 0h8M-3 0v-3h4" stroke="#3b4256" stroke-width="2.6" stroke-linecap="round" fill="none"/>`
      : `<path d="M-2 0v-7M2 0v-7" stroke="#3b4256" stroke-width="2.4" stroke-linecap="round"/>`;
    s += `<rect x="-4" y="${pose === 'sit' ? -12 : -15}" width="8" height="10" rx="3.5" fill="${shirt}"/>`;
    const hy = pose === 'sit' ? -16 : -19;
    s += `<circle cy="${hy}" r="3.8" fill="${skin}"/>`;
    if (hat === 'bucket') s += `<ellipse cy="${hy - 2.4}" rx="6.4" ry="1.8" fill="#4a4a4a"/><path d="M-3.6 ${hy - 2.4}q0-4.6 3.6-4.6t3.6 4.6z" fill="#8c8c8c"/><path d="M-3 ${hy - 4}h6M-2.6 ${hy - 5.6}h5.2" stroke="#e8e8e8" stroke-width=".7" stroke-dasharray="1 .8"/><path d="M-3.5 ${hy - 2.9}h7" stroke="#2f2f2f" stroke-width=".9"/>`;
    if (hat === 'beanie') s += `<path d="M-3.8 ${hy - 1}q0-4.8 3.8-4.8t3.8 4.8z" fill="#c4553b"/><circle cy="${hy - 6}" r="1.2" fill="#f1d9a8"/>`;
    return s + '</g>';
  }

  // ------------------------------------------------------------------ Circus
  const T = G(98, 787), C = G(170, 800), B = G(30, 781);
  const stripes = (n, f) => Array.from({length: n}, (_, i) => f(i)).join('');
  const arcY = x => -22 + 12 * Math.sqrt(Math.max(0, 1 - (x / 32) ** 2));
  const roof = stripes(8, i => {
    const x1 = -32 + i * 8, x2 = x1 + 8;
    return `<path d="M0 -56L${x1} ${arcY(x1).toFixed(1)}L${x2} ${arcY(x2).toFixed(1)}Z" fill="${i % 2 ? '#fff3e2' : '#d9463b'}"/>`;
  });
  const scallops = stripes(8, i => { const x = -28 + i * 8; return `<circle cx="${x}" cy="${(arcY(x) + 1).toFixed(1)}" r="3.2" fill="#f2c14e"/>`; });
  const confetti = stripes(18, i => {
    const a = rnd() * Math.PI * 2, d = 30 + rnd() * 40;
    return `<rect class="confetti" x="-1.5" y="-1" width="3" height="2" fill="${['#e8483b','#f2c14e','#4b7bd0','#4bb37a','#ef8fb2'][i % 5]}" style="--dx:${(Math.cos(a) * d).toFixed(0)}px;--dy:${(Math.sin(a) * d * .7 - 30).toFixed(0)}px;--r:${(rnd() * 540).toFixed(0)}deg"/>`;
  });
  const balloonColors = ['#e8483b', '#f2c14e', '#4b7bd0', '#ef8fb2'];
  const balloons = balloonColors.map((c, i) => {
    const bx = -9 + i * 6, by = -40 - (i % 2) * 7;
    return `<g class="balloon" style="--d:${(i * .7).toFixed(1)}s"><path d="M${bx} ${by + 6}Q${bx + 2} ${(by - 20) / 2 + 10} 0 -14" stroke="#7a6a58" stroke-width=".6" fill="none"/><ellipse cx="${bx}" cy="${by}" rx="4.2" ry="5.2" fill="${c}"/><ellipse cx="${bx - 1.4}" cy="${by - 1.8}" rx="1.1" ry="1.6" fill="#fff" opacity=".55"/></g>`;
  }).join('');
  const circus = `
  <g class="circus" ${''}>
    <g class="tent" transform="${at(T)} scale(.85)" role="button" aria-label="Circus: play a show">
      <ellipse cy="3" rx="36" ry="12" fill="#5b4a2f" opacity=".16"/>
      <clipPath id="wall"><path d="M-30 0V-22A30 11 0 0 0 30 -22V0A30 11 0 0 1 -30 0Z"/></clipPath>
      <path d="M-30 0V-22A30 11 0 0 0 30 -22V0A30 11 0 0 1 -30 0Z" fill="#fff3e2"/>
      <g clip-path="url(#wall)">${stripes(7, i => `<rect x="${-30 + i * 10}" y="-40" width="5" height="60" fill="#d9463b"/>`)}</g>
      <path d="M-30 0A30 11 0 0 0 30 0" fill="none" stroke="#b8352c" stroke-width="1.4"/>
      <path class="door" d="M-8 10.6L0 -12L8 10.6Z" fill="#3d2133"/>
      <path class="curtain l" d="M-8 10.6L0 -12L0 10.6Z" fill="#c23a32"/><path class="curtain r" d="M0 10.6L0 -12L8 10.6Z" fill="#c23a32"/>
      ${roof}${scallops}
      <path d="M0 -56V-70" stroke="#6b5a48" stroke-width="1.3"/><path class="flag" d="M0 -70L13 -66.5L0 -63Z" fill="#3d73c9"/>
      <g class="acrobat" transform="translate(0 -56)">${person({shirt: '#f2c14e', pose: 'stand'})}</g>
      <g class="burst" transform="translate(0 -56)">${confetti}</g>
    </g>
    <g class="clown" transform="${at(C)}">
      <ellipse cy="1" rx="8" ry="2.6" fill="#5b4a2f" opacity=".15"/>
      ${person({shirt: '#8d5bb0', pose: 'stand'})}
      <path d="M-3 -21l3-7 3 7z" fill="#e8483b"/><circle cy="-19" r="1.1" fill="#e8483b"/>
      <path d="M-4 -12l-4-7M4 -12l4-7" stroke="#8d5bb0" stroke-width="2" stroke-linecap="round"/>
      <circle class="ball b1" r="1.8" fill="#e8483b"/><circle class="ball b2" r="1.8" fill="#f2c14e"/><circle class="ball b3" r="1.8" fill="#4bb37a"/>
    </g>
    <g class="cart" transform="${at(B)}">
      <ellipse cy="2" rx="12" ry="4" fill="#5b4a2f" opacity=".15"/>
      <path d="M-9 0v-9h18v9z" fill="#f4e3c3"/><path d="M-9 -9h18l-2 -3h-14z" fill="#e8483b"/><circle cx="-5" cy="1" r="2" fill="#5b4a3a"/><circle cx="5" cy="1" r="2" fill="#5b4a3a"/>
      <path d="M0 -12V-14" stroke="#7a6a58"/>${balloons}
    </g>
  </g>`;

  // ---------------------------------------------------------------- Campfire
  // The fire pit belongs to the campsite art. Find it in map units and redraw the same
  // flame on top at night, unfiltered, so it glows instead of being darkened with the scene.
  const flameEl = map.querySelector('.camp-flame');
  let F = G(1000, 700), k = .65, flamePaths = '';
  if (flameEl) {
    const ctm = flameEl.parentNode.getScreenCTM();               // the fire pit's own coordinates
    const m = map.getBoundingClientRect(), toMap = 1200 / m.width;
    const pt = new DOMPoint(0, 3).matrixTransform(ctm);
    F = [(pt.x - m.left) * toMap, (pt.y - m.top) * toMap];
    k = ctm.a * toMap;
    flamePaths = flameEl.innerHTML;
  }
  const sparks = stripes(12, i => `<circle class="spark" r="${(0.7 + rnd() * .7).toFixed(1)}" fill="${rnd() < .5 ? '#ffd27a' : '#ff9a4a'}" style="--x:${(rnd() * 16 - 8).toFixed(1)}px;--t:${(1.6 + rnd() * 1.6).toFixed(1)}s;--d:${(-rnd() * 3).toFixed(1)}s"/>`);
  const camp = `
  <g class="campfire" transform="${at(F)}">
    <circle class="fire-glow" r="70" fill="url(#fireGlow)"/>
    <g class="folk" transform="translate(-9 24)">${person({shirt: '#2f5d8a', hat: 'bucket'})}
      <g class="guitar"><ellipse cx="5" cy="-8" rx="3.6" ry="2.8" fill="#c58a4a"/><path d="M7 -9.5l7 -4" stroke="#6b4a2a" stroke-width="1.4"/><circle cx="5" cy="-8" r=".9" fill="#5a3a1a"/></g>
      <text class="note n1" x="-9" y="-25">♪</text><text class="note n2" x="-4" y="-27">♫</text></g>
    <g class="folk" transform="translate(21 0)">${person({shirt: '#c4553b', hat: 'beanie', flip: true})}
      <path d="M-3 -10L-13 -5" stroke="#8a6a44" stroke-width="1"/><circle cx="-13" cy="-5" r="1.6" fill="#fff6e6"/></g>
    <g class="folk" transform="translate(15 19)">${person({shirt: '#4bb37a', flip: true})}</g>
    <g class="flames" transform="scale(${k.toFixed(3)}) translate(0 -3)"><g class="night-flame">${flamePaths}</g></g>
    <g class="sparks" transform="translate(0 -10)">${sparks}</g>
  </g>`;

  // ----------------------------------------------------------------- Fireflies
  const spots = [[60, 420], [110, 470], [140, 390], [90, 380], [40, 470], [620, 690], [690, 700], [720, 680], [600, 705], [730, 40], [96, 150], [920, 505], [960, 480]];
  const flies = spots.map(([x, y]) => { const [px, py] = G(x, y);
    return `<circle class="firefly" cx="${px.toFixed(1)}" cy="${(py - 8 - rnd() * 10).toFixed(1)}" r="1.5" style="--dx:${(rnd() * 24 - 12).toFixed(0)}px;--dy:${(rnd() * 14 - 7).toFixed(0)}px;--t:${(5 + rnd() * 5).toFixed(1)}s;--b:${(1.4 + rnd() * 1.6).toFixed(1)}s"/>`; }).join('');

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 1200 800'); svg.setAttribute('class', 'town-fun'); svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `<defs><radialGradient id="fireGlow"><stop offset="0" stop-color="#ffb35c" stop-opacity=".55"/><stop offset=".45" stop-color="#ff8a3a" stop-opacity=".16"/><stop offset="1" stop-color="#ff8a3a" stop-opacity="0"/></radialGradient></defs>
    ${circus}${camp}<g class="fireflies">${flies}</g>`;
  map.append(svg);

  // Shooting star in the night sky
  const sky = town.querySelector('.town-sky');
  if (sky) { const s = document.createElement('span'); s.className = 'shooting-star'; sky.append(s); }

  // ------------------------------------------------------------- Interactions
  const tent = svg.querySelector('.tent');
  let showTimer;
  tent.addEventListener('click', e => {
    e.stopPropagation();
    if (svg.classList.contains('show')) return;
    svg.classList.add('show'); clearTimeout(showTimer);
    showTimer = setTimeout(() => svg.classList.remove('show'), 6000);
  });
  svg.querySelectorAll('.balloon').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    if (b.classList.contains('fly')) return;
    b.classList.add('fly'); setTimeout(() => b.classList.remove('fly'), 7000);
  }));
  const campBtn = map.querySelector('.town-building[data-module="miscellaneous"]');
  // The fire flares up while the campsite (or its label) is hovered or focused, and drops as soon as it isn't.
  const flareOn = () => svg.classList.add('flare'), flareOff = () => svg.classList.remove('flare');
  const campLabel = [...map.querySelectorAll('.town-label')].find(l => l.textContent.startsWith('Miscellaneous'));
  for (const el of [campBtn, campLabel].filter(Boolean)) {
    el.addEventListener('mouseenter', flareOn); el.addEventListener('mouseleave', flareOff);
    el.addEventListener('focus', flareOn); el.addEventListener('blur', flareOff);
  }

  // ------------------------------------------------------------- Shared: map scale
  // Small moving layers are positioned in map units and scaled with --town-k (map px per map unit,
  // measured on the un-zoomed layout, so the camera zoom applies on top).
  const setK = () => map.style.setProperty('--town-k', (map.offsetWidth / 1200).toFixed(5));
  setK(); new ResizeObserver(setK).observe(map);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------- Cherry petals
  // Petals drift down from the cherry tree, settle on the grass for a moment and fade. The petals lying
  // under the tree scatter and fade when clicked, then lie there again a few seconds later. Every petal is a tiny
  // layer moved by the compositor (transform and opacity only); the box is placed on the tree in map units.
  const cherry = map.querySelector('.obj-cherry');
  if (cherry) {
    const box = document.createElement('div'); box.className = 'sakura-fall'; box.setAttribute('aria-hidden', 'true');
    box.style.left = cherry.dataset.x / 12 + '%'; box.style.top = cherry.dataset.y / 8 + '%';
    const front = map.querySelector('.town-front'), lights = front.nextElementSibling;
    (lights && lights.classList.contains('town-lights') ? lights : front).after(box);   // above the tree, below the circus
    const u = +cherry.dataset.s;                                   // tree units -> map units
    box.style.setProperty('--pw', (4.6 * u).toFixed(2) + 'px');
    const fallingPetal = (x0, y0, x1, y1, r) => {                 // crown -> grass, swinging and turning over
      const p = document.createElement('i'); box.append(p);
      const amp = 3 + r() * 2.5, swings = 2.5 + r() * 1.5, ph = r() * 6.28, spin = r() < .5 ? -1 : 1;
      const fall = 4.2 + r() * 1.8, rest = 1.6, fade = .9, gap = r() * 2.2, T = fall + rest + fade + gap, kf = [], S = 28;
      for (let j = 0; j <= S; j++) {
        const f = j / S, w = Math.sin(ph + f * swings * 6.283), land = Math.min(1, (1 - f) * 5);
        const x = (x0 + (x1 - x0) * f + amp * w * land) * u, y = (y0 + (y1 - y0) * (f * .85 + .15 * f * f) - 1.2 * Math.abs(w) * land) * u;
        const sx = .45 + .55 * Math.abs(Math.cos(ph + f * swings * 3.14));
        kf.push({offset: f * fall / T, opacity: f < .08 ? f / .08 : 1,
          transform: `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${(spin * f * 300 + 28 * w).toFixed(1)}deg) scaleX(${(1 - (1 - sx) * land).toFixed(2)})`});
      }
      const last = kf[kf.length - 1].transform;
      kf.push({offset: (fall + rest) / T, transform: last, opacity: 1}, {offset: (fall + rest + fade) / T, transform: last, opacity: 0}, {offset: 1, transform: last, opacity: 0});
      p.animate(kf, {duration: T * 1000, iterations: Infinity, delay: -r() * T * 1000});
    };
    // the drift that never stops
    let sd = 5; const r = () => ((sd = sd * 16807 % 2147483647) / 2147483647);
    if (!reduced) for (let i = 0; i < 7; i++) { const x0 = -20 + r() * 42, y0 = -46 + r() * 14; fallingPetal(x0, y0, x0 - (6 + r() * 10), -1 + r() * 9, r); }
    // petals lying on the grass (not behind the trunk, where they would show through it)
    const ground = [];
    { let g = 11; const q = () => ((g = g * 16807 % 2147483647) / 2147483647);
      for (let i = 0; i < 22; i++) {
        const a = q() * Math.PI * 2, d = Math.pow(q(), .6), x = Math.cos(a) * 30 * d - 6 * d * d, y = Math.sin(a) * 8.5 * d + 2.5, rad = 1.5 + q() * .5;
        const col = q() < .55 ? '#f7c6d3' : (q() < .6 ? '#f0a3b9' : '#fbe0e8'), rot = Math.round(q() * 180);
        if (Math.abs(x) < 3.5 && y < 1.5) continue;
        const el = document.createElement('b'); el.className = 'sakura-ground';
        Object.assign(el.style, {left: (x * u).toFixed(2) + 'px', top: (y * u).toFixed(2) + 'px', width: (2 * rad * u).toFixed(2) + 'px', height: (1.1 * rad * u).toFixed(2) + 'px', background: col, transform: `rotate(${rot}deg)`});
        box.append(el); ground.push({el, x, y, rot});
      }
    }
    // click the petals on the grass: they scatter outwards, lifting a little, and fade away as they go;
    // a few seconds later petals lie under the tree again (they just fade back in)
    const hit = document.createElement('span'); hit.className = 'sakura-hit'; hit.title = 'Cherry petals'; box.append(hit);
    let bursting = false;
    hit.addEventListener('click', e => {
      e.stopPropagation();                                       // a click on the town would close the panel
      if (bursting || reduced) return; bursting = true;
      const br = box.getBoundingClientRect(), k = (map.getBoundingClientRect().width / 1200) * u;   // screen px per tree unit
      const cx = (e.clientX - br.left) / k, cy = (e.clientY - br.top) / k, rr = Math.random, T = 7000, out = .4;
      for (const {el, x, y, rot} of ground) {
        let dx = x - cx, dy = (y - cy) * 2.2; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
        const D = 18 + rr() * 26, lift = 3 + rr() * 7, spin = (rr() < .5 ? -1 : 1) * (120 + rr() * 220), home = `rotate(${rot}deg)`, kf = [];
        for (let j = 0; j <= 10; j++) {                          // quick start, slow drift outwards, steady fade
          const t = j / 10, p = 1 - Math.pow(1 - t, 3);
          kf.push({offset: t * out, opacity: 1 - t, transform:
            `translate(${(dx * D * p * u).toFixed(2)}px,${((dy * D * .45 * p - lift * p) * u).toFixed(2)}px) rotate(${(rot + spin * p).toFixed(0)}deg)`});
        }
        const back = .7 + rr() * .15;
        kf.push({offset: back, transform: home, opacity: 0}, {offset: Math.min(1, back + .12), transform: home, opacity: 1}, {offset: 1, transform: home, opacity: 1});
        el.animate(kf, {duration: T});
      }
      setTimeout(() => { bursting = false; }, T);
    });
  }

  // ------------------------------------------------------------------- Whale
  // A baleen whale swims a route in the open water in front of the island and blows now and then.
  // It can be dragged anywhere in the water: never onto the island (town.js's .sea-keepout), above the
  // horizon, under the identity card or the side panel, or off screen. Let go and it blows and swims
  // back to its route. The art sits behind the island; a separate hit area above the island layers
  // catches the pointer, so the island's own ground layer never blocks it.
  {
    const WAY = [[-120, 527], [-160, 653], [10, 770], [334, 805], [659, 780], [934, 745], [1113, 638]];   // map units
    const route = [], P = i => WAY[Math.max(0, Math.min(WAY.length - 1, i))];
    for (let i = 0; i < WAY.length - 1; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      for (let t = 0; t < 1; t += .05) {
        const t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => .5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
        route.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
      }
    }
    route.push(WAY[WAY.length - 1]);

    const wrap = document.createElement('div'); wrap.className = 'town-whale'; wrap.setAttribute('aria-hidden', 'true');
    const art = document.createElementNS(NS, 'svg'); art.setAttribute('viewBox', '-80 -60 160 80'); wrap.append(art);
    const hitBox = document.createElement('div'); hitBox.className = 'town-whale-hit'; hitBox.setAttribute('aria-hidden', 'true');
    hitBox.innerHTML = '<i title="Drag the whale"></i>';
    const sea = map.querySelector('.town-sea');
    (map.querySelector('.town-swash:last-of-type') || sea || map.firstChild).after(wrap);   // above the sea, below the island
    map.append(hitBox);
    const hit = hitBox.firstChild;

    // ---- Art: faces right; origin = middle of the body on the waterline; units = map units.
    // The body outline is rebuilt from its spine on every update: a wave runs from the head to the
    // tail, so the back half flexes with each stroke and the flukes follow the tail stock.
    const XS  = [58.6, 56, 52, 44, 36, 33, 28, 22, 14, 4, -4, -14, -26, -38, -48, -56, -61, -66];
    const TOP = [-1.8, -4.4, -5.2, -6.2, -7.4, -8.7, -8.5, -9.4, -9.9, -10.3, -10.4, -9.6, -8.6, -6.6, -4.6, -3.6, -4, -4.6];
    const BOT = [-1.8, 1.6, 2.6, 3.8, 5.6, 6.1, 6.8, 7.6, 8, 7.8, 7.4, 6.6, 5.6, 4.2, 2.2, .4, -1.2, -1.8];
    const LEN = 124.6, KW = 2 * Math.PI * .55;
    const bend = (x, A, ph) => A * Math.pow((58.6 - x) / LEN, 2.2) * Math.sin(ph - KW * (58.6 - x) / LEN);
    const f1 = v => v.toFixed(1);
    function smoothLoop(P) {                                    // closed Catmull-Rom curve through the points
      const m = P.length; let d = `M${f1(P[0][0])},${f1(P[0][1])}`;
      for (let i = 0; i < m; i++) { const p0 = P[(i - 1 + m) % m], p1 = P[i], p2 = P[(i + 1) % m], p3 = P[(i + 2) % m];
        d += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)},${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)},${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])},${f1(p2[1])}`; }
      return d + 'Z';
    }
    const FLUKES = 'M1-.2C-4-5.8-10-8.8-16-9.2C-12-5.8-9-3-6.5-.4L1 1.4ZM-6.5-.4C-10 1.6-13 5.2-15 9.2C-9 8.2-4 4.8 1 1.4Z';
    const trail = document.createElement('div'); trail.className = 'whale-trail'; trail.setAttribute('aria-hidden', 'true'); wrap.before(trail);

    // Colours follow the light like the sea around it (town.js sets --k-dusk / --k-night every minute).
    let kd = -1, kn = -1, E = null;
    function paint() {
      const st = getComputedStyle(town), d = +st.getPropertyValue('--k-dusk') || 0, n = +st.getPropertyValue('--k-night') || 0;
      if (Math.abs(d - kd) < .02 && Math.abs(n - kn) < .02) return; kd = d; kn = n;
      const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
      const c = (day, dusk, night) => `rgb(${mix(mix(day, dusk, kd), night, kn).join(',')})`;
      const C = {back: c([48, 60, 74], [66, 56, 76], [16, 22, 36]), top: c([86, 102, 118], [110, 92, 112], [44, 56, 82]),
        dark: c([28, 36, 46], [40, 32, 46], [8, 12, 22]), pleat: c([186, 198, 206], [206, 184, 190], [84, 96, 122]),
        mottle: c([150, 162, 174], [170, 150, 166], [70, 82, 108]), rim: c([170, 196, 214], [236, 196, 176], [120, 138, 186]), sea: c([88, 168, 196], [150, 128, 156], [30, 44, 76]),
        shade: c([18, 58, 92], [60, 50, 90], [10, 18, 40]), foam: '#f4fbfd', spout: c([250, 253, 255], [255, 236, 226], [200, 214, 240])};
      let s2 = 7; const r = () => ((s2 = s2 * 16807 % 2147483647) / 2147483647);
      let mottles = '';
      for (let i = 0; i < 26; i++) { const x = -44 + r() * 84, y = -9 + r() * 7.5, w = .6 + r() * 1.8;
        mottles += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w * 1.8)}" ry="${(w * .55).toFixed(2)}" fill="${C.mottle}" opacity="${(.1 + r() * .16).toFixed(2)}" transform="rotate(${(r() * 16 - 8).toFixed(0)} ${f1(x)} ${f1(y)})"/>`; }
      const pleats = [0, 1, 2, 3, 4].map(i => `<path d="M${54 - i * 1.2} ${f1(-.6 + i * 1.2)}C${40 - i} ${f1(2.2 + i * 1.1)} ${24 - i} ${f1(4.2 + i * .8)} ${8 - i * 2} ${f1(5.2 + i * .7)}" stroke="${C.dark}" stroke-width=".45" fill="none" opacity=".55"/>`).join('');
      const chop = [[50, -.8, 10, .8], [39, .2, 6, .6], [-30, 1.2, 9, .55], [-44, .8, 6, .45], [8, 2.2, 5, .35], [-12, 2, 7, .4], [24, 1.4, 4, .4]]
        .map(([x, y, w, o]) => `<path d="M${x - w / 2} ${y}q${w / 2} -.8 ${w} 0" stroke="${C.foam}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity="${o}"/>`).join('');
      art.innerHTML = `
        <defs><clipPath id="whale-skin"><path class="w-clip-body"/></clipPath>
          <clipPath id="whale-wet"><path class="w-clip-sil"/><path class="w-clip-flukes" d="${FLUKES}"/></clipPath>
          <filter id="whale-mist" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="1.4"/></filter></defs>
        <g class="whale-wake" stroke="${C.foam}" stroke-linecap="round" fill="none"><path d="M57 1.2Q62 4 68 5" stroke-width="1" opacity=".6"/><path d="M-60 2Q-74 5-88 10" stroke-width="1.1"/><path d="M-56 4Q-66 9-76 15" stroke-width=".9"/></g>
        <g class="whale-flip"><g class="whale-tilt">
          <ellipse cy="5" rx="62" ry="6.5" fill="${C.shade}" opacity=".2"/>
          <g class="whale-sub">
            <path class="w-flukes" d="${FLUKES}" fill="${C.back}" stroke="${C.rim}" stroke-width=".9" stroke-opacity=".7" vector-effect="non-scaling-stroke"/>
            <path class="w-body" fill="${C.back}" stroke="${C.rim}" stroke-width=".7" stroke-opacity=".45"/>
            <g clip-path="url(#whale-skin)"><path class="w-light" fill="${C.top}" opacity=".55"/>${mottles}
              <path d="M58-1.6C46 1.6 30 4.4 8 5.4L8 12H60Z" fill="${C.pleat}"/>${pleats}</g>
            <path class="w-pec" d="M24 5Q14 11 2 13Q10 8 16 4Z" fill="${C.dark}" opacity=".45"/>
            <path class="w-dorsal" d="M-36-7.2Q-38-12.2-43.2-13Q-41.6-9.8-41.8-6.2Z" fill="${C.back}"/>
            <path d="M58-2.4C50-1.2 42-.6 34-1.6" stroke="${C.dark}" stroke-width=".8" fill="none" stroke-linecap="round"/>
            <circle cx="33.4" cy="-3.1" r=".9" fill="${C.dark}"/><path d="M33.2-7.6Q30.6-9.4 28-8.6" stroke="${C.dark}" stroke-width=".7" fill="none" opacity=".7"/>
            <g class="whale-spout" opacity="0">
              <path d="M-1.2 0C-2-9-3.6-18-6.4-27C-2-31 2-31 6.4-27C3.6-18 2-9 1.2 0Z" fill="${C.spout}" opacity=".8"/>
              <g filter="url(#whale-mist)" fill="${C.spout}"><ellipse cy="-31" rx="9" ry="6" opacity=".8"/><ellipse cx="-6" cy="-26" rx="4.5" ry="3.4" opacity=".6"/><ellipse cx="6" cy="-27" rx="4.5" ry="3.4" opacity=".6"/></g>
              <g class="whale-drops" fill="${C.spout}" opacity=".8"><circle cx="-9" cy="-20" r=".9"/><circle cx="9" cy="-21" r=".9"/><circle cx="-6" cy="-13" r=".7"/><circle cx="7" cy="-12" r=".7"/></g>
            </g>
          </g>
          <rect x="-95" y=".4" width="190" height="24" fill="${C.sea}" opacity=".36" clip-path="url(#whale-wet)"/>
          <path d="M-56 .6Q-30 2.6 0 2.6T56-.8" stroke="${C.foam}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".18"/><g class="whale-chop">${chop}</g>
        </g></g>`;
      const q = sel => art.querySelector(sel);
      E = {flip: q('.whale-flip'), tilt: q('.whale-tilt'), sub: q('.whale-sub'), body: q('.w-body'), flukes: q('.w-flukes'), light: q('.w-light'),
           pec: q('.w-pec'), dorsal: q('.w-dorsal'), spout: q('.whale-spout'), drops: q('.whale-drops'), wake: q('.whale-wake'), chop: q('.whale-chop'),
           clipBody: q('.w-clip-body'), clipSil: q('.w-clip-sil'), clipFlukes: q('.w-clip-flukes')};
      draw();
    }
    new MutationObserver(paint).observe(town, {attributes: true, attributeFilter: ['style']});

    // Where the whale may be (map units in, screen checks on the current, possibly zoomed, map)
    const rect = () => map.getBoundingClientRect();
    const keepOut = () => map.querySelector('.sea-keepout');
    function inWater(x, y) {                                   // head, middle and tail all clear of the coast
      const k = keepOut(); if (!k) return true;
      return [-52, 0, 52].every(dx => !k.isPointInFill(new DOMPoint(x + dx, y)));
    }
    function allowed(x, y) {
      if (!inWater(x, y)) return false;
      const r = rect(), k = r.width / 1200, cx = r.left + x * k, cy = r.top + y * k;
      const ocean = town.querySelector('.town-ocean');
      if (ocean && cy < ocean.getBoundingClientRect().top + 30) return false;
      if (cx < 24 || cx > innerWidth - 24 || cy > innerHeight - 12) return false;
      const card = town.querySelector('.home-card');
      if (card && getComputedStyle(card).opacity > .5) { const c = card.getBoundingClientRect(); if (cx > c.left - 70 && cx < c.right + 70 && cy > c.top - 20 && cy < c.bottom + 30) return false; }
      const panel = document.getElementById('town-dialog');
      if (panel && panel.open) { const p = panel.getBoundingClientRect(); if (cx > p.left - 80 && cy > p.top - 30) return false; }
      return true;
    }
    // On a narrow screen only part of the route is visible: the whale turns back at the screen edge.
    function onScreen(i) {
      if (map.classList.contains('is-zoomed')) return true;
      const r = rect(), k = r.width / 1200, cx = r.left + route[i][0] * k, cy = r.top + route[i][1] * k;
      return cx > 70 && cx < innerWidth - 70 && cy < innerHeight - 24;
    }
    const nearest = (x, y) => { let bi = 0, bd = Infinity; route.forEach(([a, b], i) => { const d = (a - x) ** 2 + (b - y) ** 2; if (d < bd) { bd = d; bi = i; } }); return bi; };

    const S = {x: route[2][0], y: route[2][1], vx: 0, vy: 0, i: 3, dir: 1, mode: 'swim', face: 1, flip: 1, t: 0, nextSpout: 3, spoutT: -1, drag: null, target: null,
               ph: 0, thrust: 1, depth: 2, speed: 0, tilt: 0};
    const spout = () => { if (S.spoutT < 0 || S.spoutT > 2.2) S.spoutT = 0; };
    // One ripple per tail stroke, left on the water where the flukes were; it spreads and fades.
    function flukeprint() {
      const el = document.createElement('i'); trail.append(el);
      el.style.left = f1(S.x - 64 * S.flip) + 'px'; el.style.top = f1(S.y + 1.5) + 'px';
      el.animate([{transform: 'scale(.45)', opacity: .65 - .35 * kn}, {transform: 'scale(1.7)', opacity: 0}], {duration: 5200, easing: 'ease-out'}).onfinish = () => el.remove();
    }
    function step(dt) {
      S.t += dt; const px = S.x, py = S.y;
      // the stroke: its phase drives the body wave, and each stroke gives a push forward
      const prev = S.ph; S.ph += (S.mode === 'drag' ? 4.2 : 1.7) * dt;
      if (!reduced && Math.floor((S.ph - 1.2) / (2 * Math.PI)) > Math.floor((prev - 1.2) / (2 * Math.PI))) flukeprint();
      S.thrust = .7 + .6 * Math.pow(.5 + .5 * Math.sin(S.ph - 1.2), 2);
      if (S.mode === 'drag') { const a = Math.min(1, dt * 9); S.x += (S.target[0] - S.x) * a; S.y += (S.target[1] - S.y) * a; }
      else if (!reduced) {
        const [tx, ty] = route[S.i], d = Math.hypot(tx - S.x, ty - S.y) || 1;
        if (S.mode === 'return' && d < 14) S.mode = 'swim';
        if (S.mode === 'swim' && d < 26) {
          const next = S.i + S.dir;
          if (next < 0 || next >= route.length || (!onScreen(next) && onScreen(S.i))) S.dir *= -1;
          S.i = Math.max(0, Math.min(route.length - 1, S.i + S.dir));
        }
        const sp = S.mode === 'return' ? 16 : 10, e = Math.min(1, dt * 1.2);   // map units/s: a big, slow animal
        S.vx += ((tx - S.x) / d * sp - S.vx) * e; S.vy += ((ty - S.y) / d * sp - S.vy) * e;
        const nx = S.x + S.vx * S.thrust * dt, ny = S.y + S.vy * S.thrust * dt;
        if (inWater(nx, ny) || S.mode === 'return') { S.x = nx; S.y = ny; }
        else if (S.i + S.dir >= 0 && S.i + S.dir < route.length) S.i += S.dir;
      }
      const mvx = (S.x - px) / dt, mvy = (S.y - py) / dt;
      if (Math.abs(mvx) > 2) S.face = mvx > 0 ? 1 : -1;
      S.flip += (S.face - S.flip) * Math.min(1, dt * 1.6);                     // a slow turn
      if (S.mode !== 'drag' && !reduced && S.t > S.nextSpout) { spout(); S.nextSpout = S.t + 7 + 3 * Math.random(); }
      if (S.spoutT >= 0) S.spoutT += dt;
      // depth: it comes up to blow and sinks back between breaths; it dips while it turns
      const toBlow = S.nextSpout - S.t, sinceBlow = S.spoutT < 0 ? 99 : Math.max(0, S.spoutT - .8);
      let deep = S.mode === 'drag' ? 1.2 : reduced ? 1.5 : 1.7 - 1.5 * Math.max(Math.exp(-((toBlow / 2.4) ** 2)), Math.exp(-((sinceBlow / 1.6) ** 2)));
      deep += 3 * (1 - Math.abs(S.flip));
      S.depth += (deep - S.depth) * Math.min(1, dt * 1.6);
      S.speed = Math.hypot(mvx, mvy); S.tilt = Math.max(-5, Math.min(5, Math.atan2(mvy, Math.abs(mvx) + 1) * 28.6)) * S.face;
    }
    function draw() {
      if (!E) return;
      const A = reduced && S.mode !== 'drag' ? 0 : S.mode === 'drag' ? 6.5 : 4, ph = S.ph;
      // body and flukes from the spine
      const pts = XS.map((x, i) => [x, TOP[i] + bend(x, A, ph)]).concat(XS.map((x, i) => [x, BOT[i] + bend(x, A, ph)]).reverse().slice(1, -1));
      const body = smoothLoop(pts);
      const tailY = bend(-66, A, ph), lean = -Math.atan((tailY - bend(-60, A, ph)) / 6) * 57.3 * 1.6;
      const flukeT = `translate(-66 ${f1(-3.8 + tailY)}) rotate(${f1(lean)}) scale(1 .45)`, dep = `translate(0 ${S.depth.toFixed(2)})`;
      E.body.setAttribute('d', body); E.clipBody.setAttribute('d', body);
      E.clipSil.setAttribute('d', body); E.clipSil.setAttribute('transform', dep);
      E.flukes.setAttribute('transform', flukeT); E.clipFlukes.setAttribute('transform', dep + ' ' + flukeT);
      E.light.setAttribute('d', smoothLoop(XS.slice(0, -2).map((x, i) => [x, TOP[i] + bend(x, A, ph) + .4]).concat(XS.slice(0, -2).map((x, i) => [x, TOP[i] * .55 + bend(x, A, ph)]).reverse())));
      E.dorsal.setAttribute('transform', `translate(0 ${f1(bend(-40, A, ph))})`);
      E.pec.setAttribute('transform', `translate(0 ${f1(bend(16, A, ph))}) rotate(${f1(4 * Math.sin(ph - .4))} 16 4)`);
      E.sub.setAttribute('transform', dep);
      // spout
      const q = S.spoutT, up = q < 0 ? 0 : q < .5 ? q / .5 : q < 1.2 ? 1 : q < 2.2 ? 1 - (q - 1.2) : 0;
      E.spout.setAttribute('opacity', up.toFixed(2));
      E.spout.setAttribute('transform', `translate(27 -8.6) scale(${(.7 + .3 * up).toFixed(2)} ${(.2 + .8 * up).toFixed(2)})`);
      E.drops.setAttribute('transform', `translate(0 ${q > 1 ? f1((q - 1) * 10) : 0})`);
      // heading, turn, water around it
      E.tilt.setAttribute('transform', `rotate(${f1(S.tilt)})`);
      E.flip.setAttribute('transform', `scale(${(Math.abs(S.flip) < .08 ? .08 * Math.sign(S.flip || 1) : S.flip).toFixed(3)} 1)`);
      const moving = Math.min(1, S.speed / 14);
      E.wake.setAttribute('opacity', (.7 * moving).toFixed(2)); E.wake.setAttribute('transform', `scale(${S.face} 1)`);
      E.chop.setAttribute('opacity', (.35 + .65 * moving * (S.thrust - .4)).toFixed(2));
      const T = `translate(calc(${S.x.toFixed(2)}px * var(--town-k)), calc(${S.y.toFixed(2)}px * var(--town-k))) scale(var(--town-k))`;
      wrap.style.transform = T; hitBox.style.transform = T;
    }

    // Dragging
    const toMap = e => { const r = rect(), k = r.width / 1200; return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; };
    function clampTo(x, y) {                                   // farthest allowed point on the way there
      if (allowed(x, y)) return [x, y];
      let lo = 0, hi = 1;
      for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; allowed(S.x + (x - S.x) * m, S.y + (y - S.y) * m) ? lo = m : hi = m; }
      return [S.x + (x - S.x) * lo, S.y + (y - S.y) * lo];
    }
    hit.addEventListener('pointerdown', e => {
      if (e.button) return;
      e.preventDefault(); e.stopPropagation(); hit.setPointerCapture(e.pointerId);
      const [px, py] = toMap(e); S.drag = {dx: S.x - px, dy: S.y - py}; S.mode = 'drag'; S.target = [S.x, S.y];
      hitBox.classList.add('is-dragged'); wake();
    });
    hit.addEventListener('pointermove', e => { if (!S.drag) return; const [px, py] = toMap(e); S.target = clampTo(px + S.drag.dx, py + S.drag.dy); });
    const release = () => {
      if (!S.drag) return; S.drag = null; hitBox.classList.remove('is-dragged');
      S.mode = reduced ? 'swim' : 'return'; S.i = nearest(S.x, S.y); S.vx = S.vy = 0;   // with reduced motion it stays where it was put
      const a = route[Math.min(route.length - 1, S.i + 1)], b = route[Math.max(0, S.i - 1)];
      S.dir = (a[0] - b[0]) * S.face >= 0 ? 1 : -1;                        // carry on the way it is facing
      spout(); S.nextSpout = S.t + 8; wake();
    };
    hit.addEventListener('pointerup', release); hit.addEventListener('pointercancel', release);
    hit.addEventListener('click', e => e.stopPropagation());   // not a click on the town (which would close the panel)

    // Clock: 15 updates a second while it swims (slow enough that this looks smooth), 30 while it is
    // held or blowing; only while the town is the page and the tab is visible
    const body = document.body;
    let last = 0, raf = 0;
    const active = () => body.classList.contains('town-home') && !document.hidden;
    function frame(now) {
      raf = 0; if (!active()) return;
      const dt = last ? Math.min(.1, (now - last) / 1000) : 0;
      const busy = S.mode === 'drag' || (S.spoutT >= 0 && S.spoutT < 2.2);
      if (dt >= (busy ? .03 : .06) || !last) { if (dt) step(dt); draw(); last = now; }
      if (!reduced || S.mode !== 'swim' || S.spoutT >= 0 && S.spoutT < 2.2) raf = requestAnimationFrame(frame);
    }
    function wake() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
    new MutationObserver(wake).observe(body, {attributes: true, attributeFilter: ['class']});
    document.addEventListener('visibilitychange', wake);
    // start somewhere in the middle of the visible stretch of the route
    { const vis = route.map((_, i) => i).filter(onScreen); if (vis.length) { const i = vis[Math.floor(vis.length * .3)]; S.x = route[i][0]; S.y = route[i][1]; S.i = Math.min(route.length - 1, i + 1); } }
    paint(); wake();
  }

})();
