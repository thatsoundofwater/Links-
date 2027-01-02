/* songw@ter — app.js */
(() => {
  const C = window.SONGWATER;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // always open at the top (no remembered scroll spot, no #section jumps)
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (_) {}
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  const toTopNow = () => window.scrollTo(0, 0);
  toTopNow(); addEventListener('load', toTopNow); addEventListener('pageshow', (e) => { if (e.persisted) toTopNow(); });
  const body = document.body;
  // valentine's season: switches itself on jan 20 – feb 14 (preview any time with ?season=valentine)
  const VAL = (() => { if (/[?&]season=valentine/.test(location.search)) return true; const d = new Date(), m = d.getMonth(), day = d.getDate(); return (m === 0 && day >= 20) || (m === 1 && day <= 14); })();
  if (VAL) {
    body.classList.add('val');
    const l1 = $('.hero .l1'); if (l1) l1.textContent = "a valentine they'll actually keep.";
    const rot = $('#rot'); if (rot) rot.innerHTML = ['partner.', 'crush.', 'wife.', 'husband.', 'other half.'].map((w, i) => `<span${i ? '' : ' class="on"'}>${w}</span>`).join('');
    const vh = $('.hero .vh'); if (vh) vh.textContent = 'your partner, your crush, your wife, your husband, your other half.';
    const occ = $('#orderForm select[name="occasion"]'); if (occ) { const o = document.createElement('option'); o.textContent = "valentine's day"; occ.prepend(o); occ.value = "valentine's day"; }
    const now = new Date(); const late = (now.getMonth() === 1 && now.getDate() > 7) && !/[?&]season=valentine/.test(location.search);
    const hasRush = C.checkout && Object.keys(C.checkout).some((k) => /_(24|48)$/.test(k) && C.checkout[k]);
    const note = late ? (hasRush ? 'still time · rush it in 24 or 48 hours' : '') : "order by feb 7 for valentine's";
    const row = $('.hero-row'); if (row && note) row.insertAdjacentHTML('beforeend', `<span class="val-note"><span aria-hidden="true">♡</span> ${note}</span>`);
  }
  const hero = $('.hero');
  const hap = () => { try { navigator.vibrate && navigator.vibrate(6); } catch (_) {} };
  const toSec = (t) => { const [m, s] = t.split(':').map(Number); return m * 60 + s; };
  const fmt = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const clamp = (v) => Math.max(0, Math.min(0.999, v));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let toastT;
  const toast = (msg) => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2800); };

  /* ---------- hero line ---------- */
  const wave = (n, A) => { let d = ''; for (let x = 0; x <= 600; x += 6) d += (x ? ' L' : 'M') + x + ' ' + (50 + A * Math.sin(n * Math.PI * x / 600)).toFixed(2); return d; };
  $$('.line-wrap .s1').forEach((p) => p.setAttribute('d', wave(3, 30)));
  $$('.line-wrap .s2').forEach((p) => p.setAttribute('d', wave(8, 11)));

  /* ---------- mist ---------- */
  const mistDefs = [
    { x: 50, y: 50, w: 700, h: 260, c: 'rgba(255,255,255,0.95)', dx: 40, dy: 14, d: 23, k: 1 },
    { x: 34, y: 46, w: 440, h: 230, c: 'rgba(130,168,214,0.36)', t: 62, v: '--tint', dx: 46, dy: 18, d: 29, k: 2 },
    { x: 68, y: 56, w: 480, h: 240, c: 'rgba(130,168,214,0.32)', t: 56, v: '--tint2', dx: -38, dy: 16, d: 26, k: 2 },
    { x: 44, y: 60, w: 300, h: 150, c: 'rgba(255,250,243,0.80)', dx: 30, dy: -12, d: 19, k: 4 },
    { x: 58, y: 42, w: 340, h: 170, c: 'rgba(125,162,210,0.22)', t: 40, v: '--tint3', dx: -26, dy: 10, d: 21, k: 4 }
  ];
  const mist = $('#mist');
  mist.innerHTML = mistDefs.map((b, i) =>
    `<div class="d" style="left:${b.x}%;top:${b.y}%;width:${b.w}px;height:${b.h}px;margin:${-b.h / 2}px 0 0 ${-b.w / 2}px;--dx:${b.dx}px;--dy:${b.dy}px;--dur:${b.d}s;--delay:${-i * 3}s"><div class="b" data-k="${b.k}" data-i="${i}" style="background:radial-gradient(closest-side, ${b.t ? `color-mix(in srgb, var(${b.v}) ${b.t}%, transparent)` : b.c}, rgba(255,255,255,0) 100%)"></div></div>`).join('');

  /* ---------- beats list ---------- */
  const TINTS = { 'r&b': '214,166,118', 'lo-fi': '176,158,214', 'piano soul': '122,178,186', pop: '130,168,214', gospel: '222,186,104', 'hip-hop': '150,150,170', soul: '206,150,120', afrobeats: '224,164,96', country: '196,160,118' };
  const list = $('#beatList');
  const chipSet = (items, multi, group) => items.map((x) => `<button type="button" class="chip" data-g="${group}" data-v="${esc(x)}" aria-pressed="false">${esc(x)}</button>`).join('');
  list.innerHTML = C.beats.map((b, i) => `
    <div class="brow" data-i="${i}" style="--rc:rgb(${b.tint || TINTS[b.mood] || '130,168,214'})">
      <button type="button" class="beat" aria-label="play ${esc(b.name)}">
        <span class="lead" aria-hidden="true">
          <span class="num">${i + 1}</span>
          <svg class="pi" width="12" height="12" viewBox="0 0 12 12"><path d="M3 1.8 L10 6 L3 10.2 Z" fill="#0066CC"/></svg>
          <span class="beq"><svg viewBox="0 0 20 16" preserveAspectRatio="none" aria-hidden="true"><g class="bw2"><path d="M0 10.02 L2 9.86 L4 7.13 L6 5.60 L8 7.39 L10 10.02 L12 9.86 L14 7.13 L16 5.60 L18 7.39 L20 10.02 L22 9.86 L24 7.13 L26 5.60 L28 7.39 L30 10.02 L32 9.86 L34 7.13 L36 5.60 L38 7.39 L40 10.02 L42 9.86 L44 7.13 L46 5.60 L48 7.39 L50 10.02 L52 9.86 L54 7.13 L56 5.60 L58 7.39 L60 10.02 L62 9.86 L64 7.13 L66 5.60 L68 7.39 L70 10.02 L72 9.86 L74 7.13 L76 5.60 L78 7.39 L80 10.02" fill="none" stroke="#0066CC" stroke-opacity=".35" stroke-width="1.2" stroke-linecap="round" vector-effect="non-scaling-stroke"/></g><g class="bw1"><path d="M0 8.00 L2 10.47 L4 11.99 L6 11.99 L8 10.47 L10 8.00 L12 5.53 L14 4.01 L16 4.01 L18 5.53 L20 8.00 L22 10.47 L24 11.99 L26 11.99 L28 10.47 L30 8.00 L32 5.53 L34 4.01 L36 4.01 L38 5.53 L40 8.00 L42 10.47 L44 11.99 L46 11.99 L48 10.47 L50 8.00 L52 5.53 L54 4.01 L56 4.01 L58 5.53 L60 8.00 L62 10.47 L64 11.99 L66 11.99 L68 10.47 L70 8.00 L72 5.53 L74 4.01 L76 4.01 L78 5.53 L80 8.00" fill="none" stroke="#0066CC" stroke-width="1.7" stroke-linecap="round" vector-effect="non-scaling-stroke"/></g></svg></span>
        </span>
        <span class="info"><span class="nm" style="display:block">${esc(b.name)}</span>${b.mood ? `<span class="meta" style="display:block">${esc(b.mood)}</span>` : ''}</span>
        <span class="len">${esc(b.len)}</span>
      </button>
      <div class="bline"><i></i></div>
      <div class="rfill" aria-hidden="true"><span class="edge"><i></i></span></div>
      <a href="#orderPanel" class="use-in" aria-expanded="false">use this beat ›</a> <span class="inl" aria-hidden="true"><button type="button" class="i-song" tabindex="-1">song <b>$149</b></button><i>·</i><button type="button" class="i-beat" tabindex="-1">beat <b>${esc((C.lease || {}).price || '$29')}</b></button><button type="button" class="i-x" tabindex="-1" aria-label="back"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button></span>
      <div class="choose"><div><div class="choose-in">
        <button type="button" class="pick-song"><span class="pk">put a song on it</span><span class="pp">full song · $149</span></button>
        <button type="button" class="pick-lease"><span class="pk">just the beat</span><span class="pp">as-is · ${esc((C.lease || {}).price || '$29')}</span></button>
        <form class="lease-form" novalidate hidden><p class="lease-note">this is a lease, not a sale. you can use it in your own music and videos, but <b>Rainy Keys keeps all rights</b>. you don\u2019t own the beat, can\u2019t resell it or register it as yours, and it can be leased to others. <a href="terms.html#lease">lease terms</a></p><label class="lease-ok"><input type="checkbox" name="ok"><span>i understand i\u2019m leasing, not buying the rights</span></label><input type="email" name="email" placeholder="your email" autocomplete="email" aria-label="your email"><button type="submit" class="pill lease-go">checkout · ${esc((C.lease || {}).price || '$29')}</button></form>
      </div></div></div>
      <div class="panel"><div><div class="bpanel-inner">
        <a href="#orderPanel" class="pill use">use this beat for my song ›</a>
        <span class="small" style="font-size:13px">full song · $149</span>
      </div></div></div>
    </div>`).join('') + `
    <div class="brow" id="descRow">
      <button type="button" class="beat" id="descBtn" aria-expanded="false">
        <span class="lead" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M10.5 2.5 L13.5 5.5 L6 13 L2.5 13.5 L3 10 Z" fill="none" stroke="#0066CC" stroke-width="1.4" stroke-linejoin="round"/></svg></span>
        <span class="info"><span class="nm" style="display:block;color:#0066CC">or describe the beat ›</span><span class="meta" style="display:block">tell me the vibe and i'll make it from scratch</span></span>
      </button>
      <div class="panel"><div><div class="desc-inner">
        <div class="grp"><div class="gl">genre</div><div class="chips" role="group" aria-label="genre">${chipSet(['r&b', 'hip-hop', 'pop', 'gospel', 'soul', 'lo-fi', 'afrobeats', 'country'], false, 'genre')}</div></div>
        <div class="grp"><div class="gl">speed</div><div class="chips" role="group" aria-label="speed">${chipSet(['slow 60–80', 'mid 85–105', 'fast 110+'], false, 'speed')}</div><input class="soft bpm" id="descBpm" type="text" inputmode="numeric" maxlength="3" placeholder="exact bpm? (optional)" aria-label="exact bpm, optional"></div>
        <div class="grp"><div class="gl">sounds (pick up to 3)</div><div class="chips" role="group" aria-label="sounds">${chipSet(['piano', 'guitar', 'strings', '808s', 'choir', 'synths', 'horns', 'live drums'], true, 'sounds')}</div></div>
        <textarea class="soft" id="descText" rows="2" aria-label="anything else about the beat" placeholder="anything else? a song it should feel like, a moment it should fit…"></textarea>
        <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap"><a href="#orderPanel" class="pill" id="useDesc">use my description ›</a><span class="small" style="font-size:13px">full song · $149</span></div>
      </div></div></div>
    </div>`;
  const rows = $$('.brow[data-i]');
  const desc = { genre: null, speed: null, sounds: [] };
  $$('#descRow .chip').forEach((ch) => ch.addEventListener('click', () => {
    hap(); const g = ch.dataset.g, v = ch.dataset.v;
    if (g === 'sounds') { desc.sounds = desc.sounds.includes(v) ? desc.sounds.filter((x) => x !== v) : desc.sounds.concat(v).slice(-3); }
    else { desc[g] = desc[g] === v ? null : v; }
    $$(`#descRow .chip[data-g="${g}"]`).forEach((c) => c.setAttribute('aria-pressed', g === 'sounds' ? String(desc.sounds.includes(c.dataset.v)) : String(desc[g] === c.dataset.v)));
  }));

  /* ---------- tiers ---------- */
  const pattern = ['w','b','w','b','w','w','b','w','b','w','b','w'];
  const mini = Array.from({ length: 16 }, (_, i) => { const w = pattern[i % 12] === 'w'; const h = Math.round((w ? 26 : 18) + 16 * Math.abs(Math.sin(i * 0.9))); return `<i class="${w ? 'w' : 'k'}" style="height:${h}px;--d:${(0.5 + (i % 4) * 0.12).toFixed(2)}s;--dl:${(i * 0.07).toFixed(2)}s"></i>`; }).join('');
  // flowing water waves for the custom beat card
  const fw = (k, A, y) => { let d = ''; for (let x = 0; x <= 1200; x += 8) d += (x ? ' L' : 'M') + x + ' ' + (y + A * Math.sin(k * Math.PI * x / 600)).toFixed(2); return d; };
  const flowSvg = `<div class="flow" aria-hidden="true"><svg viewBox="0 0 600 48" preserveAspectRatio="none">
    <g class="f3"><path d="${fw(4, 6, 30)}" fill="none" stroke="#0066CC" stroke-opacity=".22" stroke-width="1.2" vector-effect="non-scaling-stroke"/></g>
    <g class="f2"><path d="${fw(10, 5, 24)}" fill="none" stroke="#1D1D1F" stroke-opacity=".26" stroke-width="1.2" vector-effect="non-scaling-stroke"/></g>
    <g class="f1"><path d="${fw(6, 12, 24)}" fill="none" stroke="#1D1D1F" stroke-width="1.6" stroke-linecap="round" vector-effect="non-scaling-stroke"/></g>
  </svg></div>`;
  const lyr = ['happy', VAL ? "valentine's" : 'birthday', 'ava,', 'this', "one's", 'only', 'yours.'].map((w, i) => `<span class="${w.startsWith('ava') ? 'name tname' : ''}" style="--dl:${(i * 0.38).toFixed(2)}s">${w} </span>`).join('');
  $('#tiers').innerHTML = C.songs.map((s, i) => `
    <button type="button" class="tier ${i ? 'rv2' : 'rv'}" data-id="${s.id}" aria-expanded="false">
      <div class="prev" aria-hidden="true">${s.id === 'beat' ? flowSvg : `<div class="lyr">${lyr}</div>`}</div>
      <div class="tn">${esc(s.name)}</div><div class="tl">${esc(s.length)}</div>
      <div class="tp">${esc(s.price)}</div><p class="td">${esc(s.desc)}</p>
      <div class="tc">choose ${esc(s.name)} ›</div>
    </button>`).join('');

  /* ---------- order state ---------- */
  const order = { tier: null, used: null, mood: 'cry', rush: '', voice: 'female', genre: '', era: 'today', lyrics: 'clean', speed: '', mode: 'pick', sounds: [] };
  const OPTS = { voice: ['female', 'male', 'duet'], genre: ['r&b', 'pop', 'hip-hop', 'gospel', 'soul', 'country', 'acoustic', 'lo-fi'], era: ['today', '90s', '80s', '70s'], lyrics: ['clean', 'explicit'], speed: ['slow 60–80', 'mid 85–105', 'fast 110+'], mode: ['pick', 'feel'], sounds: ['piano', 'guitar', 'strings', '808s', 'synths', 'horns', 'choir', 'live drums'] };
  const OPT_LABEL = { pick: 'you decide', feel: 'rainy decides' };
  $$('.optchips').forEach((box) => {
    const k = box.dataset.k;
    box.innerHTML = OPTS[k].map((v) => `<button type="button" class="chip" role="radio" data-v="${v}" aria-checked="${Array.isArray(order[k]) ? order[k].includes(v) : order[k] === v}">${k === 'mode' ? OPT_LABEL[v] : k === 'speed' ? v.replace(/ (.+)$/, ' <span class="plus">$1</span>') : v}</button>`).join('');
    box.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return; hap();
      if (k === 'sounds') { const v = b.dataset.v; order.sounds = order.sounds.includes(v) ? order.sounds.filter((x) => x !== v) : order.sounds.concat(v).slice(-3); }
      else order[k] = ((k === 'genre' || k === 'speed') && order[k] === b.dataset.v) ? '' : b.dataset.v;
      $$('.chip', box).forEach((c) => c.setAttribute('aria-checked', String(Array.isArray(order[k]) ? order[k].includes(c.dataset.v) : c.dataset.v === order[k])));
      if (k === 'mode') renderOrder(); });
  });
  const RUSH = C.rush || [{ id: '', label: '5–7 days', add: 0 }];
  const rushLink = (tier, r) => (C.checkout || {})[tier + '_' + r] || '';
  const forceRush = /[?&]rush=1/.test(location.search);
  const priceOf = (s) => { const base = parseInt(String(s.price).replace(/\D/g, ''), 10) || 0; const r = RUSH.find((x) => x.id === order.rush) || RUSH[0]; return '$' + (base + (r.add || 0)); };
  const panel = $('#orderPanel');
  // glide a block in or out instead of popping it (used inside the order form)
  // water, not a slam: an even in-out glide, and the flex gap travels with the block so nothing pops at the end
  const EASE = 'cubic-bezier(0.45,0,0.25,1)';
  const reveal = (el, show) => {
    if (!el || el.hidden === !show) return;
    if (el._rv) { el._rv.cancel(); el._rv = null; }
    if (reduced.matches || !panel.classList.contains('open') || panel._fresh) { el.hidden = !show; return; }
    const gap = parseFloat(getComputedStyle(el.parentElement).rowGap) || 0;
    el.style.overflow = 'hidden';
    if (show) { el.hidden = false; const h = el.scrollHeight;
      el._rv = el.animate([{ height: '0px', marginTop: -gap + 'px', opacity: 0, transform: 'translateY(-4px)' }, { height: h + 'px', marginTop: '0px', opacity: 1, transform: 'none', offset: 1 }], { duration: 560, easing: EASE }); }
    else { const h = el.offsetHeight;
      el._rv = el.animate([{ height: h + 'px', marginTop: '0px', opacity: 1 }, { opacity: 0, offset: 0.45 }, { height: '0px', marginTop: -gap + 'px', opacity: 0 }], { duration: 500, easing: EASE }); }
    el._rv.onfinish = () => { el._rv = null; el.style.overflow = ''; if (!show) el.hidden = true; };
  };
  const leaseReveal = (el, show) => {
    if (el.hidden === !show) return; if (el._rv) { el._rv.cancel(); el._rv = null; }
    if (reduced.matches) { el.hidden = !show; return; }
    el.style.overflow = 'hidden';
    if (show) { el.hidden = false; const h = el.scrollHeight; el._rv = el.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 520, easing: EASE }); }
    else { const h = el.offsetHeight; el._rv = el.animate([{ height: h + 'px', opacity: 1 }, { opacity: 0, offset: .4 }, { height: '0px', opacity: 0 }], { duration: 420, easing: EASE }); }
    el._rv.onfinish = () => { el._rv = null; el.style.overflow = ''; if (!show) el.hidden = true; };
  };
  Array.from($('#orderForm').children).forEach((c, i) => c.style.setProperty('--k', Math.min(i, 14)));
  const renderOrder = () => {
    $$('.tier').forEach((t) => {
      const on = t.dataset.id === order.tier; t.classList.toggle('sel', on); t.setAttribute('aria-expanded', String(on));
      const s = C.songs.find((x) => x.id === t.dataset.id); $('.tc', t).textContent = on ? 'selected ✓' : 'choose ' + s.name + ' ›';
    });
    const s = C.songs.find((x) => x.id === order.tier);
    const wasOpen = panel.classList.contains('open');
    panel.classList.toggle('open', !!s); panel._fresh = !!s && !wasOpen; if (panel._fresh) setTimeout(() => { panel._fresh = false; }, 0);
    if (s) {
      let line = s.name + ' · ' + s.price;
      if (s.id === 'song') {
        const beat = order.used === 'desc' ? ([desc.genre, desc.speed, ($('#descBpm').value.replace(/\D/g, '') ? $('#descBpm').value.replace(/\D/g, '') + ' bpm' : '')].concat(desc.sounds).filter(Boolean).join(', ') || 'your description')
          : (typeof order.used === 'number' ? C.beats[order.used].name : "i'll pick the right one");
        line += ' · beat: ' + beat;
      }
      $('#chosenLine').textContent = line;
      $('#attach').classList.add('on');
      const ownBeat = typeof order.used === 'number' || order.used === 'desc';
      $('#songOpts').hidden = false;
      const feel = order.mode === 'feel';
      $$('#songOpts .song-only:not(.pickrow)').forEach((el) => reveal(el, s.id === 'song'));
      reveal($('.pickrow.song-only'), s.id === 'song' && !feel);
      reveal($('#genreRow'), !ownBeat && !feel); reveal($('#speedRow'), !ownBeat && !feel); reveal($('#eraRow'), !feel);
      reveal($('#vibeBox'), feel);
      // a beat isn't a song: no mood, no occasion, its own questions
      const beat = s.id === 'beat';
      reveal($('#moodBlock'), !beat); reveal($('#occLbl'), !beat);
      reveal($('#soundsRow'), beat && !feel); reveal($('#refLbl'), beat);
      const np = $('#namePrev'); if (np) reveal(np, !beat);
      const swapTxt = (el, t) => { if (el.textContent === t) return; el.textContent = t; el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease' }); };
      swapTxt($('#orderForm .form-title'), beat ? 'tell me about the beat.' : 'tell me about it.');
      swapTxt($('#forTxt'), beat ? 'what’s it for?' : 'who or what is it for?');
      $('#orderForm input[name="for"]').placeholder = beat ? 'my next single, a youtube intro, my shop’s ad…' : 'ava, my dog biscuit, my coffee shop…';
      swapTxt($('#storyTxt'), beat ? 'anything else?' : 'the story');
      $('#orderForm textarea[name="story"]').placeholder = beat ? 'where it’s going, the feel, the length you need…' : 'the inside jokes, what you love about it, the moment it’s for…';
      $('#vibeBox textarea').placeholder = beat ? 'dark and moody, something to ride to… or just leave it to me.' : 'a slow jam for my wife, something that feels like a summer night… or just leave it to me.';
      $('#attNote').textContent = s.id === 'beat' ? 'a hum, a voice memo, a melody you can’t get out of your head. i’ll play it back with real instruments.' : 'a hum, a melody, a voice memo of how it should go. i’ll build the song around it.';
      const canRush = forceRush || RUSH.slice(1).some((r) => rushLink(s.id, r.id));
      reveal($('#rush'), canRush); if (!canRush) order.rush = '';
      if (canRush) $('#rushChips').innerHTML = RUSH.filter((r) => !r.id || forceRush || rushLink(s.id, r.id)).map((r) => `<button type="button" class="chip" role="radio" aria-checked="${r.id === order.rush}" data-r="${r.id}">${r.short || r.label}${r.add ? ` <span class="plus">+$${r.add}</span>` : ''}</button>`).join('');
      const rr = RUSH.find((x) => x.id === order.rush) || RUSH[0];
      $('#fineLine').textContent = 'secure checkout · delivered in ' + rr.label;
      $('#chosenLine').textContent = line.replace(s.price, priceOf(s)) + (order.rush ? ' · rush ' + rr.label : '');
      $('#checkoutBtn').textContent = 'continue to checkout · ' + priceOf(s);
    }
  };
  // close the order form: fold it away and glide back up to the two cards
  const closeOrder = () => {
    if (!order.tier) return; hap();
    const tiers = $('.tiers') || $$('.tier')[0];
    const top = tiers.getBoundingClientRect().top + scrollY - Math.min(120, innerHeight * 0.16);
    if (scrollY > top) glideTo(top);
    order.tier = null; renderOrder();
  };
  $('#formClose').addEventListener('click', closeOrder);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && order.tier && !document.querySelector('.sheet.on')) closeOrder(); });
  // one motion: the page glides with the same curve and length as the form opening, so it reads as a single move
  let glideRaf = 0;
  // one calm glide for every move on the page: eases in, eases out, and takes longer the farther it goes
  const glideTo = (target, ms) => {
    cancelAnimationFrame(glideRaf);
    target = Math.max(0, Math.min(target, document.documentElement.scrollHeight - innerHeight));
    if (reduced.matches) { scrollTo({ top: target, behavior: 'instant' }); return; }
    const y0 = scrollY, dy = target - y0; if (Math.abs(dy) < 2) return;
    const dur = ms || Math.min(1500, 750 + Math.abs(dy) * 0.25), t0 = performance.now();
    const ease = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const root = document.documentElement; root.style.scrollBehavior = 'auto';
    const done = () => { root.style.scrollBehavior = ''; removeEventListener('touchstart', stop); removeEventListener('wheel', stop); };
    const stop = () => { cancelAnimationFrame(glideRaf); done(); };
    const step = (now) => { const k = Math.min(1, (now - t0) / dur); scrollTo(0, y0 + dy * ease(k)); if (k < 1) glideRaf = requestAnimationFrame(step); else done(); };
    glideRaf = requestAnimationFrame(step);
    addEventListener('touchstart', stop, { passive: true, once: true }); addEventListener('wheel', stop, { passive: true, once: true });
  };
  window.__glide = glideTo;
  const formTarget = () => Math.max(0, panel.getBoundingClientRect().top + scrollY - Math.min(120, innerHeight * 0.15));
  // card press: soft sink + a faint water ring from the touch point
  $$('.tier').forEach((t) => {
    const up = () => t.classList.remove('press');
    t.addEventListener('pointerdown', (e) => {
      t.classList.add('press');
      if (reduced.matches) return;
      const r = t.getBoundingClientRect(), g = document.createElement('span');
      g.className = 'ring'; g.style.left = (e.clientX - r.left) + 'px'; g.style.top = (e.clientY - r.top) + 'px';
      t.appendChild(g); setTimeout(() => g.remove(), 1200);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => t.addEventListener(ev, up));
  });
  $$('.tier').forEach((t) => t.addEventListener('click', () => {
    hap(); const was = order.tier; const target = formTarget(); order.tier = order.tier === t.dataset.id ? null : t.dataset.id;
    if (was && order.tier) $$('#chosenLine, #checkoutBtn').forEach((el) => el.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 500, easing: 'ease' }));
    renderOrder(); panel._fresh = false;
    // opening: once the form starts to open, glide down so its title sits near the top of the screen
    if (!was && order.tier) glideTo(target);
  }));
  $('#rushChips').addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return; hap(); order.rush = b.dataset.r; renderOrder(); });
  const seg = $('.seg');
  $$('.seg button').forEach((b) => b.addEventListener('click', () => {
    hap(); order.mood = b.dataset.mood; seg.dataset.mood = order.mood;
    $$('.seg button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
    $$('.mood-lines div').forEach((d) => d.classList.toggle('on', d.dataset.line === order.mood));
  }));
  seg.dataset.mood = 'cry';

  /* ---------- player ---------- */
  const P = { idx: 0, playing: false, prog: 0, scrub: false, open: 0, started: false };
  const hasFiles = C.beats.some((b) => b.file);
  const audio = new Audio(); audio.preload = 'auto'; audio.crossOrigin = 'anonymous';
  let actx, gain, analyser, freq, demoLast = 0;

  const ensureAudio = () => {
    if (actx || !hasFiles) return;
    try {
      actx = new (window.AudioContext || window.webkitAudioContext)();
      const src = actx.createMediaElementSource(audio);
      gain = actx.createGain(); gain.gain.value = 0;
      analyser = actx.createAnalyser(); analyser.fftSize = 512; analyser.smoothingTimeConstant = 0.6;
      freq = new Uint8Array(analyser.frequencyBinCount);
      src.connect(gain); gain.connect(analyser); analyser.connect(actx.destination);
      hero.classList.add('reactive'); document.body.classList.add('reactive-audio');
    } catch (_) { actx = null; }
  };
  const fade = (to, ms) => new Promise((res) => {
    if (gain && actx) { const t = actx.currentTime; gain.gain.cancelScheduledValues(t); gain.gain.setValueAtTime(gain.gain.value, t); gain.gain.linearRampToValueAtTime(to, t + ms / 1000); setTimeout(res, ms); }
    else { audio.volume = to; res(); }
  });
  const cur = () => C.beats[P.idx];
  const dur = () => (audio.duration && isFinite(audio.duration)) ? audio.duration : toSec(cur().len);

  const MIST_PAL = ['214,166,118', '176,158,214', '122,178,186', '130,168,214', '222,186,104', '214,150,168', '150,186,150', '206,150,120', '120,150,214'];
  let mistI = 0;
  const applyMist = () => { const m = document.documentElement; const L = MIST_PAL.length;
    m.style.setProperty('--tint', 'rgb(' + MIST_PAL[mistI % L] + ')');
    m.style.setProperty('--tint2', 'rgb(' + MIST_PAL[(mistI + 3) % L] + ')');
    m.style.setProperty('--tint3', 'rgb(' + MIST_PAL[(mistI + 6) % L] + ')'); };
  const setMistAt = (rgb) => { const k = MIST_PAL.indexOf(rgb); if (k < 0) MIST_PAL.unshift(rgb); mistI = Math.max(0, MIST_PAL.indexOf(rgb)); applyMist(); };
  if (!reduced.matches) setInterval(() => { if (document.hidden) return; mistI = (mistI + 1) % MIST_PAL.length; applyMist(); }, 6000);
  const setBeatVars = () => { hero.style.setProperty('--beat', (60 / cur().bpm).toFixed(3) + 's'); document.documentElement.style.setProperty('--beatg', (60 / cur().bpm).toFixed(3) + 's');
    const bc = cur().tint || TINTS[cur().mood] || '130,168,214'; setMistAt(bc); document.documentElement.style.setProperty('--beatc', 'rgb(' + bc + ')');
    $$('.mist .b').forEach((b) => { const k = +b.dataset.k, i = +b.dataset.i, bs = 60 / cur().bpm; b.style.setProperty('--pulse', (bs * k).toFixed(3) + 's'); b.style.setProperty('--pdelay', (i * bs / 2).toFixed(3) + 's'); }); };

  const load = (i) => { P.idx = i; P.open = i; P.prog = 0; if (cur().file) { audio.src = cur().file; } setBeatVars(); renderPlayer(); };
  const play = async (i, fresh) => {
    if (i !== undefined && (i !== P.idx || fresh)) { if (P.playing && cur().file) await fade(0, 250); load(i); }
    P.playing = true; P.started = true;
    if (cur().file) { ensureAudio(); if (actx && actx.state === 'suspended') actx.resume(); try { await audio.play(); } catch (_) {} fade(1, 600); }
    demoLast = performance.now(); renderPlayer();
  };
  const pause = async () => { P.playing = false; renderPlayer(); if (cur().file && !audio.paused) { await fade(0, 450); if (!P.playing) audio.pause(); } };
  const next = () => play((P.idx + 1) % C.beats.length, true);
  audio.addEventListener('ended', next);
  const seekTo = (p) => { P.prog = clamp(p); if (cur().file && audio.duration) audio.currentTime = P.prog * audio.duration; paint(); };

  const renderPlayer = () => {
    body.classList.toggle('playing', P.playing); hero.classList.toggle('playing', P.playing);
    // a row that stops being the playing one closes its "put a song on it / just the beat" choice
    rows.forEach((r, i) => { if (i !== P.idx && r.classList.contains('choosing')) { r.classList.remove('choosing', 'leasing'); const u = $('.use-in', r); if (u) u.setAttribute('aria-expanded', 'false'); const lf = $('.lease-form', r); if (lf) lf.hidden = true; } });
    rows.forEach((r, i) => { r.classList.toggle('cur', i === P.idx); r.classList.toggle('open', i === P.open); $('.panel', r).classList.toggle('open', i === P.open);
      $('.beat', r).setAttribute('aria-label', (i === P.idx && P.playing ? 'pause ' : 'play ') + C.beats[i].name); });
    $('#descRow').classList.toggle('open', P.open === 'desc'); $('.panel', $('#descRow')).classList.toggle('open', P.open === 'desc'); $('#descBtn').setAttribute('aria-expanded', String(P.open === 'desc'));
    $('#barName').textContent = cur().name;
    document.title = P.playing ? cur().name + ' · songw@ter' : 'songw@ter: songs that flow';
    const lbl = P.playing ? 'pause beat' : 'play beat'; $('#barPlay').setAttribute('aria-label', lbl); $('#lineBtn').setAttribute('aria-label', lbl);
    paint();
  };
  const bar = $('#bar');
  const paint = () => {
    const pct = (P.prog * 100).toFixed(2);
    $('#blueLine').style.clipPath = `inset(-60px ${(100 - pct).toFixed(2)}% -60px 0)`;
    $('#barFill').style.width = pct + '%'; $('#barWater').style.width = pct + '%';
    rows.forEach((r, i) => { $('.bline i', r).style.width = (i === P.idx ? pct : 0) + '%'; $('.rfill', r).style.width = (i === P.idx ? pct : 0) + '%'; });
    $('#seek').value = Math.round(P.prog * 1000);
    const t = fmt(P.prog * dur()) + ' / ' + cur().len;
    $('#caption').textContent = P.scrub ? t : (P.playing ? 'now playing · ' + cur().name + ' · drag the line to skim' : 'tap the line to play my beats');
    const bt = $('#barText');
    if (bar.classList.contains('scrubbing')) { bt.classList.add('time'); bt.innerHTML = `<b>${fmt(P.prog * dur())}</b><span> / ${esc(cur().len)}</span>`; }
    else if (bt.classList.contains('time')) { bt.classList.remove('time'); bt.innerHTML = `<b id="barName">${esc(cur().name)}</b><span> · Rainy Keys</span>`; }
  };

  // frame loop: progress + audio-reactive mist
  let kick = 0, bassAvg = 0, bassPk = 0, deadFrames = 0;
  const loop = (now) => {
    if (P.playing && !P.scrub && !bar.classList.contains('scrubbing')) {
      if (cur().file && audio.duration) P.prog = audio.currentTime / audio.duration;
      else if (!cur().file) { P.prog += (now - demoLast) / 1000 / toSec(cur().len); if (P.prog >= 1) { next(); } }
      paint();
    }
    demoLast = now;
    if (analyser && P.playing) {
      // follow the kick, not the loudness: compare the bass to its own recent average so every beat breathes, loud or soft
      analyser.getByteFrequencyData(freq);
      let s = 0; for (let i = 1; i < 5; i++) s += freq[i];
      // some phones hand back silence to the analyser: then fall back to the tempo pulse so the mist still moves
      if (!audio.paused && audio.currentTime > 1.5) { deadFrames = s === 0 ? deadFrames + 1 : 0; if (deadFrames > 90) { hero.classList.remove('reactive'); document.body.classList.remove('reactive-audio'); analyser = null; } }
      const lvl = s / (4 * 255);
      bassAvg = bassAvg ? bassAvg * 0.96 + lvl * 0.04 : lvl;
      bassPk = Math.max(lvl, bassPk * 0.995);
      const v = Math.min(1, Math.max(0, (lvl - bassAvg) / Math.max(0.04, bassPk - bassAvg)));
      kick = v > kick ? v : kick * 0.9;
      document.documentElement.style.setProperty('--kick', kick.toFixed(3));
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  // controls
  rows.forEach((r, i) => {
    // drag sideways across the playing row to skim it (like the line up top); a plain tap still plays / pauses
    let rd = null, rowSkip = false;
    const beatBtn = $('.beat', r);
    beatBtn.addEventListener('pointerdown', (e) => { if (i !== P.idx) return; rd = { x: e.clientX, y: e.clientY, rect: r.getBoundingClientRect(), on: false, id: e.pointerId }; });
    beatBtn.addEventListener('pointermove', (e) => {
      if (!rd) return;
      const dx = e.clientX - rd.x, dy = e.clientY - rd.y;
      if (!rd.on) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { rd = null; return; } if (Math.abs(dx) > 8) { rd.on = true; P.scrub = true; r.classList.add('skimming'); try { beatBtn.setPointerCapture(rd.id); } catch (_) {} } }
      if (rd && rd.on) seekTo((e.clientX - rd.rect.left) / rd.rect.width);
    });
    const rowUp = () => { if (rd && rd.on) { rowSkip = true; setTimeout(() => (rowSkip = false), 400); P.scrub = false; r.classList.remove('skimming'); paint(); } rd = null; };
    beatBtn.addEventListener('pointerup', rowUp); beatBtn.addEventListener('pointercancel', rowUp);
    beatBtn.addEventListener('click', () => { if (rowSkip) return; hap(); if (i === P.idx && P.playing) pause(); else play(i, i !== P.idx); });
    $('.use', r) && $('.use', r).addEventListener('click', () => { order.used = i; order.tier = 'song'; renderOrder(); });
    // "use this beat" now asks: put a song on it, or just the beat
    const useIn = $('.use-in', r), ch = $('.choose', r), lf = $('.lease-form', r);
    useIn.addEventListener('click', (e) => { e.preventDefault(); hap(); const on = !r.classList.contains('choosing');
      rows.forEach((o) => { if (o !== r) { o.classList.remove('choosing', 'leasing'); $('.use-in', o).setAttribute('aria-expanded', 'false'); } });
      r.classList.toggle('choosing', on); useIn.setAttribute('aria-expanded', String(on)); $('.inl', r).setAttribute('aria-hidden', String(!on)); $$('.inl button', r).forEach((x) => (x.tabIndex = on ? 0 : -1)); if (!on) { r.classList.remove('leasing'); leaseReveal(lf, false); } });
    // inline choice: "song $149 · beat $29" sits where "use this beat" was; the row never grows (only the lease note opens)
    $('.i-song', r).addEventListener('click', (e) => { e.stopPropagation(); $('.pick-song', r).click(); });
    $('.i-beat', r).addEventListener('click', (e) => { e.stopPropagation(); $('.pick-lease', r).click(); });
    $('.i-x', r).addEventListener('click', (e) => { e.stopPropagation(); if (r.classList.contains('choosing')) useIn.click(); });
    $('.pick-song', r).addEventListener('click', () => { hap(); r.classList.remove('choosing', 'leasing'); order.used = i; order.tier = 'song'; renderOrder();
      setTimeout(() => $('#orderPanel').scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' }), 300); });
    $('.pick-lease', r).addEventListener('click', () => { hap(); const show = lf.hidden; r.classList.toggle('leasing', show); leaseReveal(lf, show); if (show) setTimeout(() => { const em = $('input[type=email]', lf); if (matchMedia('(hover:hover)').matches) em.focus({ preventScroll: true }); }, 500); });
    lf.addEventListener('submit', async (e) => {
      e.preventDefault(); const em = $('input[type=email]', lf), go = $('.lease-go', lf);
      const ok = $('.lease-ok input', lf); if (!ok.checked) { ok.focus(); $('.lease-ok', lf).animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(0)' }], { duration: 320, easing: 'ease' }); toast('tick the box: it\u2019s a lease, not the rights'); return; }
      if (!/^\S+@\S+\.\S+$/.test(em.value)) { em.focus(); toast('add your email so i can send the beat'); return; }
      const link = (C.checkout || {}).lease; if (!link) { toast('beat leases open soon. message me and i\u2019ll send it'); return; }
      if (go.classList.contains('filling')) return; hap(); go.classList.add('filling');
      const saved = await send('order', { song: 'lease', price: (C.lease || {}).price || '$29', for: C.beats[i].name, email: em.value, beat: C.beats[i].name, details: { mode: 'lease \u00b7 agreed: no rights' } });
      if (!saved || !saved.id) { go.classList.remove('filling'); toast('couldn\u2019t start checkout. try again in a sec'); return; }
      document.documentElement.classList.add('leaving'); await new Promise((res) => setTimeout(res, reduced.matches ? 0 : 420));
      try { sessionStorage.setItem('sw_last', JSON.stringify({ kind: 'lease', id: saved.id, name: C.beats[i].name })); } catch (_) {}
      location.href = link + (link.includes('?') ? '&' : '?') + 'prefilled_email=' + encodeURIComponent(em.value) + '&client_reference_id=' + encodeURIComponent(saved.id);
    });
  });
  // "or describe the beat" now goes straight to the order form's music card (one place to describe it, no repeat)
  $('#descBtn').addEventListener('click', () => {
    hap(); order.used = null; order.tier = 'beat'; if (order.mode !== 'pick') order.mode = 'pick';
    $$('[data-k=mode] .chip').forEach((c) => c.setAttribute('aria-checked', String(c.dataset.v === 'pick')));
    renderOrder();
    setTimeout(() => {
      const m = $('.music'); if (!m) return;
      const top = m.getBoundingClientRect().top + scrollY - Math.min(110, innerHeight * 0.14);
      scrollTo({ top, behavior: reduced.matches ? 'auto' : 'smooth' });
      setTimeout(() => m.animate([{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 0 rgba(0,102,204,0)' }, { boxShadow: 'inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 3px rgba(0,102,204,.22)' }, { boxShadow: 'inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 0 rgba(0,102,204,0)' }], { duration: 1600, easing: 'ease' }), 700);
    }, 450);
  });
  // tap anywhere else closes the inline choice (not while the lease note is open)
  document.addEventListener('pointerdown', (e) => { rows.forEach((r) => { if (r.classList.contains('choosing') && !r.classList.contains('leasing') && !r.contains(e.target)) { r.classList.remove('choosing'); $('.use-in', r).setAttribute('aria-expanded', 'false'); $('.inl', r).setAttribute('aria-hidden', 'true'); } }); }, true);
  $('#barPlay').addEventListener('click', () => { hap(); P.playing ? pause() : play(); });
  $('#barNext').addEventListener('click', () => { hap(); next(); });
  $('#seek').addEventListener('input', (e) => seekTo(e.target.value / 1000));

  // hero line: tap = play/pause, drag = skim
  const lineBtn = $('#lineBtn'); let hd = null, skipClick = false;
  // pluck: the string ripples out from where you touch it
  const plk = $('#pluck'); let plRaf = 0;
  const pluck = (cx) => {
    if (reduced.matches || !plk) return;
    const r = lineBtn.getBoundingClientRect(); const x0 = clamp((cx - r.left) / r.width) * 600; const t0 = performance.now();
    cancelAnimationFrame(plRaf);
    const step = (now) => {
      const t = (now - t0) / 1000; if (t > 1.3) { plk.setAttribute('opacity', '0'); return; }
      const amp = 12 * Math.exp(-t / 0.32), spread = 40 + t * 520; let d = '';
      for (let x = 0; x <= 600; x += 5) { const dx = x - x0; const env = Math.exp(-(dx * dx) / (2 * spread * spread)); const y = 50 + amp * env * Math.sin(Math.abs(dx) / 18 - t * 26); d += (x ? ' L' : 'M') + x + ' ' + y.toFixed(2); }
      plk.setAttribute('d', d); plk.setAttribute('opacity', String(Math.max(0, Math.min(.6, 1.5 - t))));
      plRaf = requestAnimationFrame(step);
    };
    plRaf = requestAnimationFrame(step);
  };
  lineBtn.addEventListener('pointerdown', (e) => { pluck(e.clientX); hd = { x: e.clientX, r: lineBtn.getBoundingClientRect(), moved: false }; try { lineBtn.setPointerCapture(e.pointerId); } catch (_) {} });
  lineBtn.addEventListener('pointermove', (e) => { if (!hd) return; if (!hd.moved && Math.abs(e.clientX - hd.x) > 6) { hd.moved = true; P.scrub = true; } if (hd.moved) seekTo((e.clientX - hd.r.left) / hd.r.width); });
  const heroUp = () => { if (hd && hd.moved) { skipClick = true; setTimeout(() => (skipClick = false), 400); P.scrub = false; paint(); } hd = null; };
  lineBtn.addEventListener('pointerup', heroUp); lineBtn.addEventListener('pointercancel', heroUp);
  lineBtn.addEventListener('click', () => { if (skipClick) return; hap(); P.playing ? pause() : play(); });

  // play bar: press & hold to scrub
  let bd = null, holdT;
  // tap the bar: it glides into a small icon in the corner (music keeps playing). tap the icon to bring it back.
  const flip = (change) => {
    const a = bar.getBoundingClientRect(); change(); const b = bar.getBoundingClientRect();
    const dx = a.right - b.right;
    if (Math.abs(dx) > 1 && bar.animate && !reduced.matches) bar.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(0.22,1,0.36,1)' });
  };
  const setMini = (on) => { if (dock.classList.contains('mini') === on) return; hap(); dock.classList.toggle('mini', on); bar.setAttribute('aria-label', on ? 'play or pause the music. hold to open the player' : ''); };
  // the full bar only stays out while it's being used, then tucks back into the flame
  let tuckT; const scheduleTuck = () => { clearTimeout(tuckT); tuckT = setTimeout(() => { if (bd || dock.classList.contains('docked') || bar.matches(':hover')) return scheduleTuck(); setMini(true); }, 5000); };
  bar.addEventListener('pointerleave', () => { if (!dock.classList.contains('mini')) scheduleTuck(); });
  bar.addEventListener('keydown', (e) => { if (isMini() && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); hap(); P.playing ? pause() : play(); } });
  const isMini = () => dock.classList.contains('mini') && !dock.classList.contains('docked');
  bar.addEventListener('pointerdown', (e) => {
    clearTimeout(tuckT);
    if (isMini()) { bd = { mini: true, held: false }; clearTimeout(holdT); holdT = setTimeout(() => { if (bd && bd.mini) { bd.held = true; setMini(false); scheduleTuck(); } }, 420); return; }
    if (e.target.closest('button, a')) return; const r = bar.getBoundingClientRect(); bd = { r, on: false, x: e.clientX, t: performance.now() };
    try { bar.setPointerCapture(e.pointerId); } catch (_) {}
    clearTimeout(holdT); holdT = setTimeout(() => { if (!bd) return; bd.on = true; bar.classList.add('scrubbing'); hap(); paint(); }, 240);
  });
  bar.addEventListener('pointermove', (e) => { if (bd && bd.on) seekTo((e.clientX - bd.r.left - 26) / (bd.r.width - 52)); });
  const barUp = (e) => {
    clearTimeout(holdT);
    if (bd && bd.mini) { if (e.type === 'pointerup' && !bd.held) { hap(); P.playing ? pause() : play(); } bd = null; return; }
    if (bd && bd.on) { bar.classList.remove('scrubbing'); paint(); scheduleTuck(); }
    else if (bd && e.type === 'pointerup' && performance.now() - bd.t < 240 && Math.abs(e.clientX - bd.x) < 8) setMini(true);
    bd = null;
  };
  bar.addEventListener('pointerup', barUp); bar.addEventListener('pointercancel', barUp);

  // first visit: demo plays silently; real audio starts on the first tap anywhere (browser rule)
  load(0);
  if (!hasFiles && !reduced.matches) play();
  if (hasFiles) {
    const kickoff = (e) => { if (!P.started && !e.target.closest('.beat,#barPlay,#barNext,#lineBtn')) play(); document.removeEventListener('pointerdown', kickoff, true); };
    document.addEventListener('pointerdown', kickoff, true);
  }

  /* ---------- dock ---------- */
  const dock = $('#dock');
  const heroEl = $('.hero');
  let heroH = heroEl ? heroEl.offsetHeight : 0, docH = document.documentElement.scrollHeight, lastBottom = null, dockTick = false;
  addEventListener('resize', () => { heroH = heroEl ? heroEl.offsetHeight : 0; docH = document.documentElement.scrollHeight; });
  const onScrollNow = () => { dockTick = false; const sy = scrollY; if (sy + innerHeight > docH - 400) docH = document.documentElement.scrollHeight;
    const atBottom = innerHeight + sy >= docH - 36;
    const away = !atBottom && heroEl && sy < heroH * 0.55; if (dock.classList.contains('away') !== !!away) dock.classList.toggle('away', !!away);
    if (dock.classList.contains('docked') !== atBottom) { if (dock.classList.contains('mini')) flip(() => dock.classList.toggle('docked', atBottom)); else dock.classList.toggle('docked', atBottom); }
    if (lastBottom !== atBottom) { lastBottom = atBottom; $$('.circle').forEach((c) => (c.tabIndex = atBottom ? 0 : -1)); } };
  const onScroll = () => { if (!dockTick) { dockTick = true; requestAnimationFrame(onScrollNow); } };
  addEventListener('scroll', onScroll, { passive: true }); onScrollNow();
  new ResizeObserver(() => { docH = document.documentElement.scrollHeight; heroH = heroEl ? heroEl.offsetHeight : 0; }).observe(document.body);
  $('#toTop').addEventListener('click', () => { hap(); glideTo(0); });
  $$('footer nav a[href="#beats"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); hap(); const el = $('#beats'); if (el) glideTo(el.getBoundingClientRect().top + scrollY - Math.min(90, innerHeight * 0.1)); }));
  // "songs" (footer) and the music-note circle start an order: open the full song form and glide to it
  const startOrder = (e) => {
    if (e) e.preventDefault(); hap();
    // from up top: no wait. the form starts opening and the page glides straight to it in one move
    if (!order.tier && !reduced.matches) {
      const target = formTarget(); order.tier = 'song'; renderOrder();
      glideTo(target); return;
    }
    if (!order.tier) { order.tier = 'song'; renderOrder(); }
    setTimeout(() => {
      $('#orderPanel').scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
      setTimeout(() => { const f = $('#orderForm input[name="for"]'); if (f && matchMedia('(hover:hover)').matches) f.focus({ preventScroll: true }); }, 900);
    }, 560);
  };
  $('#toOrder').addEventListener('click', startOrder);
  $$('footer nav a[href="#songs"], .hero-cta').forEach((a) => a.addEventListener('click', startOrder));

  /* ---------- lyric video in the phone (one or more example songs) ---------- */
  const lv = $('#lv'), scr = $('#lyricScreen');
  const AVA = { name: 'ava', lines: ['ava, you walked in like morning', 'and the whole room learned your name', 'you laugh before the joke is over', 'and somehow i do the same', 'so here is a song, only yours', 'nobody else gets this one', 'ava, ava', 'you are my favorite kind of sun'] };
  const SONGS = (Array.isArray(C.lyric) ? C.lyric : [C.lyric || {}]).map((s) => (s && s.lines ? s : Object.assign({}, AVA, s)));
  // a real example song sings its own name, so the phone keeps it (the live name still shows under the field)
  const LY = { lines: SONGS.some((s) => s.file && s !== AVA && (Array.isArray(C.lyric) || (C.lyric && C.lyric.lines))) };
  let si = 0, lines = [], total = 0, words = [], lrows = [], t = 0, lyricEnd = 0, end = 0; const introEnd = 8;
  const la = new Audio(); la.preload = 'metadata'; let fadeT = null, demoTimer = null, playing = false;
  const playable = () => { const S = SONGS[si]; return !!(S.file && S.words && S.words.length === total); };
  let dots = [];
  if (SONGS.length > 1) {
    const d = document.createElement('div'); d.className = 'lvdots';
    d.innerHTML = SONGS.map((S, i) => `<button type="button" aria-label="${esc(S.name)} song"><i></i></button>`).join('');
    scr.appendChild(d); dots = [...d.children];
    dots.forEach((btn, i) => btn.addEventListener('click', (e) => { e.stopPropagation(); if (i !== si) { hap(); go(i); } }));
  }
  const build = () => {
    const S = SONGS[si], nameW = S.name.split(' ').map((x) => x.replace(/[^a-zé]/g, ''));
    lines = S.lines.map((l) => l.split(' ')); total = lines.reduce((n, l) => n + l.length, 0);
    lv.innerHTML = `<div class="card" id="lvIntro"><div class="a">a song for</div><div class="n">${esc(S.name)}</div></div>
    <div class="scroll" id="lvScroll"><div class="rows" id="lvRows">${lines.map((l) => `<div class="row">${l.map((w) => `<span class="${nameW.includes(w.replace(/[^a-zé]/g, '')) ? 'name' : ''}">${esc(w)}</span>`).join('')}</div>`).join('')}</div></div>
    <div class="card" id="lvOutro"><div class="w">songw<span class="at">@</span>ter</div><div class="t">songs that flow</div></div>`;
    words = $$('#lvRows span'); lrows = $$('#lvRows .row'); lyricEnd = introEnd + total + 10; end = lyricEnd + 10;
    dots.forEach((btn, i) => btn.classList.toggle('on', i === si));
    if (playable()) {
      if (la.getAttribute('src') !== S.file) la.src = S.file;
      scr.classList.add('hearable'); scr.setAttribute('role', 'button'); scr.setAttribute('tabindex', '0'); scr.setAttribute('aria-label', 'hear the ' + S.name + ' song');
    } else { scr.classList.remove('hearable'); scr.removeAttribute('role'); scr.removeAttribute('tabindex'); scr.removeAttribute('aria-label'); }
  };
  const lvPaint = () => {
    const sung = Math.max(0, t - introEnd); let count = 0, curLine = 0;
    lines.forEach((l, li) => { if (sung > count) curLine = li; count += l.length; });
    words.forEach((w, i) => w.classList.toggle('on', i < sung));
    lrows.forEach((r, li) => { const d = li - curLine; const op = d < -2 ? 0 : d === -2 ? 0.12 : d === -1 ? 0.3 : d === 0 ? 1 : Math.max(0.18, 0.62 - d * 0.11);
      r.style.opacity = op; r.style.transform = `scale(${(d === 0 ? 1 : 0.96).toFixed(2)})`; });
    $('#lvRows').style.transform = `translateY(${160 - curLine * 73}px)`;
    $('#lvIntro').style.opacity = t < introEnd ? 1 : 0; $('#lvScroll').style.opacity = t >= introEnd && t < lyricEnd ? 1 : 0; $('#lvOutro').style.opacity = t >= lyricEnd ? 1 : 0;
  };
  const lfade = (to, ms, done) => { clearInterval(fadeT); const from = la.volume, t0 = performance.now(); fadeT = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); la.volume = from + (to - from) * k; if (k >= 1) { clearInterval(fadeT); done && done(); } }, 30); };
  const syncPaint = () => {
    if (!playing) return;
    const ws = SONGS[si].words, ct = la.currentTime; let n = 0; while (n < ws.length && ws[n] <= ct) n++;
    t = ct < ws[0] - 0.3 ? 0 : (ct > ws[ws.length - 1] + 4 ? lyricEnd : introEnd + n); lvPaint();
    if (!la.paused) requestAnimationFrame(syncPaint);
  };
  const startDemo = () => {
    clearInterval(demoTimer);
    if (reduced.matches) { t = introEnd + total; lvPaint(); return; }
    demoTimer = setInterval(() => {
      if (t >= end) { if (SONGS.length > 1) { go((si + 1) % SONGS.length); return; } t = 0; } else t += 1;
      lvPaint();
    }, 360);
  };
  // switch songs: fade any playing audio, cross-fade the screen, start the new song's loop
  const go = (i) => {
    clearInterval(demoTimer);
    const swap = () => { lv.style.opacity = 0; setTimeout(() => { si = i; build(); t = 0; lvPaint(); lv.style.opacity = 1; startDemo(); }, 450); };
    if (!la.paused) lfade(0, 500, () => { la.pause(); playing = false; scr.classList.remove('on'); swap(); }); else swap();
  };
  const toggle = () => {
    if (!playable()) return; hap();
    if (la.paused) { if (P.playing) pause(); clearInterval(demoTimer); la.volume = 0; la.play().then(() => { playing = true; lfade(1, 900); scr.classList.add('on'); requestAnimationFrame(syncPaint); }).catch(() => {}); }
    else lfade(0, 700, () => { la.pause(); playing = false; scr.classList.remove('on'); startDemo(); });
  };
  scr.addEventListener('click', toggle); scr.addEventListener('keydown', (e) => { if (e.target === scr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(); } });
  la.addEventListener('ended', () => { playing = false; scr.classList.remove('on'); t = lyricEnd; lvPaint(); startDemo(); });
  lv.style.transition = 'opacity .45s ease';
  build(); lvPaint(); startDemo();

  /* ---------- forms ---------- */
  // sends to the songw@ter function; returns { id, ref } on success, null on failure
  const send = async (kind, data, files) => {
    if (!C.formEndpoint) return null;
    try {
      let res;
      if (files && files.length) {
        const fd = new FormData(); fd.append('payload', JSON.stringify({ kind, ...data }));
        files.forEach((a, i) => fd.append('file' + i, a.blob, a.name));
        res = await fetch(C.formEndpoint, { method: 'POST', body: fd });
      } else res = await fetch(C.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, ...data }) });
      if (!res.ok) return null; return await res.json();
    } catch (_) { return null; }
  };
  $('#orderForm').addEventListener('submit', async (e) => {
    e.preventDefault(); const f = e.target;
    if (!f.for.value.trim()) { f.for.focus(); toast('tell me who or what it’s for'); return; }
    if (!/^\S+@\S+\.\S+$/.test(f.email.value)) { f.email.focus(); toast('add the email the song goes to'); return; }
    hap();
    const s = C.songs.find((x) => x.id === order.tier);
    const rr = RUSH.find((x) => x.id === order.rush) || RUSH[0];
    const ownBeat = typeof order.used === 'number' || order.used === 'desc';
    const feel = order.mode === 'feel';
    const details = feel ? { mode: 'rainy keys picks genre & direction', vibe: f.vibe.value } : { genre: ownBeat ? '' : order.genre, speed: ownBeat ? '' : order.speed, bpm: ownBeat ? '' : f.bpm.value.replace(/\D/g, ''), era: order.era };
    if (s.id === 'song') Object.assign(details, feel ? {} : { voice: order.voice }, { lyrics: order.lyrics, say_name: f.say_name.value, must_say: f.must_say.value });
    if (s.id === 'beat') Object.assign(details, feel ? {} : { sounds: order.sounds.join(', ') }, { ref: f.ref.value });
    const data = { details, song: s.id, price: priceOf(s) + (order.rush ? ' · rush ' + rr.label : ''), mood: s.id === 'beat' ? '' : order.mood, attachments: atts.map((a) => a.name), for: f.for.value, occasion: s.id === 'beat' ? '' : f.occasion.value, story: f.story.value, email: f.email.value,
      beat: order.used === 'desc' ? { describe: desc, bpm: $('#descBpm').value.replace(/\D/g, ''), notes: $('#descText').value } : (typeof order.used === 'number' ? C.beats[order.used].name : null) };
    data.website = f.website ? f.website.value : '';
    pending = { data, s, f };
    openReview(data, s);
  });

  // ---------- the stack: show them what's in their song before they pay ----------
  let pending = null, rFocus;
  const KIT = {
    'r&b': ['keys', 'bass', 'drums', 'pads'], pop: ['synths', 'bass', 'drums', 'piano'], 'hip-hop': ['808s', 'drums', 'keys', 'sample'],
    gospel: ['organ', 'piano', 'bass', 'drums', 'choir'], soul: ['rhodes', 'horns', 'bass', 'drums'], country: ['acoustic guitar', 'steel guitar', 'bass', 'drums'],
    acoustic: ['acoustic guitar', 'piano', 'percussion'], 'lo-fi': ['dusty piano', 'soft drums', 'bass', 'vinyl'],
    afrobeats: ['percussion', 'bass', 'guitar', 'synths'], 'piano soul': ['piano', 'bass', 'soft drums', 'strings'],
  };
  const ERA_DRUMS = { '70s': 'live drums', '80s': 'drum machine', '90s': 'boom bap' };
  const stackFor = (data, s) => {
    const d = data.details || {}; let genre = d.genre, lanes;
    if (typeof order.used === 'number') genre = C.beats[order.used].mood;
    if (order.used === 'desc') genre = desc.genre || '';
    lanes = (KIT[genre] || ['piano', 'bass', 'drums', 'pads']).slice();
    if (s.id === 'beat' && order.sounds.length && order.mode !== 'feel') lanes = order.sounds.concat(lanes.filter((x) => !order.sounds.some((y) => x.includes(y) || y.includes(x)))).slice(0, 5);
    if (order.used === 'desc' && desc.sounds.length) lanes = desc.sounds.concat(lanes.filter((x) => !desc.sounds.some((y) => x.includes(y) || y.includes(x)))).slice(0, 6);
    if (d.era && ERA_DRUMS[d.era]) lanes = lanes.map((x) => (/^drums$|soft drums|^808s$/.test(x) && !(x === '808s' && d.era !== '90s') ? ERA_DRUMS[d.era] : x));
    if (s.id === 'song') {
      const v = d.voice === 'duet' ? 'duet vocals' : 'lead vocal';
      const top = [v]; if (['gospel', 'r&b', 'soul'].includes(genre)) top.push('harmonies');
      lanes = top.concat(lanes);
    }
    return { lanes: Array.from(new Set(lanes)).slice(0, 5), genre };
  };
  const laneWave = (seed, w = 240, h = 22) => { let d = '', r = seed; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
    for (let x = 0; x <= w; x += 3) { const a = (0.25 + 0.75 * rnd()) * (h / 2 - 2) * (0.6 + 0.4 * Math.sin(x / 19 + seed)); d += `M${x} ${(h / 2 - a).toFixed(1)}V${(h / 2 + a).toFixed(1)}`; } return d; };
  const openReview = (data, s) => {
    const d = data.details || {}; const { lanes, genre } = stackFor(data, s);
    $('#rTitle').textContent = s.id === 'song' ? 'your song.' : 'your beat.';
    const bits = d.mode ? ['for ' + data.for.trim().toLowerCase(), 'rainy decides the sound', s.id === 'song' ? d.lyrics : ''].filter(Boolean) : ['for ' + data.for.trim().toLowerCase(), genre || (typeof order.used === 'number' ? C.beats[order.used].name : ''), d.era && d.era !== 'today' ? d.era : '',
      d.bpm ? d.bpm + ' bpm' : (d.speed ? d.speed.split(' ')[0] : ''), s.id === 'song' ? (d.voice === 'duet' ? 'duet' : (d.voice || 'female') + ' voice') : '', s.id === 'song' ? d.lyrics : ''].filter(Boolean);
    $('#rSum').innerHTML = bits.map((b) => `<span>${esc(b)}</span>`).join('<i>·</i>');
    $('#rStack').classList.toggle('vibe', !!d.mode);
    if (d.mode) { const v = (d.vibe || '').trim();
      $('#rStack').innerHTML = `<div class="vc-l">your vibe</div><p class="vc-q${v ? '' : ' empty'}">${v ? '\u201c' + esc(v) + '\u201d' : 'leaving it all to me.'}</p><div class="vc-s">from here, i pick the sound.<span>\u2014 rainy keys</span></div>`;
    } else $('#rStack').innerHTML = lanes.map((name, i) => {
      const col = MIST_PAL[(i * 2 + 3) % MIST_PAL.length]; const vocal = /vocal|harmon/.test(name); const start = vocal ? (name.startsWith('harmon') ? 38 : 14) : (i % 3 === 2 ? 6 : 0);
      return `<div class="lane" style="--c:${col};--i:${i}"><div class="ln">${esc(name)}</div><div class="lc"><div class="clip" style="left:${start}%"><svg viewBox="0 0 240 22" preserveAspectRatio="none"><path d="${laneWave(i * 7 + 3)}"/></svg></div></div></div>`;
    }).join('') + '<div class="playhead" aria-hidden="true"></div>';
    $('#rGo').textContent = 'send it · checkout ' + data.price.split(' ')[0];
    rFocus = document.activeElement; const r = $('#rSheet'); r.classList.remove('built'); r.classList.add('on'); scrim.classList.add('on'); r.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => requestAnimationFrame(() => r.classList.add('built')));
    setTimeout(() => $('#rGo').focus({ preventScroll: true }), 450);
  };
  const closeR = () => { const r = $('#rSheet'); if (!r.classList.contains('on')) return; r.classList.remove('on', 'built'); scrim.classList.remove('on'); r.setAttribute('aria-hidden', 'true'); rFocus && rFocus.focus && rFocus.focus({ preventScroll: true }); };
  $('#closeR').addEventListener('click', closeR); $('#rBack').addEventListener('click', () => { hap(); closeR(); });
  $('#rSheet').addEventListener('keydown', (e) => { if (e.key === 'Escape') closeR(); });
  $('#rGo').addEventListener('click', async () => {
    if (!pending) return; hap(); const { data, s, f } = pending; const go = $('#rGo'); if (go.classList.contains('filling')) return;
    go.classList.add('filling');
    const [saved] = await Promise.all([send('order', data, atts), new Promise((r) => setTimeout(r, reduced.matches ? 0 : 950))]);
    if (!saved) { go.classList.remove('filling'); toast('couldn’t send that. check your connection and try again'); return; }
    setTimeout(() => go.classList.remove('filling'), 1600);
    const link = order.rush ? rushLink(s.id, order.rush) : C.checkout[s.id];
    try { const rr0 = RUSH.find((x) => x.id === order.rush) || RUSH[0]; sessionStorage.setItem('sw_last', JSON.stringify({ kind: s.id, id: saved.id, name: data.for || '', when: rr0.label })); } catch (_) {}
    if (link) { document.documentElement.classList.add('leaving'); await new Promise((r) => setTimeout(r, reduced.matches ? 0 : 420)); location.href = link + (link.includes('?') ? '&' : '?') + 'prefilled_email=' + encodeURIComponent(f.email.value) + '&client_reference_id=' + encodeURIComponent(saved.id); }
    else { closeR(); toast('got it · checkout opens soon'); }
  });

  // contact sheet
  const sheet = $('#sheet'), scrim = $('#scrim'), topics = $('#topics');
  let topic = 'a question';
  topics.innerHTML = ['a question', 'a big order', 'a business jingle', 'a collab'].map((x) => `<button type="button" class="chip" role="radio" aria-checked="${x === topic}" data-v="${x}">${x}</button>`).join('');
  $$('.chip', topics).forEach((c) => c.addEventListener('click', () => { topic = c.dataset.v; $$('.chip', topics).forEach((x) => x.setAttribute('aria-checked', String(x === c))); }));
  let lastFocus;
  const openSheet = () => { hap(); lastFocus = document.activeElement; $('#contactForm').hidden = false; $('#sent').hidden = true; sheet.classList.add('on'); scrim.classList.add('on'); sheet.setAttribute('aria-hidden', 'false'); setTimeout(() => $('#contactForm input').focus({ preventScroll: true }), 400); };
  const closeSheet = () => { sheet.classList.remove('on'); scrim.classList.remove('on'); sheet.setAttribute('aria-hidden', 'true'); lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); };
  $('#contactLink').addEventListener('click', openSheet);
  $('#closeSheet').addEventListener('click', closeSheet); scrim.addEventListener('click', closeSheet);
  // questions live in their own sheet, opened from the footer
  const qSheet = $('#qSheet'); let qFocus;
  const openQ = () => { hap(); qFocus = document.activeElement; qSheet.classList.add('on'); scrim.classList.add('on'); qSheet.setAttribute('aria-hidden', 'false'); setTimeout(() => { const f = $('#qSheet summary'); f && f.focus({ preventScroll: true }); }, 400); };
  const closeQ = () => { if (!qSheet.classList.contains('on')) return; qSheet.classList.remove('on'); scrim.classList.remove('on'); qSheet.setAttribute('aria-hidden', 'true'); qFocus && qFocus.focus && qFocus.focus({ preventScroll: true }); };
  $('#qLink').addEventListener('click', openQ); $('#closeQ').addEventListener('click', closeQ); scrim.addEventListener('click', closeQ);
  qSheet.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeQ(); }); $('#doneBtn').addEventListener('click', closeSheet);
  sheet.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });
  $('#contactForm').addEventListener('submit', async (e) => {
    e.preventDefault(); const f = e.target;
    if (!/^\S+@\S+\.\S+$/.test(f.email.value)) { f.email.focus(); toast('add your email so i can write back'); return; }
    hap(); const ok = await send('contact', { topic, name: f.name.value, email: f.email.value, message: f.message.value, website: f.website ? f.website.value : '' });
    if (!ok) { toast('couldn’t send that. try again in a sec'); return; }
    // the form melts away, then "sent" rises in its place
    const done = () => { f.hidden = true; f.style.opacity = ''; f.style.transform = ''; $('#sent').hidden = false; f.reset(); };
    if (reduced.matches || !f.animate) done(); else f.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-8px)' }], { duration: 320, easing: 'ease', fill: 'forwards' }).onfinish = done;
  });

  // coming back from checkout (back button): undo the fade
  addEventListener('pageshow', () => document.documentElement.classList.remove('leaving'));

  { const rays = $('.hero>.rays'); if (rays && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => rays.classList.toggle('still', !e.isIntersecting)).observe($('.hero') || rays); }

  // headline: rotate the last word (business → film → show → commercial)
  const rotWords = $$('#rot > span');
  if (rotWords.length && !reduced.matches) {
    let ri = 0;
    setTimeout(() => setInterval(() => {
      if (document.hidden) return;
      const prev = rotWords[ri]; ri = (ri + 1) % rotWords.length; const nxt = rotWords[ri];
      prev.classList.remove('on'); prev.classList.add('out');
      setTimeout(() => prev.classList.remove('out'), 1100);
      nxt.classList.add('on');
    }, 2800), 3600);
  }

  // scroll effects fallback: same motion as the CSS scroll timelines, driven by JS
  if (!(window.CSS && CSS.supports('animation-timeline: view()')) && !reduced.matches) {
    document.documentElement.classList.add('jsscroll');
    const ranges = { rv: [0, .30], rv2: [.10, .38], zm: [0, .40] };
    const smooth = (t) => t * t * (3 - 2 * t);
    let ticking = false;
    // read every position first, then write only what changed: one layout per frame instead of dozens
    const rvsEls = $$('.rvs'), rvEls = $$('.rv, .rv2, .zm'), heroOut = $$('.heroout');
    const kinds = rvEls.map((el) => el.classList.contains('zm') ? 'zm' : el.classList.contains('rv2') ? 'rv2' : 'rv');
    const last = new Map();
    const put = (el, v) => { const s = v.toFixed(3); if (last.get(el) !== s) { last.set(el, s); el.style.setProperty('--p', s); } };
    const update = () => {
      ticking = false;
      const vh = innerHeight, sy = scrollY;
      const a1 = rvsEls.map((el) => el.getBoundingClientRect()), a2 = rvEls.map((el) => el.getBoundingClientRect());
      rvsEls.forEach((el, i) => { const r = a1[i]; put(el, smooth(clamp((vh - r.top) / (r.height + 80)))); });
      rvEls.forEach((el, i) => { const r = a2[i]; const [a, b] = ranges[kinds[i]], span = vh + r.height; put(el, smooth(clamp(((vh - r.top) / span - a) / (b - a)))); });
      heroOut.forEach((el) => put(el, clamp(sy / 520)));
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
    update(); setTimeout(update, 300);
  }

  /* ---------- their name, live ---------- */
  const cleanName = (v) => {
    let n = String(v || '').toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9'&\- .\u00c0-\u024f]/g, '').replace(/\s+/g, ' ').trim();
    n = n.replace(/^(my|our|the)\s+/, '').replace(/^(dog|cat|pup|puppy|baby)\s+(?=\S)/, '').replace(/[ .\-']+$/, '');
    if (n.length > 16) n = (n.slice(0, 17).replace(/\s+\S*$/, '') || n.slice(0, 16));
    return n;
  };
  const nameSpans = (LY.lines ? [] : $$('#lvRows span.name')).map((el) => ({ el, tail: el.textContent.replace(/^[a-z]+/i, '') }));
  const PREV = { cry: ['you', 'walked', 'in', 'like', 'morning'], laugh: ['you', 'ate', 'my', 'fries', 'again'] };
  const namePrev = $('#namePrev'); let npT;
  const setName = (raw) => {
    const n = cleanName(raw); const show = n || 'ava';
    nameSpans.forEach(({ el, tail }) => { el.textContent = show + tail; });
    const intro = $('#lvIntro .n'); if (intro && !LY.lines) intro.textContent = show;
    $$('.tname').forEach((el) => { el.textContent = show + ', '; });
    clearTimeout(npT);
    if (!n) { namePrev.classList.remove('on'); return; }
    npT = setTimeout(() => {
      const words = [`<span class="name">${esc(n)},</span>`].concat(PREV[order.mood] || PREV.cry);
      namePrev.innerHTML = words.map((w, i) => `<span class="w" style="--i:${i}">${i ? esc(w) : w}</span>`).join(' ');
      namePrev.classList.remove('on'); void namePrev.offsetWidth; namePrev.classList.add('on');
    }, 380);
  };
  const forInput = $('#orderForm input[name="for"]');
  if (forInput) forInput.addEventListener('input', () => setName(forInput.value));
  $$('.seg [data-mood]').forEach((b) => b.addEventListener('click', () => setTimeout(() => setName(forInput.value), 0)));

  /* ---------- headlines light up word by word as you scroll ---------- */
  const litH = $$('main h2').filter((h) => !h.closest('.thanks'));
  litH.forEach((h) => {
    const walk = (node) => { [...node.childNodes].forEach((c) => {
      if (c.nodeType === 3) { const frag = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach((p) => { if (!p) return; if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(p)); else { const sp = document.createElement('span'); sp.className = 'lw'; sp.textContent = p; frag.appendChild(sp); } }); c.replaceWith(frag); }
      else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
    }); };
    walk(h); h.classList.add('litup');
  });
  litH.push(...$$('.litsteps')); $$('.litsteps').forEach((h) => h.classList.add('litup'));
  const litWs = litH.map((h) => [...h.querySelectorAll('.lw')]), litN = litH.map(() => -1); let litTick = false;
  const litUpdate = () => {
    litTick = false; const vh = innerHeight; const tops = litH.map((h) => h.getBoundingClientRect().top);
    litH.forEach((h, k) => {
      const ws = litWs[k]; if (!ws.length) return;
      const p = reduced.matches ? 1 : Math.max(0, Math.min(1, (vh * 0.92 - tops[k]) / (vh * 0.42)));
      const n = Math.round(p * ws.length); if (n === litN[k]) return; litN[k] = n; ws.forEach((w, i) => w.classList.toggle('on', i < n));
    });
  };
  addEventListener('scroll', () => { if (!litTick) { litTick = true; requestAnimationFrame(litUpdate); } }, { passive: true }); addEventListener('resize', litUpdate); litUpdate(); setTimeout(litUpdate, 400);

  /* ---------- thank-you screen (Stripe sends buyers back to /?thanks=1) ---------- */
  if (/[?&]thanks=1\b/.test(location.search)) {
    const th = $('#thanks'); let last = {}; try { last = JSON.parse(sessionStorage.getItem('sw_last') || '{}'); } catch (_) {}
    const kind = last.kind || 'song', when = last.when || '5–7 days';
    const head = kind === 'lease' ? 'thank you. your beat is on the way.' : kind === 'beat' ? 'thank you. your beat is in the works.' : 'thank you. your song is in the works.';
    const sub = kind === 'lease' ? 'your receipt is on its way to your email, and i’ll send the beat shortly. remember: it’s a lease, Rainy Keys keeps the rights.'
      : `your receipt is on its way to your email. i’ll send your ${kind === 'beat' ? 'beat' : 'song'} in ${when}${kind === 'song' ? ', with its own gift page to share' : ''}.`;
    $('#thanksH').innerHTML = head.split(' ').map((w, i) => `<span class="w" style="--i:${i}">${esc(w)}</span>`).join(' ');
    $('.thanks-sub').textContent = sub;
    if (last.id) { const o = $('#thanksOrder'); if (o) o.textContent = 'order #' + String(last.id).slice(0, 8); }
    th.hidden = false; requestAnimationFrame(() => th.classList.add('on'));
    // the homepage line plays one gentle breath, the blue fills across once, then it settles to still water
    const t1 = $('#thL1'), t2 = $('#thL2'), tb = $('#thLB'); const t0 = performance.now();
    const wv = (n, A) => { let d = ''; for (let x = 0; x <= 600; x += 5) d += (x ? ' L' : 'M') + x + ' ' + (50 + A * Math.sin(n * Math.PI * x / 600)).toFixed(2); return d; };
    const thStep = (now) => { const t = (now - t0) / 1000; const breath = Math.sin(t * 2.2) * Math.exp(-t / 1.9);
      const a1 = 30 * breath, a2 = 11 * Math.sin(t * 4.4) * Math.exp(-t / 1.5);
      const d1 = wv(3, a1); t1.setAttribute('d', d1); tb.setAttribute('d', d1); t2.setAttribute('d', wv(8, a2));
      const fill = Math.min(1, Math.max(0, (t - .3) / 2.6)); const e = 1 - Math.pow(1 - fill, 3);
      tb.style.clipPath = `inset(-60px ${(100 - e * 100).toFixed(2)}% -60px 0)`;
      if (!th.hidden && t < 7) requestAnimationFrame(thStep); };
    if (!reduced.matches) requestAnimationFrame(thStep); else { tb.style.clipPath = 'none'; }
    try { sessionStorage.removeItem('sw_last'); } catch (_) {}
    history.replaceState(null, '', location.pathname);
    $('#thanksBack').addEventListener('click', (e) => { e.preventDefault(); hap(); th.classList.remove('on'); setTimeout(() => { th.hidden = true; }, 700); });
  }

  /* ---------- water-drop taps on buttons ---------- */
  document.addEventListener('pointerdown', (e) => {
    if (reduced.matches) return;
    const el = e.target.closest('.pill, .chip, .seg button, .hero-cta'); if (!el) return;
    const r = el.getBoundingClientRect(); const d = document.createElement('span'); d.className = 'drip';
    d.style.left = (e.clientX - r.left) + 'px'; d.style.top = (e.clientY - r.top) + 'px';
    d.style.setProperty('--ds', (Math.hypot(r.width, r.height) / 6).toFixed(1));
    el.appendChild(d); setTimeout(() => d.remove(), 950);
  }, { passive: true });

  /* ---------- price cards float like they're resting on water ---------- */
  if (!reduced.matches) {
    const tiers = $$('.tier'); const t0 = performance.now();
    const bob = (now) => { const t = (now - t0) / 1000;
      tiers.forEach((el, i) => { if (el.matches(':hover')) { el.style.translate = '0 -2px'; return; }
        el.style.translate = `0 ${(Math.sin(t * 0.8) * 1.8).toFixed(2)}px`; });
      requestAnimationFrame(bob); };
    requestAnimationFrame(bob);
  }

  /* ---------- the water: surfacing intro, flashlight cursor, scroll stirs it ---------- */
  const pool = $('#pool');
  try { if (!reduced.matches && !sessionStorage.getItem('surfaced')) { document.documentElement.classList.add('surfacing'); sessionStorage.setItem('surfaced', '1'); setTimeout(() => document.documentElement.classList.remove('surfacing'), 1700); } } catch (_) {}
  if (pool && matchMedia('(hover:hover) and (pointer:fine)').matches && !reduced.matches) {
    let mx = innerWidth / 2, my = innerHeight / 2, lx = mx, ly = my, lampOn = false;
    addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; if (!lampOn) { lampOn = true; pool.classList.add('lamp-on'); } }, { passive: true });
    document.addEventListener('pointerleave', () => { lampOn = false; pool.classList.remove('lamp-on'); });
    const lampLoop = () => { lx += (mx - lx) * 0.12; ly += (my - ly) * 0.12; pool.style.setProperty('--mx', lx.toFixed(1) + 'px'); pool.style.setProperty('--my', ly.toFixed(1) + 'px'); requestAnimationFrame(lampLoop); };
    requestAnimationFrame(lampLoop);
  }
  if (pool && !reduced.matches && document.getAnimations) {
    let lastY = scrollY, lastT = performance.now(), rate = 1;
    const stir = (now) => {
      const dy = Math.abs(scrollY - lastY), dt = Math.max(16, now - lastT); lastY = scrollY; lastT = now;
      const target = 1 + Math.min(5, (dy / dt) * 2.2);
      rate += (target - rate) * (target > rate ? 0.25 : 0.04);
      pool.getAnimations({ subtree: true }).forEach((a) => { if (['caus1', 'caus2', 'causlamp'].includes(a.animationName)) a.playbackRate = rate; });
      requestAnimationFrame(stir);
    };
    requestAnimationFrame(stir);
  }

  /* ---------- custom beat: hum it or attach a sound ---------- */
  const atts = []; const MAXB = 25 * 1024 * 1024;
  const fmtS = (sec) => Math.floor(sec / 60) + ':' + String(Math.floor(sec % 60)).padStart(2, '0');
  const attList = $('#attList');
  const renderAtts = () => {
    attList.innerHTML = atts.map((a, i) => `<div class="att" data-i="${i}">
      <button type="button" class="att-play" aria-label="play ${esc(a.name)}"><svg width="12" height="12" viewBox="0 0 18 18"><path d="M5.5 3.6 L14.6 9 L5.5 14.4 Z" fill="none" stroke="#0066CC" stroke-width="1.6" stroke-linejoin="round"/></svg></button>
      <span class="att-wave" aria-hidden="true"></span>
      <span class="att-name">${esc(a.label)}</span>
      <button type="button" class="att-x" aria-label="remove ${esc(a.name)}">×</button></div>`).join('');
    $$('.att', attList).forEach((el) => {
      const a = atts[+el.dataset.i];
      $('.att-x', el).addEventListener('click', () => { hap(); if (a.audio) a.audio.pause(); URL.revokeObjectURL(a.url); atts.splice(+el.dataset.i, 1); renderAtts(); });
      $('.att-play', el).addEventListener('click', () => {
        hap(); if (!a.audio) { a.audio = new Audio(a.url); a.audio.addEventListener('ended', () => el.classList.remove('playing')); }
        if (a.audio.paused) { atts.forEach((o) => o.audio && o !== a && o.audio.pause()); $$('.att', attList).forEach((x) => x.classList.remove('playing')); if (P.playing) $('#barPlay').click(); a.audio.play(); el.classList.add('playing'); }
        else { a.audio.pause(); el.classList.remove('playing'); }
      });
    });
  };
  const addAtt = (blob, name, label) => {
    if (blob.size > MAXB) { toast('that one’s over 25 MB. try a shorter clip'); return; }
    if (atts.length >= 3) { toast('3 sounds max'); return; }
    atts.push({ blob, name, label, url: URL.createObjectURL(blob) }); renderAtts();
  };
  $('#attFile').addEventListener('change', (e) => { [...e.target.files].forEach((f) => addAtt(f, f.name, f.name.replace(/\.[^.]+$/, '').toLowerCase().slice(0, 28))); e.target.value = ''; });
  let rec = null, recChunks = [], recT0 = 0, recTimer = 0, recStream = null;
  const recBtn = $('#recBtn');
  const stopRec = () => { if (rec && rec.state !== 'inactive') rec.stop(); };
  recBtn.addEventListener('click', async () => {
    hap();
    if (rec && rec.state === 'recording') { stopRec(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast('recording isn’t supported here. attach a voice memo instead'); return; }
    try { recStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false } }); }
    catch (_) { toast('mic is off. allow it, or attach a voice memo'); return; }
    if (P.playing) $('#barPlay').click();
    const type = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find((t) => MediaRecorder.isTypeSupported(t)) || '';
    rec = new MediaRecorder(recStream, type ? { mimeType: type } : undefined); recChunks = [];
    rec.ondataavailable = (ev) => ev.data.size && recChunks.push(ev.data);
    rec.onstop = () => {
      clearInterval(recTimer); recStream.getTracks().forEach((t) => t.stop()); recBtn.classList.remove('rec'); $('.t', recBtn).textContent = 'hum it';
      const secs = (performance.now() - recT0) / 1000; if (secs < 1) return;
      const mt = rec.mimeType || 'audio/webm'; const ext = mt.includes('mp4') ? 'm4a' : 'webm';
      addAtt(new Blob(recChunks, { type: mt }), `hum-${atts.length + 1}.${ext}`, 'hum · ' + fmtS(secs));
    };
    rec.start(); recT0 = performance.now(); recBtn.classList.add('rec');
    const tick = () => { const sec = (performance.now() - recT0) / 1000; $('.t', recBtn).textContent = 'stop · ' + fmtS(sec); if (sec >= 90) stopRec(); };
    tick(); recTimer = setInterval(tick, 250);
  });

  renderOrder();

  // polish: prices fill up like a glass when their card shows, and drain when you scroll away
  (() => {
    const tps = $$('.tier .tp'); if (!tps.length) return;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { tps.forEach((t) => t.classList.add('done')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('filled', e.isIntersecting)), { threshold: .6 });
    tps.forEach((t) => io.observe(t));
  })();

  // the top wordmark: once its light sweep finishes, drop the sweep layer so the @ shows its water like the footer one
  (() => { const wm = $('.wordmark.sweep'); if (!wm) return; const done = () => wm.classList.remove('sweep');
    wm.addEventListener('animationend', (e) => { if (e.target === wm) done(); }); setTimeout(done, 4000); })();

  // app icons: a thin water line shows there's more to swipe, plus one gentle nudge the first time the row shows up
  (() => {
    const row = $('.more-apps'), track = $('#moreTrack'); if (!row || !track) return;
    const thumb = $('i', track); let touched = false;
    const update = () => {
      const over = row.scrollWidth - row.clientWidth > 4; track.classList.toggle('on', over); if (!over) return;
      const frac = row.clientWidth / row.scrollWidth; const pos = row.scrollLeft / (row.scrollWidth - row.clientWidth);
      thumb.style.width = (frac * 100) + '%'; thumb.style.transform = `translateX(${pos * (1 / frac - 1) * 100}%)`;
    };
    row.addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update();
    ['pointerdown', 'touchstart', 'wheel'].forEach((ev) => row.addEventListener(ev, () => (touched = true), { passive: true }));
    if (reduced.matches || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; io.disconnect();
      if (touched || row.scrollWidth - row.clientWidth < 4 || row.scrollLeft > 0) return;
      setTimeout(() => { if (touched) return; row.style.scrollSnapType = 'none'; row.scrollTo({ left: 64, behavior: 'smooth' });
        setTimeout(() => { if (!touched) row.scrollTo({ left: 0, behavior: 'smooth' }); setTimeout(() => (row.style.scrollSnapType = ''), 700); }, 750); }, 500);
    }), { threshold: .8 });
    io.observe(row);
  })();

  // questions: glide open and glide closed (height + fade), one at a time
  (() => {
    const qs = $$('.qa'); if (!qs.length) return;
    const dur = reduced.matches ? 0 : 520, ease = 'cubic-bezier(0.22,1,0.36,1)';
    const glide = (d, open) => {
      const sum = $('summary', d), ans = $('.ans', d); if (d._anim) d._anim.cancel();
      const start = d.offsetHeight;
      if (open) d.open = true;
      const end = open ? sum.offsetHeight + ans.offsetHeight : sum.offsetHeight;
      d.style.overflow = 'hidden';
      ans.animate([{ opacity: open ? 0 : 1, transform: open ? 'translateY(-6px)' : 'none' }, { opacity: open ? 1 : 0, transform: open ? 'none' : 'translateY(-4px)' }], { duration: dur * (open ? 1 : .6), easing: ease, fill: 'both' });
      d._anim = d.animate([{ height: start + 'px' }, { height: end + 'px' }], { duration: dur, easing: ease });
      d._anim.onfinish = () => { d._anim = null; d.style.overflow = ''; if (!open) d.open = false; d.classList.toggle('opening', false); };
      d._anim.oncancel = () => { d.style.overflow = ''; };
      d.classList.toggle('is-open', open);
    };
    qs.forEach((d) => $('summary', d).addEventListener('click', (e) => {
      e.preventDefault(); hap();
      const open = !d.classList.contains('is-open');
      if (open) qs.forEach((o) => { if (o !== d && o.classList.contains('is-open')) glide(o, false); });
      glide(d, open);
    }));
  })();

  // app icons + friend picture fade in softly once loaded
  $$('.more-apps img, .friend img').forEach((im) => { const done = () => im.classList.add('loaded'); if (im.complete && im.naturalWidth) done(); else { im.addEventListener('load', done); im.addEventListener('error', () => im.classList.add('failed')); } });

  // every sheet flows: its parts rise in one after another as it slides up
  $$('.sheet').forEach((sh) => {
    const items = $$('.sheet-title, .sheet-sub, #contactForm > *, .qa, .r-sum, .stack, .r-ask, #rGo, .r-back', sh);
    items.forEach((el, i) => { el.classList.add('sflow'); el.style.setProperty('--k', Math.min(i, 12)); });
  });
})();
