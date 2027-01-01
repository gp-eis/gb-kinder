// GB Kinder sample (local only). Screens: front, story, listen, question, think, express, record, done.
// Progress stays on this device: localStorage 'gbk.a1'; the child's recordings: IndexedDB 'gbk-voice'.
(() => {
const S = document.getElementById('s'), ALL = [window.GBK, ...(window.GBK_MORE || [])].filter(s => s.id !== 'c1b')   /* boss, 26 Dec: Level C is one story a number (c1b stays in data.js, unused) */, SAY = window.GBK.say;
const QUIET = /[?&]quiet/.test(location.search);   // ?quiet = no voice, no sounds, short waits (for checking)
if (/[?&]reset/.test(location.search)) { Object.keys(localStorage).filter(k => k.startsWith('gbk.')).forEach(k => localStorage.removeItem(k)); indexedDB.deleteDatabase('gbk-voice'); }
// the story being played: D = its data, STORY = pages per language (LISTEN), FLAT = single lines per language (RECORD), P = its progress
let D, STORY, FLAT, N, W, KEY, P = {};
function use(id) { D = ALL.find(s => s.id === id) || ALL[0]; D.say = SAY;
  STORY = { ko: D.listen, en: D.record.reduce((a, r) => { const p = a[a.length - 1]; p && p.pic === r.pic ? p.lines.push(r.text) : a.push({ pic: r.pic, lines: [r.text] }); return a; }, []) };
  FLAT = { ko: D.listen.flatMap(p => p.lines.map(t => ({ pic: p.pic, text: t }))), en: D.record };
  W = D.weeks || {}; N = { listen: (W.listen || []).length, question: (W.question || []).length, think: (W.think || []).length, express: W.express ? W.express.length : D.express ? 1 : 0 };   // N = how many weeks a category has
  KEY = 'gbk.' + D.id; P = {}; try { P = JSON.parse(localStorage[KEY] || '{}'); } catch (e) {} if (W.express && P.express && !P.express_w0) P.express_w0 = 1;   /* the old single Express video = week 1 now */ localStorage['gbk.cur'] = D.id; }
const has = k => k === 'listen' || k === 'record' || N[k] > 0;                 // a category this story has content for
const finished = id => { const keep = D.id; use(id); const r = allDone(); use(keep); return r; };
const LV = { A: '#ff4f4f', B: '#3d8bff', C: '#2fb35f' };
const titleHTML = () => `<div class="title" style="${D.title.length > 9 ? 'font-size:52px;top:36px' : ''}">${D.title}</div>`;
const STEPS = ['listen', 'question', 'think', 'express', 'record'];
const C5 = ['#ff5a5a', '#ffb703', '#4c9bff', '#3cc46b', '#b56cff'];
const META = { listen: ['LISTEN', '듣기', '🎧'], question: ['QUESTION', '질문하기', '❓'], think: ['THINK', '생각하기', '💡'], express: ['EXPRESS', '쓰고 재밌게 놀아요', '✏️'], record: ['RECORD', '녹음', '🎙️'] };
const LANGS = [['ko', '가', '한국어', '#ff5a5a'], ['en', 'ABC', 'English', '#4c9bff']];
const save = () => { localStorage[KEY] = JSON.stringify(P); };
const recDone = l => (P['rec_' + l] || 0) >= FLAT[l].length;
const got = k => k === 'listen' && W.listen ? (P.listen ? N.listen : W.listen.filter((_, i) => P['listen_w' + i]).length) : k === 'listen' ? (P.listen ? 1 : 0) : k === 'record' ? (recDone('ko') ? 1 : 0) + (recDone('en') ? 1 : 0) : k === 'express' && !W.express ? (P.express ? 1 : 0) : Array.from({ length: N[k] }, (_, i) => P[k + '_w' + i] ? 1 : 0).reduce((a, b) => a + b, 0);
const isDone = k => k === 'listen' && W.listen ? got(k) >= N.listen : k === 'listen' || k === 'record' ? got(k) > 0 : got(k) >= N[k], allDone = () => STEPS.filter(has).every(isDone);   // one language is enough to finish LISTEN or RECORD
const mark = (k, n) => { if ((P[k] || 0) < n) { P[k] = n; save(); } };

// ---------- stage ----------
/* SIDEWAYS ON UPRIGHT PHONES (user 28 Dec: like GB Magic Library and the GPFIS site, no "turn your phone" card): when a touch screen is
   taller than wide the whole stage is drawn turned 90°, so the site opens straight in landscape and the child just turns the phone.
   frac(e, el) = where a finger is inside el, as [x, y] fractions of el's own box, turned or not (idea of ../gpfis-site/kit/turn.js). */
let UP = false;
const frac = (e, el) => { const r = el.getBoundingClientRect(); return UP ? [(e.clientY - r.top) / r.height, (r.right - e.clientX) / r.width] : [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
function fit() { UP = innerHeight > innerWidth && matchMedia('(pointer: coarse)').matches; document.documentElement.classList.toggle('turned', UP);
  S.style.transform = UP ? `translate(-50%,-50%) rotate(90deg) scale(${Math.min(innerHeight / 1536, innerWidth / 735)})` : `translate(-50%,-50%) scale(${Math.min(innerWidth / 1536, innerHeight / 735)})`; }
addEventListener('resize', fit); fit();
let gen = 0;                                   // changes on every screen change: running lines stop
const wait = ms => new Promise(r => setTimeout(r, ms));
const add = (h, into = S) => { into.insertAdjacentHTML('beforeend', h); return into.lastElementChild; };
function wavy(w, h, r) { let d = '', k = Math.round((w - 2 * r) / 26), q = (w - 2 * r) / k, m = Math.round((h - 2 * r) / 26), t = (h - 2 * r) / m;
  d += `M${r} ${r}`; for (let i = 0; i < k; i++) d += ` q${q / 2} -${r} ${q} 0`; for (let i = 0; i < m; i++) d += ` q${r} ${t / 2} 0 ${t}`;
  for (let i = 0; i < k; i++) d += ` q-${q / 2} ${r} -${q} 0`; for (let i = 0; i < m; i++) d += ` q-${r} -${t / 2} 0 -${t}`; return d + 'Z'; }
const paper = (w, h) => `<svg width="${w}" height="${h + 12}"><path d="${wavy(w, h, 10)}" fill="#0003" transform="translate(0,9)"/><path d="${wavy(w, h, 10)}" fill="#fff8e7"/></svg>`;
function bunting(from, to) { add(`<svg class="bunt" width="1536" height="120"><path d="M-10 18 Q 384 70 768 22 T 1546 18" fill="none" stroke="#fff" stroke-width="5"/></svg>`);
  for (let i = 0; i < 22; i++) { const x = 10 + i * 72, y = 18 + Math.sin(i / 21 * Math.PI * 2) * -22 + (i < 11 ? i * 2.2 : (21 - i) * 2.2); if (x > from && x < to) continue;
    add(`<div class="flag" style="left:${x - 30}px;top:${y}px;border-top-color:${C5[i % 5]};animation-delay:${i * .13}s"></div>`); } }
function screen(bg) { gen++; stopVoice(); stopRec(); S.innerHTML = ''; document.body.className = bg; return gen; }
const back = to => add(`<div class="ibtn btn" data-go="${to}" data-down style="left:28px;top:22px">⬅️</div>`);
const anim = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };

// ---------- sounds made in code ----------
let AC; const ac = () => AC || (AC = new (window.AudioContext || window.webkitAudioContext)());
function tone(f0, f1, dur, type = 'sine', vol = .16, at = 0) { if (QUIET) return; try { const a = ac(), o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .02); } catch (e) {} }
const sfx = {
  tap() { tone(300, 620, .16, 'triangle'); tone([1047, 1319, 1568][Math.random() * 3 | 0], 1568, .22, 'sine', .08, .07); },
  down() { tone(560, 260, .18, 'triangle'); },
  right() { [784, 988, 1175, 1568].forEach((f, i) => tone(f, f, .22, 'sine', .13, i * .09)); },
  wrong() { tone(260, 180, .25, 'sawtooth', .07); },
  party() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, f, .26, 'triangle', .14, i * .12)); },
  beep() { tone(880, 880, .12, 'sine', .12); }
};
function burst(x, y) { ['⭐', '✨', '💛', '🌟', '✨'].forEach((t, i) => { const a = i / 5 * 6.28, e = add(`<div class="burst" style="left:${x + Math.cos(a) * 80 - 23}px;top:${y + Math.sin(a) * 70 - 23}px;animation-delay:${i * .04}s">${t}</div>`); setTimeout(() => e.remove(), 900); }); }
function party(then) { sfx.party(); const p = add(`<div class="party"><b>⭐</b></div>`);
  for (let i = 0; i < 46; i++) add(`<div class="conf" style="left:${Math.random() * 1536}px;background:${C5[i % 5]};--dx:${(Math.random() - .5) * 300}px;--rot:${Math.random() * 900}deg;animation-delay:${Math.random() * .5}s"></div>`);
  const g = gen; say(D.say.great).then(() => wait(700)).then(() => { if (g === gen) then(); }); }

// ---------- narrator (stand-in: the device's own voice) ----------
let voices = []; const loadV = () => { try { voices = speechSynthesis.getVoices(); } catch (e) {} };
if ('speechSynthesis' in window) { loadV(); speechSynthesis.onvoiceschanged = loadV; }
/* Recorded voices (ElevenLabs, made by tools/make_voice.cjs): a line's clip is found by a code worked out from its words (vid);
   the device's own voice is only the fallback for a line with no clip. */
const vid = (lang, text) => { let h = 5381; for (const c of lang + '|' + text) h = ((h << 5) + h + c.codePointAt(0)) >>> 0; return lang[0] + h.toString(36); };
let clipA = null;
function stopVoice() { try { speechSynthesis.cancel(); } catch (e) {} if (clipA) { try { clipA.pause(); } catch (e) {} clipA = null; } if (window.__sayEnd) window.__sayEnd(); }
function pauseVoice(on) { try { on ? speechSynthesis.pause() : speechSynthesis.resume(); } catch (e) {} if (clipA) { try { on ? clipA.pause() : clipA.play(); } catch (e) {} } }
function say(text, lang = 'ko', rate) { return new Promise(res => {
  const g = gen, long = 900 + text.length * (lang === 'ko' ? 230 : 85); let done = false, t;
  const fin = () => { if (done) return; done = true; clearTimeout(t); window.__sayEnd = null; res(g === gen); };
  const v = voices.find(v => v.lang.replace('_', '-').toLowerCase().startsWith(lang));
  if (QUIET) { t = setTimeout(fin, 150); window.__sayEnd = fin; return; }
  const id = vid(lang === 'en' ? 'en' : 'ko', text);
  /* 28 Dec: the clip is ALWAYS tried, also when the list (voice/clips.js) does not name it: a browser that kept an old copy of the list played the
     device voice for newly recorded lines. The device voice speaks only when the clip file really is not there. */
  const known = window.GBK_VOICE && GBK_VOICE[id];
  const dev = () => { if (done) return; if (!('speechSynthesis' in window) || !v) { t = setTimeout(fin, long); window.__sayEnd = fin; return; }   // no voice on this device: the words stay on screen for a while
    const u = new SpeechSynthesisUtterance(text.replace(/[‘’~]/g, '')); u.voice = v; u.lang = v.lang; u.rate = rate || (lang === 'ko' ? .92 : .82); u.pitch = 1.1;
    u.onend = fin; u.onerror = fin; t = setTimeout(fin, long + 4000); window.__sayEnd = fin; speechSynthesis.speak(u); };
  const a = new Audio('voice/' + id + '.mp3'); clipA = a; let failed = false; const end = () => { if (clipA === a) clipA = null; fin(); };
  const fail = () => { if (failed) return; failed = true; if (clipA === a) clipA = null; known ? fin() : dev(); };
  a.onended = end; a.onerror = fail; window.__sayEnd = () => { try { a.pause(); } catch (e) {} end(); };
  a.play().catch(() => (a.error || !known) ? fail() : end()); }); }

// ---------- the child's voice ----------
let stream = null, micOK = null, recNow = null;
async function mic() { if (stream || micOK === false) return stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); micOK = true; } catch (e) { micOK = false; } return stream; }
function stopRec() { if (recNow && recNow.state !== 'inactive') try { recNow.stop(); } catch (e) {} recNow = null; }
async function recordFor(ms) { const st = await mic(); if (!st || !window.MediaRecorder) { await wait(900); return null; }
  return new Promise(res => { const r = new MediaRecorder(st), ch = []; recNow = r; r.ondataavailable = e => ch.push(e.data); r.onstop = () => res(ch.length ? new Blob(ch, { type: r.mimeType }) : null); r.start(); setTimeout(() => { if (r.state !== 'inactive') r.stop(); }, ms); }); }
const db = () => new Promise((res, rej) => { const q = indexedDB.open('gbk-voice', 1); q.onupgradeneeded = () => q.result.createObjectStore('clips'); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
const putClip = (k, b) => db().then(d => new Promise(r => { const t = d.transaction('clips', 'readwrite'); t.objectStore('clips').put(b, k); t.oncomplete = r; t.onerror = r; })).catch(() => {});
const getClip = k => db().then(d => new Promise(r => { const q = d.transaction('clips').objectStore('clips').get(k); q.onsuccess = () => r(q.result || null); q.onerror = () => r(null); })).catch(() => null);
function playBlob(b) { return new Promise(res => { const g = gen, a = new Audio(URL.createObjectURL(b)); const fin = () => res(g === gen); a.onended = fin; a.onerror = fin; a.play().catch(fin); setTimeout(fin, 12000); }); }

// ---------- taps ----------
document.addEventListener('click', e => { const b = e.target.closest('.btn'); if (!b) return; if (!b.hasAttribute('data-nosfx')) (b.hasAttribute('data-down') ? sfx.down : sfx.tap)();
  if (b.dataset.go) go(b.dataset.go); });
const routes = {};
function go(name) { history.replaceState(null, '', '#' + name); (routes[name] || routes.front)(); }

// ---------- front: Level A, B and C are all open; one story each (boss, 26 Dec) ----------
const openStory = id => { use(id); go('story'); };
/* 31 Dec (user, via the Magic Library chat): a subscribed family comes here from GB Magic Library's Level A shelf
   (…/gb-kinder/?from=magic-library&book=a1-1&back=<address>) and must be able to go back for Level B or C. The way back is kept for the visit
   (sessionStorage) and shown as a "GB Magic Library" button on the front page and on a story's page. Only a Magic Library address is accepted as
   the way back (our site's own, or this computer's for testing); anything else falls back to the live hall. */
const ML_HOME = 'https://gp-eis.github.io/gb-magic-library/#hall', ML_BOOK = { 'a1-1': 'a1', 'a1-2': 'b1', 'a1-3': 'c1a' };
const mlSafe = u => { try { const x = new URL(u); return (x.origin === 'https://gp-eis.github.io' && x.pathname.startsWith('/gb-magic-library/')) || ((x.hostname === 'localhost' || x.hostname === '127.0.0.1') && /^https?:$/.test(x.protocol)) ? x.href : ML_HOME; } catch (e) { return ML_HOME; } };
const mlBack = low => { let b = null; try { b = sessionStorage['gbk.back']; } catch (e) {} if (!b) return;
  const el = add(`<div class="mlback btn${low ? " low" : ""}" data-nosfx><svg viewBox="0 0 24 24" width="34" height="34"><path d="M14.5 5 L7.5 12 L14.5 19" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>GB Magic Library</span></div>`);
  el.onclick = () => { sfx.tap(); location.href = mlSafe(b); }; };
routes.front = () => { screen('red'); add('<div class="floor"></div>'); bunting(560, 980);
  add(`<div class="logo"><img src="art/gb-great-baccalaureat-teal.png"><span>GB Kinder</span></div>
   <div class="ibtn btn" data-go="done" style="left:28px;bottom:26px">🏆<div class="cnt">${ALL.filter(s => finished(s.id)).length}</div></div>`); mlBack();
  const keep = D.id, dots = id => { use(id); const h = STEPS.filter(has).map(k => `<i style="${isDone(k) ? 'background:' + C5[STEPS.indexOf(k)] : ''}"></i>`).join(''); use(keep); return h; };
  [['A', ['a1']], ['B', ['b1']], ['C', ['c1a']]].forEach(([l, ids], i) => { const st = ids.map(id => ALL.find(s => s.id === id)), one = st.length === 1;
    const b = add(`<div class="bk ${one ? 'btn' : ''}" style="left:${68 + i * 480}px;--r:${[-2.5, 1.5, 2.5][i]}deg;animation-delay:${i * .5}s"></div>`);
    b.innerHTML = paper(440, 490) + (one ? `<div class="cv" style="left:34px;top:104px;width:372px;height:226px;background-image:url(${st[0].cover})"></div><div class="name" style="top:348px">${st[0].title}</div>
      <div class="dots" style="left:0;right:0;top:412px">${dots(ids[0])}</div>`
     : st.map((s, j) => `<div class="cv btn" data-id="${s.id}" style="left:${j ? 150 : 34}px;top:${j ? 282 : 96}px;width:256px;height:155px;background-image:url(${s.cover});transform:rotate(${j ? 2 : -2}deg)"></div>
      <div class="two" style="left:${j ? 380 : 14}px;top:${j ? 300 : 110}px">${j + 1}</div><div class="dots" style="left:${j ? 20 : 296}px;width:130px;top:${j ? 346 : 160}px;gap:5px;flex-wrap:wrap">${dots(s.id).replace(/<i style="/g, '<i style="width:20px;height:20px;border-width:3px;')}</div>`).join(''))
     + `<div class="ball" style="left:50%;top:-36px;margin-left:-60px;width:120px;height:120px;font-size:76px;line-height:108px;background:${LV[l]}">${l}</div>`;
    if (one) b.onclick = () => openStory(ids[0]); else b.querySelectorAll('.cv').forEach(c => c.onclick = () => openStory(c.dataset.id)); });
  [[985, 120, '⭐', 1.1], [1470, 300, '⭐', .3], [30, 330, '🌟', .9]].forEach(([x, y, t, d]) => add(`<div class="st" style="left:${x}px;top:${y}px;animation-delay:${d}s">${t}</div>`)); };

// ---------- story: the five categories ----------
routes.story = () => { screen('red'); add('<div class="floor"></div>'); bunting(380, 1160); back('front'); mlBack(1);   /* the trophy sits top right here, so the button goes bottom right */
  add(`<div class="ball" style="left:140px;top:16px;width:96px;height:96px;font-size:58px;line-height:84px;background:${LV[D.level]}">${D.level}</div>${titleHTML()}
   <div class="ibtn btn" data-go="done" style="right:28px;top:22px">🏆<div class="cnt">${ALL.filter(s => finished(s.id)).length}</div></div>`);
  const last = STORY.ko.length - 1, pics = [STORY.ko[1].pic, STORY.ko[Math.min(2, last)].pic, STORY.ko[1].pic, D.express ? D.express[0].pic : STORY.ko[last].pic, STORY.en[last].pic], next = STEPS.findIndex(k => has(k) && !isDone(k));
  STEPS.forEach((k, i) => { const [en, ko, ic] = META[k], n = N[k], c = C5[i], on = has(k);
    const two = k === 'listen' || k === 'record', prog = !on ? '<div class="big">🔜</div>' : n === 1 ? `<div class="big">${isDone(k) ? '⭐' : '☆'}</div>` : k === 'listen' && !W.listen ? `<div class="big">${P.listen ? '⭐' : '☆'}</div>` : two && k !== 'listen' ? `<div class="big">${LANGS.map(([l]) => recDone(l) ? '⭐' : '☆').join(' ')}</div>` : `<div class="dots">${Array.from({ length: n }, (_, j) => `<i style="${P[k + '_w' + j] || (k === 'listen' && P.listen) ? 'background:' + c : ''}"></i>`).join('')}</div>`;
    const tag = two ? '가 · ABC' : '';
    const el = add(`<div class="sc btn ${i === next ? 'next' : ''}" ${on ? `data-go="${k}"` : 'data-nosfx'} style="left:${36 + i * 298}px;--r:${[-2.5, 1.5, -1.5, 2, -2][i]}deg;animation-delay:${i * .35}s">${paper(272, 440)}
     <div class="pic" style="background-image:url(${pics[i]});${on ? '' : 'filter:grayscale(.7);opacity:.6'}"></div>${tag ? `<div class="lang" style="color:${c};border-color:${c}">${tag}</div>` : ''}
     <div class="ball" style="left:50%;top:-40px;margin-left:-55px;width:110px;height:110px;font-size:58px;line-height:98px;background:${c}">${ic}</div>
     <div class="lab" style="top:262px;font:700 36px Fredoka;color:${c}">${en}</div><div class="lab" style="top:306px;font-size:26px;color:#777">${ko}</div>${prog}</div>`);
    if (!on) el.onclick = () => { anim(el, 'wob'); sfx.wrong(); say(D.say.soon); }; });
  if (next >= 0) add(`<div class="hand" style="left:${36 + next * 298 + 110}px;top:612px">👆</div>`); };

// ---------- choose a language: two big cards ----------
function chooser(bg, step, state, pick, extra) { screen(bg); back('story'); const c = C5[STEPS.indexOf(step)];
  add(`${titleHTML()}<div class="ball" style="right:28px;top:16px;width:92px;height:92px;font-size:46px;line-height:80px;background:${c}">${META[step][2]}</div>`);
  LANGS.forEach(([l, big, name, col], i) => { const x = 398 + i * 420, el = add(`<div class="sc btn" style="left:${x}px;top:200px;width:320px;animation-delay:${i * .4}s;--r:${i ? 2 : -2}deg">${paper(320, 430)}
     <div class="pic" style="left:28px;top:40px;width:264px;height:160px;background-image:url(${STORY[l][1].pic})"></div>
     <div class="ball" style="left:50%;top:150px;margin-left:-${i ? 85 : 55}px;width:${i ? 170 : 110}px;height:110px;border-radius:55px;font-size:${i ? 54 : 64}px;line-height:94px;background:${col};font-family:Jua,Fredoka">${big}</div>
     <div class="lab" style="top:276px;font:700 40px Fredoka,Jua;color:${col}">${name}</div><div class="big" style="top:340px">${state(l)}</div></div>`);
    el.onclick = () => pick(l); if (extra) extra(l, x); }); }

// ---------- LISTEN: the story in Korean or in English ----------
// LISTEN: ONE video with both languages in it (user, 24 Dec; the video will be supplied: video/<id>-listen.mp4).
// Until it is there: the Korean pages, then the English pages, read aloud.
// boss 28 Dec: LISTEN is divided over four weeks too (videos will be supplied: video/<id>-listen-w1..4.mp4); a story without weeks.listen keeps the one video.
/* 1 Jan: the GIVEN week 1 videos hold three parts in one file: 듣기 (pictures only), 한글로 읽기, Read in English. LBOTH = seconds where parts 2 and 3 begin;
   such a video gets part buttons and no separate English part after it. */
const LBOTH = { a1: [76, 143], b1: [69, 132], c1a: [112, 216] }, lparts = () => LBOTH[D.id] && [{ n: '듣기', t: 0 }, { n: '한글', t: LBOTH[D.id][0] }, { n: 'English', t: LBOTH[D.id][1] }];
routes.listen = () => W.listen ? weeks('listen', 'red', k => STORY.ko[W.listen[k][0]].pic, k => !k && LBOTH[D.id] ? player({ file: `video/${D.id}-listen-w1.mp4`, pages: W.listen[0].map(i => ({ ...STORY.ko[i], lang: 'ko' })), lang: 'ko', back: 'listen', key: 'listen_w0', after: 'listen', chapters: lparts() }) : player({ file: `video/${D.id}-listen-w${k + 1}.mp4`, pages: W.listen[k].map(i => ({ ...STORY.ko[i], lang: 'ko' })), lang: 'ko', back: 'listen',
  /* boss 28 Dec: every Listen week is heard in Korean and then in English. English = video/<id>-listen-w<k>-en.mp4 when it exists, else the English pages read aloud */
  then: () => player({ file: `video/${D.id}-listen-w${k + 1}-en.mp4`, pages: W.listen[k].map(i => ({ ...STORY.en[i], lang: 'en' })), lang: 'en', back: 'listen', key: 'listen_w' + k, after: 'listen' }) })) : player({ file: `video/${D.id}-listen.mp4`, pages: [...STORY.ko.map(p => ({ ...p, lang: 'ko' })), ...STORY.en.map(p => ({ ...p, lang: 'en' }))], lang: 'ko', back: 'story', key: 'listen', chapters: lparts() });
async function player({ file, pages, lang, back: backTo, key, tall, seg, after = 'story', then, chapters, start }) { const g = screen('dark'); add(`<div class="ibtn btn" data-go="${backTo}" data-down style="left:28px;top:22px">⬅️</div>`);
  let hasVideo = false; try { hasVideo = (await fetch(file, { method: 'HEAD' })).ok; } catch (e) {} if (g !== gen) return;
  let fin = false; const finish = () => { if (fin || g !== gen) return; fin = true; if (then) return then(); mark(key, 1); party(() => go(after)); };
  // a video before an activity can be skipped (user 24 Dec: they may open the week again after having watched it already)
  const skip = () => { if (!then) return; const b = add(`<div class="ibtn btn skip" style="right:28px;top:22px">⏭️</div>`); b.onclick = () => { const v = S.querySelector('video'); if (v) v.pause(); try { speechSynthesis.cancel(); } catch (e) {} finish(); }; };
  if (hasVideo) { let src = file; { try { src = URL.createObjectURL(await (await fetch(file)).blob()); } catch (e) {} if (g !== gen) return; }   // always load the whole file first: a server that cannot seek (the simple local one) otherwise shows a blank video   // a part needs seeking: load the whole file first (the simple local server cannot seek)
    const v = add(`<video class="full" src="${src}" controls autoplay playsinline></video>`); S.appendChild(S.querySelector('.ibtn')); skip(); v.onended = finish;
    /* user 29 Dec: a video with parts (explanation, actions, song) gets PART BUTTONS down the left edge to jump to a part. chapters = [{ n: label,
       t: seconds in THIS file }  or  { n, go: function that opens the part in another file }]; the part being played is lit. start = where to begin. */
    if (chapters) { const cc = ['#ff5a5a', '#ffb703', '#4c9bff', '#3cc46b'], bs = chapters.map((c, j) => { const b = add(`<div class="btn chap" style="position:absolute;left:6px;top:${150 + j * 132}px;width:100px;height:112px;border-radius:30px;background:${cc[j % 4]};border:6px solid #fff;box-shadow:0 8px 0 #0004;color:#fff;font:26px/1.1 Jua;text-align:center;word-break:keep-all;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:.6;transition:.2s"><i style="font:44px Jua;font-style:normal">${j + 1}</i>${c.n}</div>`);
        b.onclick = () => { if (c.go) { v.pause(); c.go(); } else { v.currentTime = c.t; v.play(); } }; return b; });
      const lit = () => { let cur = -1; chapters.forEach((c, j) => { if (c.t !== undefined && v.currentTime >= c.t - .2) cur = j; }); bs.forEach((b, j) => { b.style.opacity = j === cur ? 1 : .6; b.style.transform = j === cur ? 'scale(1.08)' : ''; }); }; v.addEventListener('timeupdate', lit); lit();
      if (start) { const sk = () => { v.currentTime = start; }; v.readyState ? sk() : v.addEventListener('loadedmetadata', sk, { once: true }); } }
    if (seg) { let tl = null; try { tl = await (await fetch(file.replace(/\.mp4$/, '.json'))).json(); } catch (e) {} if (g !== gen || !tl) return;
      const sc = seg.map(n => tl.scenes.find(x => x.scene === n)).filter(Boolean), a = sc[0].start, b = sc[sc.length - 1].start + sc[sc.length - 1].length - .3; let over = false;
      const seek = () => { v.currentTime = a; }; v.readyState ? seek() : v.addEventListener('loadedmetadata', seek, { once: true });
      v.ontimeupdate = () => { if (!over && v.currentTime >= b) { over = true; v.pause(); finish(); } }; }
    return; }
  add(`<div class="note">임시 영상 · 책 그림 + 기기 목소리</div>`); skip();
  const fr = add(`<div class="frame" style="${tall ? 'left:520px;top:10px;width:496px;height:600px' : 'left:273px;top:14px;width:990px;height:599px'}"><i></i></div>`), cap = add(`<div class="cap ${lang === 'en' ? 'en' : ''}"></div>`);
  const prev = add(`<div class="ibtn btn" style="left:150px;top:270px">◀️</div>`), nextB = add(`<div class="ibtn btn" style="right:150px;top:270px">▶️</div>`), pb = add(`<div class="ibtn btn" style="left:28px;bottom:20px">⏸️</div>`);
  let pi = 0, tok = 0, paused = false;
  async function run(from) { const my = ++tok; const live = () => g === gen && my === tok;
    for (pi = from; pi < pages.length; pi++) { const pg = pages[pi]; fr.querySelector('i').style.backgroundImage = `url(${pg.pic})`; anim(fr, 'zoom');
      for (const ln of pg.lines) { while (paused && live()) await wait(150); if (!live()) return; const lg = pg.lang || lang; cap.classList.toggle('en', lg === 'en'); cap.textContent = ln; cap.style.fontSize = ln.length > (lg === 'en' ? 46 : 25) ? '34px' : ''; anim(cap, 'pop'); await say(ln, lg); if (!live()) return; await wait(380); }
      await wait(500); if (!live()) return; }
    finish(); }
  prev.onclick = () => { stopVoice(); run(Math.max(0, pi - 1)); }; nextB.onclick = () => { stopVoice(); pi + 1 < pages.length ? run(pi + 1) : (tok++, finish()); };
  pb.onclick = () => { paused = !paused; pb.textContent = paused ? '▶️' : '⏸️'; pauseVoice(paused); };
  run(0); }

// ---------- QUESTION and THINK: rounds with the narrator ----------
function head(step, i, small, n = N[step], jump, fin) { const c = C5[STEPS.indexOf(step)]; back('story');
  const row = add(`<div class="parts ${small ? 'small' : ''} ${jump ? 'jump' : ''}" style="--c:${c}">${Array.from({ length: n }, (_, j) => `<i class="${j === i ? 'cur' : (fin ? fin.has(j) : j < i) ? 'ok' : ''}">${j !== i && (fin ? fin.has(j) : j < i) ? '⭐' : j + 1}</i>`).join('')}</div>`);
  if (jump) [...row.children].forEach((el, j) => { if (j !== i) el.onclick = () => { sfx.tap(); jump(j); }; });   // user, 28 Dec: children may skip to any number (#3 without doing #1 and #2)
  add(`<div class="ball" style="right:28px;top:16px;width:92px;height:92px;font-size:46px;line-height:80px;background:${c}">${META[step][2]}</div>`); return c; }
// question text: a line breaks between sentences first, and a number stays with its counter (네 개, never 네 / 개)
function tidy(t) { return t.replace(/(한|두|세|네|다섯|여섯|몇|모두) (개|명|번|가지|마리)/g, '$1&nbsp;$2').split(/(?<=[.!?]) +/).map(x => '<span style="display:inline-block">' + x + '</span>').join(' '); }
function rounds(step, bg, wk, list = D[step]) { const idx = W[step][wk], fin = new Set(); let i = 0, ov = null; const gdone = {};   // ov = a round made on the spot (the chosen gift's letter to write); gdone[i] = which gifts of round i are written
    // fin = the numbers really finished (a skipped number keeps its number, no star)
  const show = () => { const g = screen(bg), r = ov || list[idx[i]]; ov = null; head(step, i, false, idx.length, j => { i = j; show(); }, fin); S.querySelector('.ibtn').dataset.go = step; let busy = true;
    const live = () => g === gen;
    const HL = { 악: [0, 0, 50, 61], 안: [0, 0, 44, 61], 아: [0, 0, 0, 60], 어: [0, 0, 0, 56], 얼: [0, 0, 52, 56],   /* boss 29 Dec: number 1 = ㅏ ㅓ, so the VOWEL inside the first syllable lights up */ 개: [0, 50, 0, 0], 고: [0, 0, 51, 0], 기: [0, 42, 0, 0], /* 29 Dec: any word whose first vowel is ㅏ / ㅓ, the vowel lights up */ 나: [0, 0, 0, 60], 마: [0, 0, 0, 60], 머: [0, 0, 0, 56], 바: [0, 0, 0, 60], 가: [0, 0, 0, 58], 버: [0, 0, 0, 56], 거: [0, 0, 0, 52], 너: [0, 0, 0, 54], 도: [0, 0, 51, 0], 돼: [0, 40, 50, 0], 다: [0, 46, 0, 0], 당: [0, 46, 42, 0] };
    let qsay = null;   // boss 29 Dec: page 30's card and its speaker follow the feeling being asked
    const ask = async () => { busy = true; spk.classList.add('on'); await say(qsay || r.q); if (r.type === 'say' && live()) { await wait(300); await say(r.text); } spk.classList.remove('on'); busy = false; if (live() && after) after(); }; let after = null;
    const win = async (x, y) => { busy = true; sfx.right(); burst(x, y); await wait(350); if (!live()) return; await say(r.fb); if (!live()) return; await wait(400); if (!live()) return;
      if (r.gift !== undefined) { (gdone[i] = gdone[i] || new Set()).add(r.gift); if (gdone[i].size < r.of) return show(); }   // boss 28 Dec: write the first letter for EVERY gift, then go on
      fin.add(i); i + 1 < idx.length ? (i++, show()) : (mark(step + '_w' + wk, 1), party(() => go(step))); };
    const wide = r.type === 'order', qx = wide ? 318 : 880, qw = wide ? 900 : 600, shown = r.type === 'say' ? r.text : r.q, qh = wide ? 150 : (shown.length > 24 ? 232 : 190);
    if (r.pic && !wide && r.type !== 'gift' && r.type !== 'find' && r.type !== 'draw' && r.type !== 'match' && r.type !== 'link' && r.type !== 'spot') add(`<div class="frame" style="${r.tall ? 'left:190px;top:112px;width:500px;height:605px' : 'left:56px;top:128px;width:770px;height:466px'}"><i style="background-image:url(${r.pic})"></i></div>`);
    const qc = add(`<div class="qcard" style="left:${qx}px;top:${wide ? 150 : 176}px;width:${qw}px;height:${qh}px">${paper(qw, qh)}<div class="spk btn" data-nosfx>🔊</div><div class="q" style="${wide ? 'top:64px' : ''}">${tidy(shown)}</div></div>`), spk = qc.querySelector('.spk');
    spk.onclick = () => { if (!busy) { busy = true; ask(); } };
    const top = 176 + qh + 34;
    if (r.type === 'pick') { const n = r.choices.length;
      r.choices.forEach((ch, j) => { let st;
        if (r.wide) st = `left:880px;top:${top + j * 118}px;width:600px;height:100px`;   // two long answers: one under the other
        else if (r.words) st = `left:${880 + (j % 2) * 308}px;top:${top + (j / 2 | 0) * 118}px;width:292px;height:100px`;
        else { const w = n === 2 ? 250 : 188, gap = n === 2 ? 40 : 18, x0 = 880 + (600 - (n * w + (n - 1) * gap)) / 2; st = `left:${x0 + j * (w + gap)}px;top:${top}px;width:${w}px;height:${ch.img ? 200 : 196}px`; }
        const b = add(`<div class="pick btn ${r.words ? 'word' : ''}" data-nosfx style="${st}">${ch.img ? `<img src="${ch.img}">` : ch.e ? `<span>${ch.e}</span>` : ''}${ch.t}</div>`);
        b.onclick = async () => { if (busy) return; const bx = b.offsetLeft + b.offsetWidth / 2, by = b.offsetTop + b.offsetHeight / 2;
          if (r.any || j === r.ans) { b.classList.add('ok'); anim(b, 'hop'); if (r.any) { busy = true; sfx.tap(); await say(ch.t); if (!live()) return; } win(bx, by); }
          else { busy = true; anim(b, 'wob'); sfx.wrong(); await say(D.say.again); busy = false; } }; }); }
    // workbook page "look at the picture": tap each thing in the picture; a red circle is drawn round it, as in the book
    /* a workbook matching page made interactive and CHECKED (user 24 Dec: not just drawing on the page): tap a friend, their ribbon
       stands out (a veil fades the others), follow it and tap the gift it leads to. Wrong gift = try again. */
    /* boss 28 Dec: the workbook page itself is the activity, not question cards beside it.
       'link' (page 19): tap a word tag on the page, then its picture: a line is drawn between their printed dots.
       'spot' (page 30): the voice names a feeling, the child taps that panel on the page; then the page's line is read with feeling. */
    if (r.type === 'link' || r.type === 'spot') { const fr = add(`<div class="frame btn" data-nosfx style="left:190px;top:112px;width:500px;height:605px"><i style="background-image:url(${r.pic})"></i><svg viewBox="0 0 500 605" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1"></svg><b class="ring sel" style="display:none"></b></div>`), svg = fr.querySelector('svg'), selR = fr.querySelector('.sel'), done = new Set(); let sel = -1, cur = 0;
      const near = (pt, fx, fy, rad) => Math.hypot((fx - pt[0]) * .826, fy - pt[1]) < rad, ring = pt => add(`<b class="ring pop" style="left:${pt[0] * 100}%;top:${pt[1] * 100}%;border-color:#2fb85a"></b>`, fr);
      const bad = async () => { busy = true; sfx.wrong(); anim(fr, 'wob'); await say(D.say.again); if (live()) busy = false; };
      fr.onclick = async e => { if (busy) return; const [fx, fy] = frac(e, fr);
        if (r.type === 'spot') { const hit = r.items.findIndex(p => fy >= p.y[0] && fy < p.y[1]); if (hit < 0 || hit < cur) return; if (hit !== cur) return bad();
          const p = r.items[cur]; ring(p.at); sfx.right(); burst(190 + p.at[0] * 500, 112 + p.at[1] * 605); busy = true; await say(p.say); if (!live()) return;
          if (++cur === r.items.length) return win(441, 400); qsay = r.items[cur].ask; { const qd = qc.querySelector('.q'); qd.innerHTML = tidy(r.items[cur].show || qsay); anim(qd, 'pop'); } await say(qsay); if (live()) busy = false; return; }
        const from = r.pairs.findIndex((p, j) => !done.has(j) && near(p.from, fx, fy, .1)), to = r.pairs.findIndex(p => near(p.to, fx, fy, .11));
        if (from >= 0) { sel = from; selR.style.cssText = `left:${r.pairs[sel].from[0] * 100}%;top:${r.pairs[sel].from[1] * 100}%;border-color:#ffd21f`; anim(selR, 'pop'); sfx.tap(); busy = true; await say(r.pairs[sel].t); if (live()) busy = false; return; }
        if (to < 0) return;
        if (sel < 0) { busy = true; anim(fr, 'wob'); await say(r.first); if (live()) busy = false; return; }
        if (to !== sel) return bad();
        const p = r.pairs[sel]; done.add(sel); selR.style.display = 'none';
        svg.insertAdjacentHTML('beforeend', `<line x1="${p.d1[0] * 500}" y1="${p.d1[1] * 605}" x2="${p.d2[0] * 500}" y2="${p.d2[1] * 605}" stroke="${p.col}" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" style="transition:stroke-dashoffset .55s"/>`);
        const ln = svg.lastChild; ln.getBoundingClientRect(); ln.style.strokeDashoffset = 0; ring(p.to); sfx.right(); burst(190 + p.to[0] * 500, 112 + p.to[1] * 605); busy = true; await say(p.say); if (!live()) return; sel = -1;
        if (done.size === r.pairs.length) return win(441, 400); busy = false; }; }
    if (r.type === 'match') { const fr = add(`<div class="frame btn" data-nosfx style="left:190px;top:112px;width:500px;height:605px"><i style="background-image:url(${r.pic})"></i>${r.pairs.map((p, j) => `<img class="veil" data-j="${j}" src="${p.veil}">`).join('')}<b class="ring sel" style="display:none"></b></div>`), done = new Set(), selR = fr.querySelector('.sel'); let sel = -1;
      const chips = r.pairs.map((p, j) => add(`<div class="pick word" style="left:${880 + (j % 2) * 308}px;top:${top + (j / 2 | 0) * 118}px;width:292px;height:100px">${p.t}</div>`));
      const near = (pt, fx, fy, rad) => Math.hypot((fx - pt[0]) * .826, fy - pt[1]) < rad, veil = j => fr.querySelectorAll('.veil').forEach(v => v.classList.toggle('on', +v.dataset.j === j));
      const ring = pt => add(`<b class="ring pop" style="left:${pt[0] * 100}%;top:${pt[1] * 100}%;border-color:#2fb85a"></b>`, fr);
      let dragged = false;
      fr.onclick = async e => { if (busy || dragged) return; const bx = fr.getBoundingClientRect(), [fx, fy] = frac(e, fr);
        const from = r.pairs.findIndex((p, j) => !done.has(j) && near(p.from, fx, fy, .11)), to = r.pairs.findIndex(p => near(p.to, fx, fy, .12));
        if (from >= 0) { sel = from; veil(sel); dim(); selR.style.cssText = `left:${r.pairs[sel].from[0] * 100}%;top:${r.pairs[sel].from[1] * 100}%;border-color:#ffd21f`; anim(selR, 'pop'); sfx.tap(); busy = true; await say(r.hint); if (live()) busy = false; return; }
        if (to < 0) return;
        if (sel < 0) { busy = true; anim(fr, 'wob'); await say(r.first); if (live()) busy = false; return; }
        if (to !== sel) { busy = true; sfx.wrong(); anim(fr, 'wob'); await say(D.say.again); if (live()) busy = false; return; }
        return good(); };
      const good = async () => { const p = r.pairs[sel]; done.add(sel); selR.style.display = 'none'; ring(p.from); ring(p.to); chips[sel].classList.add('ok'); sfx.right(); burst(190 + p.to[0] * 500, 112 + p.to[1] * 605); busy = true; await say(p.say); if (!live()) return; veil(-1); sel = -1;
        if (done.size === r.pairs.length) return win(441, 400); busy = false; };
      /* user 28 Dec: the finger FOLLOWS the ribbon and leaves a line. Press on a friend's hands, slide along the ribbon to the gift. The line counts
         when it ends on that friend's gift and the finger passed near 60% of that ribbon (a straight shortcut misses most of a winding ribbon) (the ribbon = art/rb-18-<colour>-m.png from video/ribbons.py;
         generous: 3-year-olds). Tapping friend then gift still works. */
      fr.style.touchAction = 'none'; const sv = add('<svg viewBox="0 0 500 605" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3"></svg>', fr);
      const masks = r.pairs.map(p => { const o = {}, im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = 200; c.height = 242; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, 200, 242); o.d = x.getImageData(0, 0, 200, 242).data; o.cells = []; for (let y = 0; y < 242; y += 4) for (let x2 = 0; x2 < 200; x2 += 4) if (o.d[(y * 200 + x2) * 4 + 3] > 128) o.cells.push([x2, y]); }; im.src = p.veil.replace('.png', '-m.png'); return o; });
      const inB = fy => fy >= .41 && fy <= .71, onR = (j, fx, fy) => { const d = masks[j].d; if (!d) return true; const X = Math.round(fx * 200), Y = Math.round(fy * 242);
        return [[0, 0], [7, 0], [-7, 0], [0, 7], [0, -7], [5, 5], [-5, 5], [5, -5], [-5, -5]].some(([dx, dy]) => { const x = X + dx, y = Y + dy; return x >= 0 && x < 200 && y >= 0 && y < 242 && d[(y * 200 + x) * 4 + 3] > 128; }); };
      let dr = null; const dim = () => sv.querySelectorAll('polyline').forEach(l => { l.style.transition = 'opacity .4s'; l.style.opacity = .25; });   // user 28 Dec: lines already made go faint when another friend is picked
      fr.onpointerdown = e => { if (busy) return; const [fx, fy] = frac(e, fr), j = r.pairs.findIndex((p, k) => !done.has(k) && near(p.from, fx, fy, .13)); if (j < 0) return; try { fr.setPointerCapture(e.pointerId); } catch (_) {} dim();
        dr = { j, pts: [[fx, fy]], seen: new Set(), el: add('<polyline fill="none" stroke="#ff3b8d" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 3px #fff)"/>', sv) }; };
      fr.onpointermove = e => { if (!dr) return; const [fx, fy] = frac(e, fr), l = dr.pts[dr.pts.length - 1]; if (Math.hypot(fx - l[0], fy - l[1]) < .012) return;
        if (dr.pts.length === 1) { sel = dr.j; veil(sel); selR.style.cssText = `left:${r.pairs[sel].from[0] * 100}%;top:${r.pairs[sel].from[1] * 100}%;border-color:#ffd21f`; }
        dr.pts.push([fx, fy]); (masks[dr.j].cells || []).forEach(([cx, cy], i) => { if (Math.hypot(cx - fx * 200, cy - fy * 242) < 13) dr.seen.add(i); }); dr.el.setAttribute('points', dr.pts.map(p => (p[0] * 500).toFixed(1) + ',' + (p[1] * 605).toFixed(1)).join(' ')); };
      fr.onpointerup = fr.onpointercancel = async () => { if (!dr) return; const d = dr; dr = null; if (d.pts.length < 6) return d.el.remove();          // a tap: the click below handles it
        dragged = true; setTimeout(() => dragged = false, 80); const [fx, fy] = d.pts[d.pts.length - 1], to = r.pairs.findIndex(p => near(p.to, fx, fy, .14));
        if (to === d.j && (!masks[d.j].cells || d.seen.size / masks[d.j].cells.length >= .6)) { sel = d.j; return good(); }
        d.el.style.transition = 'opacity .5s'; d.el.style.opacity = 0; setTimeout(() => d.el.remove(), 500); busy = true;
        if (to >= 0 && to !== d.j) { sfx.wrong(); anim(fr, 'wob'); await say(D.say.again); } else await say(r.hint); if (live()) busy = false; }; }
    /* workbook tracing page made interactive and CHECKED (user 24 Dec: page 31 "was always going to be a tracing activity"): one speech
       bubble of the page fills the screen; the page's own printed dots turn into solid line as the finger passes; a letter is done when
       half of its dots are covered (any direction; lenient since 28 Dec); all letters -> the words are said, then the next bubble. Dots: tools/trace_dots.py. */
    if (r.type === 'trace') { qc.style.display = 'none'; let pi = 0, lock = false, raf = 0;
      /* r.word (EXPRESS weeks 2-4, boss 28 Dec): trace a whole word in big dotted letters made by tools/word_dots.py (no book page behind) */
      const WSZ = 300, WGAP = 70, WT = window.GBK_TRACE && r.word && GBK_TRACE[r.word], wx0 = WT ? (1536 - (WT.length * WSZ + (WT.length - 1) * WGAP)) / 2 + 60 : 0;
      if (WT && !r.parts) r.parts = [{ crop: [0, 0, 1536], col: r.col || '#e0313f', say: r.sayw || r.word, letters: WT.map((_, i) => [wx0 + i * (WSZ + WGAP) - WGAP / 2, 0, wx0 + i * (WSZ + WGAP) + WSZ + WGAP / 2, 735]), dots: WT.flatMap((s, i) => s.map(([x, y]) => [wx0 + i * (WSZ + WGAP) + x * WSZ / 100, 196 + y * WSZ / 100])) }];
      const tf = add('<div style="position:absolute;inset:0;background-repeat:no-repeat;touch-action:none"><canvas width="1536" height="735" style="position:absolute;inset:0"></canvas></div>'); S.insertBefore(tf, S.querySelector('.parts'));
      const cx = tf.firstChild.getContext('2d'), hear = add('<div class="ibtn btn" data-nosfx style="left:1428px;top:124px">🔊</div>'); hear.onclick = () => { if (!busy) ask(); };
      if (WT) { const cw = WT.length * (WSZ + WGAP) + 60, card = document.createElement('div'); card.style.cssText = `position:absolute;left:${wx0 - WGAP / 2 - 30}px;top:150px;width:${cw}px;height:410px;background:#fffaf0;border:8px solid #fff;border-radius:44px;box-shadow:0 10px 0 #0002`; tf.insertBefore(card, tf.firstChild);
        const em = document.createElement('div'); em.textContent = r.e || '✏️'; em.className = 'gem'; em.style.cssText = `position:absolute;left:${wx0 - WGAP / 2 - 280}px;top:240px;width:240px;height:190px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:150px;line-height:1.2;animation:bob 1.2s infinite alternate;pointer-events:none`; tf.insertBefore(em, tf.firstChild);
        /* boss 28 Dec: when the voice repeats "디귿, 다람쥐!" the ㄷ inside the word lights up in the letter's colour. The first syllable is drawn twice:
           the coloured copy on top is cut down to the part where its first letter sits (HL = top, right, bottom, left to cut away, in %). */
        if (r.label) { const lb = document.createElement('div'), c0 = r.label[0], cut = HL[c0]; lb.textContent = r.label;
          if (cut) lb.innerHTML = `<span class="hl1" style="position:relative;display:inline-block">${c0}<i style="position:absolute;left:0;top:0;font-style:normal;color:${r.col === '#2a9d4a' ? '#f07800' : r.col};-webkit-text-stroke:0 transparent;clip-path:inset(${cut.map(v => v + '%').join(' ')});opacity:0;transition:opacity .3s">${c0}</i></span>${r.label.slice(1)}`; lb.style.cssText = `position:absolute;left:${wx0 - WGAP / 2 - 300}px;top:440px;width:300px;text-align:center;font:64px Jua;color:#fff;-webkit-text-stroke:10px #1d6b3a;paint-order:stroke fill;pointer-events:none`; tf.insertBefore(lb, tf.firstChild); } }
      const stars = add('<div style="position:absolute;left:50%;bottom:20px;transform:translateX(-50%);display:flex;gap:10px;background:#fff8e6;border-radius:40px;padding:8px 22px;box-shadow:0 6px 0 #d99a2b;font-size:36px"></div>');
      const hand = add('<div style="position:absolute;font-size:70px;pointer-events:none;transform:translate(-18px,-6px);filter:drop-shadow(0 4px 4px #0006);animation:bob .6s infinite alternate">👆</div>');
      let dots = [], P = null, k = 1, last = null;
      /* user 28 Dec night: "the tracing still feels a bit off". Three changes: the child's own finger line is drawn (ink), only the letter whose turn it is
         can light up (a touch no longer lights dots of the letters beside it), and the line sits closer to the finger (42 px, was 60) with 65% of a
         letter needed (was 50%) so a letter no longer fills itself in when half is still untouched. */
      let ink = [];
      const REACH = 42, NEED = .65;   // boss 28 Dec: lenient for 3-year-olds. A finger within 60 px of a dot counts (was 26), a letter is done at half its dots (was 90%), and a fast scribble counts along its whole path
      /* user 28 Dec: tracing only the top bar of ㄱ finished the whole letter. Half the dots is not enough on its own: the letter's box is cut
         into four corners and EVERY corner that holds part of the letter must be traced too (40% of its dots), so no part can be left out. */
      const done = li => { const a = dots.filter(d => d.li === li); if (a.filter(d => d.on).length < a.length * NEED) return false;
        { const sk = {}; for (const d of a) if (d.sk >= 0) { const s = sk[d.sk] = sk[d.sk] || [0, 0]; s[0]++; if (d.on) s[1]++; } if (Object.values(sk).some(([n, on]) => n >= 4 && on < n * .5)) return false; }
        const xs = a.map(d => d.x), ys = a.map(d => d.y), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2;
        return [0, 1, 2, 3].every(c => { const q = a.filter(d => (d.x > mx) + 2 * (d.y > my) === c); return q.length < a.length * .1 || q.filter(d => d.on).length >= q.length * .4; }); };
      const cur = () => P.letters.findIndex((_, i) => !done(i));
      const open = () => { P = r.parts[pi]; k = 1536 / P.crop[2]; tf.style.backgroundImage = r.page ? 'url(' + r.page + ')' : 'none'; tf.style.backgroundSize = r.pw * k + 'px auto'; tf.style.backgroundPosition = -P.crop[0] * k + 'px ' + -P.crop[1] * k + 'px';
        dots = []; ink = []; for (const [x, y] of P.dots) { const li = P.letters.findIndex(b => x >= b[0] && x < b[2] && y >= b[1] && y < b[3]); if (li >= 0) dots.push({ x: (x - P.crop[0]) * k, y: (y - P.crop[1]) * k, li, on: false }); }
        /* user 28 Dec night: drawing only the down line of ㅏ also filled its little side bar. Every dot now knows which way its stroke runs (from the dots
           around it) and which stroke it belongs to (neighbours running the same way). A finger lights a dot from a distance only when it MOVES ALONG
           that stroke; crossing it lights just the dots right under the finger. And a letter is done only when every one of its strokes is traced. */
        for (const d of dots) { const nb = dots.filter(e => e.li === d.li && Math.hypot(e.x - d.x, e.y - d.y) < 36), n = nb.length, mx = nb.reduce((s, e) => s + e.x, 0) / n, my = nb.reduce((s, e) => s + e.y, 0) / n;
          let sxx = 0, syy = 0, sxy = 0; for (const e of nb) { sxx += (e.x - mx) ** 2; syy += (e.y - my) ** 2; sxy += (e.x - mx) * (e.y - my); }
          const th = .5 * Math.atan2(2 * sxy, sxx - syy), tr = sxx + syy, df = Math.hypot(sxx - syy, 2 * sxy), l1 = (tr + df) / 2, l2 = (tr - df) / 2; d.ux = Math.cos(th); d.uy = Math.sin(th); d.an = n < 3 || l1 <= 0 ? 0 : 1 - l2 / l1; d.sk = -1; }
        { let ns = 0; const line = d => d.an > .8; for (const d of dots) { if (!line(d) || d.sk >= 0) continue; d.sk = ns; const st = [d]; while (st.length) { const c = st.pop(); for (const e of dots) if (e.sk < 0 && line(e) && e.li === c.li && Math.hypot(e.x - c.x, e.y - c.y) < 32 && Math.abs(e.ux * c.ux + e.uy * c.uy) > .8) { e.sk = ns; st.push(e); } } ns++; } }
        stars.innerHTML = P.letters.map(() => '<i style="font-style:normal;filter:grayscale(1);opacity:.35;transition:.3s">⭐</i>').join(''); const f = dots.filter(d => d.li === 0).sort((a, b) => a.y - b.y || a.x - b.x)[0]; hand.style.display = ''; hand.style.left = f.x + 'px'; hand.style.top = f.y + 'px'; };
      /* user 28 Dec night: "I would like the 기능 we have in the GB Magic Library writing (tracing)" = ../cest-la-vie/app/coloring/tracing.js: the dotted
         letters are only a GUIDE, the child's own pen line stays exactly as written, nothing fills itself in, with Undo, Start again and Done.
         Kept from GB Kinder: it is CHECKED. Each pen stroke quietly marks the guide dots it runs along (apply); a letter's star lights when all its
         strokes are written; Done finishes when every letter has its star, otherwise the missing dots flash and the voice asks to try again. */
      let flash = 0, cs = null;
      const box = (d, x, y) => { const b = P.letters[d.li]; return x > (b[0] - P.crop[0]) * k - 20 && x < (b[2] - P.crop[0]) * k + 20 && y > (b[1] - P.crop[1]) * k - 20 && y < (b[3] - P.crop[1]) * k + 20; };
      const apply = (st, x, y) => { const from = st.last || { x, y }, n = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / 12));
        if (!st.last) { st.anc = { x, y }; st.dir = null; } else if (Math.hypot(x - st.anc.x, y - st.anc.y) > 12) { const l = Math.hypot(x - st.anc.x, y - st.anc.y); st.dir = [(x - st.anc.x) / l, (y - st.anc.y) / l]; st.anc = { x, y }; } st.last = { x, y };
        for (let q = 1; q <= n; q++) { const px = from.x + (x - from.x) * q / n, py = from.y + (y - from.y) * q / n;
          for (const d of dots) if (!d.on) { const ds = Math.hypot(d.x - px, d.y - py); if (ds < 16 || (ds < REACH && box(d, px, py) && (d.an <= .8 || (st.dir && Math.abs(st.dir[0] * d.ux + st.dir[1] * d.uy) > .5)))) d.on = true; } } };
      const redo = () => { dots.forEach(d => d.on = false); for (const s of ink) { const st = {}; for (const p of s) apply(st, p[0], p[1]); } };
      const marks = quiet => { P.letters.forEach((_, i) => { const st = stars.children[i], ok = done(i), was = st.style.opacity === '1'; st.style.opacity = ok ? 1 : .35; st.style.filter = ok ? 'none' : 'grayscale(1)'; st.style.transform = ok ? 'scale(1.15)' : '';
          if (ok && !was && !quiet) { const a = dots.filter(d => d.li === i); sfx.tap(); burst(a.reduce((n, d) => n + d.x, 0) / a.length, a.reduce((n, d) => n + d.y, 0) / a.length); } });
        const all = cur() < 0; ok.style.opacity = ink.length ? 1 : .4; ok.style.animation = all ? 'bob .5s infinite alternate' : ''; un.style.opacity = bin.style.opacity = ink.length ? 1 : .4;
        if (all) { hand.style.display = ''; hand.style.left = '1456px'; hand.style.top = '578px'; } else if (ink.length) hand.style.display = 'none'; };
      const un = add('<div class="ibtn btn" data-nosfx style="left:1428px;top:232px">↩️</div>'), bin = add('<div class="ibtn btn" data-nosfx style="left:1428px;top:340px">🗑️</div>'), ok = add('<div class="ibtn btn" data-nosfx style="left:1428px;top:500px">✅</div>');
      un.onclick = () => { if (lock || !ink.length) return; ink.pop(); redo(); marks(true); sfx.tap(); };
      bin.onclick = () => { if (lock || !ink.length) return; ink = []; redo(); marks(true); sfx.tap(); };
      ok.onclick = async () => { if (lock || !ink.length) return; if (cur() >= 0) { lock = true; flash = performance.now() + 2200; sfx.wrong(); await say(D.say.again); if (live()) lock = false; return; }
        lock = true; cs = null; hand.style.display = 'none'; sfx.right(); await wait(500); if (!live()) return; stopVoice(); { const hi = tf.querySelector('.hl1 i'); if (hi) { hi.style.opacity = 1; anim(hi.parentNode, 'hop'); } } await say(P.say); if (!live()) return; await wait(500); if (!live()) return;
        if (++pi < r.parts.length) { open(); marks(true); lock = false; } else { cancelAnimationFrame(raf); win(768, 360); } };
      const paint = now => { if (!live()) return; cx.clearRect(0, 0, 1536, 735); const fl = now < flash, pu = 1 + .3 * Math.sin(now / 120);
        for (const d of dots) { if (d.on) continue; if (fl) { cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(d.x, d.y, 10 * pu, 0, 7); cx.fill(); cx.fillStyle = '#ffb400'; cx.beginPath(); cx.arc(d.x, d.y, 7 * pu, 0, 7); cx.fill(); }
          else if (WT) { cx.fillStyle = '#b9ae98'; cx.beginPath(); cx.arc(d.x, d.y, 7, 0, 7); cx.fill(); } }
        cx.lineCap = cx.lineJoin = 'round'; cx.strokeStyle = cx.fillStyle = P.col; cx.lineWidth = 17;
        for (const s of ink) { cx.beginPath(); s.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1])); cx.stroke(); cx.beginPath(); cx.arc(s[0][0], s[0][1], 8.5, 0, 7); cx.fill(); }
        raf = requestAnimationFrame(paint); };
      const pt = e => { const [fx, fy] = frac(e, S); return [fx * 1536, fy * 735]; };
      tf.onpointerdown = e => { if (lock) return; try { tf.setPointerCapture(e.pointerId); } catch (_) {} const p = pt(e); cs = { pts: [p] }; ink.push(cs.pts); apply(cs, p[0], p[1]); marks(); };
      tf.onpointermove = e => { if (!cs || lock) return; const p = pt(e), l = cs.pts[cs.pts.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 3) return; cs.pts.push(p); apply(cs, p[0], p[1]); marks(); };
      tf.onpointerup = tf.onpointercancel = () => { cs = null;   // user 29 Dec: the check button was not noticed -> a fully written letter finishes by itself a moment after the finger lifts
        if (!lock && ink.length && cur() < 0) setTimeout(() => { if (live() && !lock && !cs && cur() < 0) ok.onclick(); }, 1100); };
      open(); marks(true); raf = requestAnimationFrame(paint); }
    /* EXPRESS weeks 2-4 (boss 28 Dec): the story's present box. Letters bob around it; only this week's letter may go in
       (r.letter, r.others). A right tap flies into the box, a wrong one wobbles and stays out. */
    /* MANITO frame (boss 28 Dec: the letter activities must match the story's 활동, 비밀친구 마니또). 'manito' = draw a card: the secret
       friend (kept in P.manito); 'reveal' = the last round of week 4: tap the box, the friend comes out, "내 마니또는 바로 너야!" */
    const pal = () => D.friends.find(f => f.id === P.manito) || D.friends[2];
    if (r.type === 'manito' || r.type === 'reveal') { qc.style.display = 'none'; const hear = add('<div class="ibtn btn" data-nosfx style="left:1428px;top:124px">🔊</div>'); hear.onclick = () => { if (!busy) ask(); };
      const ttl = add(`<div style="position:absolute;left:0;top:118px;width:1536px;text-align:center;font:58px Jua;color:#fff;-webkit-text-stroke:10px #1d6b3a;paint-order:stroke fill;pointer-events:none">${tidy(r.q)}</div>`);
      const face = (f, x, y, s) => add(`<img class="pop" src="${f.pic}" style="position:absolute;left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;object-fit:contain;filter:drop-shadow(0 10px 0 #0003)">`);   // the friend's whole cut-out (tools/cutouts.py)
      if (r.type === 'manito') { const order = [...D.friends].sort(() => Math.random() - .5);
        const cards = order.map((f, j) => { const c = add(`<div class="btn" data-nosfx style="position:absolute;left:${318 + j * 320}px;top:270px;width:260px;height:340px;border-radius:40px;background:${['#e0313f', '#1f5fd0', '#e58a00'][j]};border:10px solid #fff;box-shadow:0 12px 0 #0003;font:170px/320px Jua;text-align:center;color:#fff;animation:bob ${1.1 + j * .15}s infinite alternate;--r:${[-3, 2, -2][j]}deg;transition:opacity .4s">?</div>`);
          c.onclick = async () => { if (busy) return; busy = true; sfx.tap(); cards.forEach(o => { if (o !== c) o.style.opacity = 0; }); c.style.animation = 'none'; anim(c, 'hop'); await wait(500); if (!live()) return;
            c.style.opacity = 0; P.manito = f.id; save(); face(f, 448 + j * 320, 420, 300); add(`<div class="pop" style="position:absolute;left:${298 + j * 320}px;top:590px;width:300px;text-align:center;font:70px Jua;color:#fff;-webkit-text-stroke:10px #1d6b3a;paint-order:stroke fill">${f.n}</div>`); r.fb = f.fb; await wait(300); if (live()) win(448 + j * 320, 420); }; return c; }); }
      else { /* boss 29 Dec: tap the box -> the Manito comes out ("내 마니또는 바로 너야!") and says "와! 고마워!" in a bubble -> the gift box appears IN FRONT of
           the friend -> tap it -> the six gifts of weeks 2 and 3 stand around the friend -> tap a gift: its word shows (ㅏ / ㅓ lit) and is read aloud.
           The round ends when all six were tapped, or with the check button. */
        const f = pal(), mk = (x, y, w) => add(`<img class="btn" data-nosfx src="art/cut-box.png" style="position:absolute;left:${x - w / 2}px;top:${y}px;width:${w}px;filter:drop-shadow(0 12px 0 #0003);animation:bob 1s infinite alternate">`);
        const box = mk(768, 300, 340), gone = b => { b.style.animation = 'none'; b.style.transition = 'transform .5s,opacity .5s'; b.style.transform = 'translateY(140px) scale(.6)'; b.style.opacity = 0; b.style.pointerEvents = 'none'; };
        box.onclick = async () => { if (busy) return; busy = true; sfx.tap(); box.style.animation = 'none'; anim(box, 'hop'); await wait(450); if (!live()) return; gone(box);
          face(f, 768, 400, 330); add(`<div class="pop" style="position:absolute;left:468px;top:585px;width:600px;text-align:center;font:70px Jua;color:#fff;-webkit-text-stroke:10px #1d6b3a;paint-order:stroke fill">${f.n}</div>`);
          sfx.right(); burst(768, 400); await wait(500); if (!live()) return; await say(r.say1); if (!live()) return;
          const bub = add(`<div class="pop" style="position:absolute;left:880px;top:176px;padding:14px 34px;border-radius:44px;background:#fff;border:7px solid #1d6b3a;font:54px Jua;color:#1d6b3a;box-shadow:0 8px 0 #0003;white-space:nowrap">${r.thanks}<i style="position:absolute;left:40px;bottom:-26px;width:36px;height:36px;background:#fff;border-right:7px solid #1d6b3a;border-bottom:7px solid #1d6b3a;transform:rotate(45deg);border-radius:0 0 8px 0"></i></div>`);
          await say(r.thanks); if (!live()) return; await wait(300);
          const box2 = mk(768, 470, 230); box2.classList.add('pop'); const hand = add('<div style="position:absolute;left:800px;top:600px;font-size:70px;pointer-events:none;filter:drop-shadow(0 4px 4px #0006);animation:bob .6s infinite alternate">👆</div>'); busy = false;
          box2.onclick = async () => { if (busy) return; busy = true; sfx.tap(); hand.remove(); anim(box2, 'hop'); await wait(450); if (!live()) return; gone(box2); bub.style.transition = 'opacity .4s'; bub.style.opacity = 0;
            const gs = list.filter(q => q.type === 'gift').flatMap(q => q.choices.map(ch => ({ ...ch, col: q.col }))).slice(0, 6), sp = [[360, 250], [270, 425], [360, 600], [1176, 250], [1266, 425], [1176, 600]], seen = new Set(); let ended = false;
            const end = async () => { if (ended) return; ended = true; busy = true; ok.remove(); await wait(300); if (live()) win(768, 150); };
            const ok = add('<div class="ibtn btn" data-nosfx style="left:1428px;top:610px;background:#2fb85a;display:none">✅</div>'); ok.onclick = () => { if (!busy) end(); };
            gs.forEach((ch, n) => { const [x, y] = sp[n], g = add(`<div class="gem pop btn" data-nosfx style="position:absolute;left:${x - 65}px;top:${y - 70}px;width:130px;height:130px;display:flex;align-items:center;justify-content:center;font-size:100px;animation-delay:${.15 + n * .15}s;animation-fill-mode:both;filter:drop-shadow(0 8px 0 #0003)">${ch.e}</div>`);
              const c0 = ch.t[0], cut = HL[c0], lb = add(`<div style="position:absolute;left:${x - 130}px;top:${y + 52}px;width:260px;text-align:center;font:46px/50px Jua;color:#fff;-webkit-text-stroke:9px #1d6b3a;paint-order:stroke fill;pointer-events:none;display:none">${cut ? `<span style="position:relative;display:inline-block">${c0}<i style="position:absolute;left:0;top:0;font-style:normal;color:${ch.col};-webkit-text-stroke:0 transparent;clip-path:inset(${cut.map(v => v + '%').join(' ')})">${c0}</i></span>${ch.t.slice(1)}` : ch.t}</div>`);
              g.onclick = async () => { if (busy) return; busy = true; sfx.tap(); g.style.animation = 'none'; anim(g, 'hop'); lb.style.display = ''; anim(lb, 'pop'); seen.add(n); await say(ch.t); if (!live() || ended) return; busy = false; ok.style.display = ''; if (seen.size === gs.length) { await wait(500); if (live()) end(); } }; });
            sfx.right(); burst(768, 400); if (r.q2) { ttl.innerHTML = tidy(r.q2); anim(ttl, 'pop'); hear.onclick = () => { if (!busy) { busy = true; say(r.q2).then(() => { if (live() && !ended) busy = false; }); } }; await wait(600); if (!live()) return; await say(r.q2); } else await wait(900); if (live()) busy = false; }; }; } }
    /* LEVEL C number 1 = 문장 부호 (boss 29 Dec). 'mark' round: the story's bear lost the marks of its sentences. A sentence stands on a card with a
       dashed hole where the mark belongs; the child drags the right mark tile onto the sentence. Right -> the mark drops into every hole and the
       voice reads the whole sentence; wrong -> it jumps back. r.items = [{ hole: 'text with _ for each hole', m: the mark, say: the whole sentence }];
       a pair mark (“” or ‘’) fills two holes, opening and closing. */
    if (r.type === 'mark') { qc.style.display = 'none'; const hear = add('<div class="ibtn btn" data-nosfx style="left:1428px;top:124px">🔊</div>'); hear.onclick = () => { if (!busy) ask(); };
      add(`<div style="position:absolute;left:0;top:112px;width:1536px;text-align:center;font:60px Jua;color:#fff;-webkit-text-stroke:10px #1d6b3a;paint-order:stroke fill;pointer-events:none">${r.head.replace(/ ([^가-힣]+)$/, ' <span style="font-family:Georgia,serif;font-weight:700">$1</span>')}</div>
        <div style="position:absolute;left:0;top:186px;width:1536px;text-align:center;font:34px Jua;color:#fffbe0;-webkit-text-stroke:7px #1d6b3a;paint-order:stroke fill;pointer-events:none">${r.sub}</div>`);
      add('<img src="art/c1a-cut-bear.png" style="position:absolute;left:70px;top:330px;width:250px;height:282px;object-fit:contain;filter:drop-shadow(0 8px 0 #0003);animation:bob 1.4s infinite alternate;pointer-events:none">');
      const card = add('<div style="position:absolute;left:350px;top:262px;width:1010px;height:218px;box-sizing:border-box;padding:14px 40px;background:#fffaf0;border:8px solid #fff;border-radius:44px;box-shadow:0 10px 0 #0002;display:flex;align-items:center;justify-content:center;text-align:center;font:54px/1.5 Jua;color:#333;word-break:keep-all;pointer-events:none"></div>');
      const stars = add('<div style="position:absolute;left:92px;top:630px;display:flex;gap:10px;background:#fff8e6;border-radius:40px;padding:8px 22px;box-shadow:0 6px 0 #d99a2b;font-size:36px">' + '<i style="font-style:normal;filter:grayscale(1);opacity:.35;transition:.3s">⭐</i>'.repeat(r.items.length) + '</div>');
      const cols = ['#e0313f', '#1f5fd0', '#e58a00', '#9a3fd0'], nT = r.tiles.length, tw = 170, gap = 56, tx0 = 350 + (1010 - nT * tw - (nT - 1) * gap) / 2; let si = 0;
      const draw = fill => { const it = r.items[si], ps = it.hole.split('_'), pair = [...it.m].length > 1; card.innerHTML = '<div>' + ps.map((p, j) => p + (j < ps.length - 1 ? (fill
        ? `<b style="display:inline-block;font:700 1.3em/1 Georgia,serif;color:#e0313f;margin:0 3px;animation:hop .5s">${pair ? [...it.m][j % 2] : it.m}</b>`
        : '<b style="display:inline-block;width:52px;height:62px;margin:0 6px;vertical-align:middle;border:5px dashed #e58a00;border-radius:14px;background:#fff3c4;animation:bob .7s infinite alternate"></b>') : '')).join('') + '</div>'; };
      draw(false);
      r.tiles.forEach((m, j) => { const hx = tx0 + j * (tw + gap), hy = 520, t = add(`<div class="btn" data-nosfx style="position:absolute;left:${hx}px;top:${hy}px;width:${tw}px;height:150px;border-radius:38px;background:#fffaf0;border:8px solid #fff;box-shadow:0 10px 0 #0003;font:700 112px/132px Georgia,serif;text-align:center;color:${cols[j % 4]};animation:bob ${1.1 + j * .13}s infinite alternate;touch-action:none;cursor:grab">${[...m].join(' ')}</div>`);
        const pos = e => { const [px0, py0] = frac(e, S); return [px0 * 1536, py0 * 735]; }; let grab = null;
        const home = () => { t.style.transition = 'left .45s,top .45s,transform .3s'; t.style.left = hx + 'px'; t.style.top = hy + 'px'; t.style.transform = ''; t.style.zIndex = ''; setTimeout(() => { if (live() && !grab) t.style.animation = `bob ${1.1 + j * .13}s infinite alternate`; }, 480); };
        const over = () => { const cx0 = t.offsetLeft + tw / 2, cy0 = t.offsetTop + 75; return cx0 > 330 && cx0 < 1380 && cy0 > 230 && cy0 < 500; };
        t.onpointerdown = e => { if (busy) return; const [x, y] = pos(e); grab = [x - t.offsetLeft, y - t.offsetTop]; hand.style.display = 'none'; sfx.tap(); t.setPointerCapture && t.setPointerCapture(e.pointerId); t.style.animation = 'none'; t.style.transition = 'transform .15s'; t.style.transform = 'scale(1.15) rotate(-4deg)'; t.style.zIndex = 5; };
        t.onpointermove = e => { if (!grab) return; const [x, y] = pos(e); t.style.left = x - grab[0] + 'px'; t.style.top = y - grab[1] + 'px'; card.style.transform = over() ? 'scale(1.03)' : ''; };
        t.onpointerup = t.onpointercancel = async () => { if (!grab) return; grab = null; card.style.transform = ''; if (!over()) return home();
          if (m !== r.items[si].m) { busy = true; sfx.wrong(); anim(card, 'wob'); home(); await say(D.say.again); if (live()) busy = false; return; }
          busy = true; home(); draw(true); sfx.right(); burst(855, 370); const st = stars.children[si]; st.style.opacity = 1; st.style.filter = 'none';
          await wait(500); if (!live()) return; await say(r.items[si].say); if (!live()) return; await wait(700); if (!live()) return;
          if (++si < r.items.length) { draw(false); busy = false; } else win(855, 370); }; });
      const hand = add(`<div style="position:absolute;left:${tx0 + 60}px;top:560px;font-size:70px;pointer-events:none;filter:drop-shadow(0 4px 4px #0006);transition:left 1.1s ease-in-out,top 1.1s ease-in-out;z-index:6">👆</div>`); let hi = 0; const wave = setInterval(() => { if (!live() || hand.style.display === 'none') return clearInterval(wave); hi ^= 1; const k = r.tiles.indexOf(r.items[si].m); hand.style.left = (hi ? 840 : tx0 + k * (tw + gap) + 60) + 'px'; hand.style.top = (hi ? 380 : 560) + 'px'; }, 1300); }
    if (r.type === 'box') { qc.style.display = 'none'; const hear = add('<div class="ibtn btn" data-nosfx style="left:1428px;top:124px">🔊</div>'); hear.onclick = () => { if (!busy) ask(); };
      const title = add(`<div style="position:absolute;left:0;top:118px;width:1536px;text-align:center;font:58px Jua;color:#fff;-webkit-text-stroke:10px #1d6b3a;paint-order:stroke fill;pointer-events:none">${tidy(r.q)}</div>`);
      { const f = pal(); add(`<img src="${f.pic}" style="position:absolute;left:905px;top:440px;width:230px;height:230px;object-fit:contain;object-position:bottom;filter:drop-shadow(0 8px 0 #0003);animation:bob 1.4s infinite alternate;pointer-events:none">`); }   // whose box it is: my secret friend
      const box = add('<img src="art/cut-box.png" style="position:absolute;left:600px;top:350px;width:300px;height:343px;filter:drop-shadow(0 12px 0 #0003);pointer-events:none">');
      const stars = add('<div style="position:absolute;left:400px;top:620px;display:flex;gap:10px;background:#fff8e6;border-radius:40px;padding:8px 22px;box-shadow:0 6px 0 #d99a2b;font-size:36px">' + '<i style="font-style:normal;filter:grayscale(1);opacity:.35;transition:.3s">⭐</i>'.repeat(3) + '</div>');
      const spots = [[150, 250], [420, 330], [1050, 215], [1290, 240], [190, 500], [1250, 470]], tiles = [r.letter, r.others[0], r.also || r.letter, r.others[1], r.others[2], r.letter]   /* r.also (week 4 review): a second letter that may go in too */, cols = ['#e0313f', '#1f5fd0', '#e58a00', '#2a9d4a', '#9a3fd0', '#e0218a']; let got = 0;
      tiles.forEach((ch, j) => { const t = add(`<div class="btn" data-nosfx style="position:absolute;left:${spots[j][0]}px;top:${spots[j][1]}px;width:150px;height:150px;border-radius:38px;background:#fffaf0;border:8px solid #fff;box-shadow:0 10px 0 #0003;font:112px/142px Jua;text-align:center;color:${cols[j]};animation:bob ${1.1 + j * .13}s infinite alternate;--r:${j % 2 ? 4 : -4}deg;transition:left .9s,top .9s,transform .9s,opacity .9s">${ch}</div>`);
        /* DRAG AND DROP (user 28 Dec: more fun than tapping): pick a letter up, carry it, let go over the box.
           Right letter -> it drops in; wrong letter -> it jumps back out; let go anywhere else -> it floats home. */
        const home = spots[j], pos = e => { const [px0, py0] = frac(e, S); return [px0 * 1536, py0 * 735]; }; let grab = null;
        const back2 = () => { t.style.transition = 'left .45s,top .45s,transform .3s'; t.style.left = home[0] + 'px'; t.style.top = home[1] + 'px'; t.style.transform = ''; t.style.zIndex = ''; setTimeout(() => { if (live() && !t.dataset.in && !grab) t.style.animation = `bob ${1.1 + j * .13}s infinite alternate`; }, 480); };
        t.style.touchAction = 'none'; t.style.cursor = 'grab';
        t.onpointerdown = e => { if (busy || t.dataset.in) return; const [x, y] = pos(e); grab = [x - t.offsetLeft, y - t.offsetTop]; hand.style.display = 'none'; sfx.tap(); t.setPointerCapture && t.setPointerCapture(e.pointerId); t.style.animation = 'none'; t.style.transition = 'transform .15s'; t.style.transform = 'scale(1.18) rotate(-4deg)'; t.style.zIndex = 5; };
        t.onpointermove = e => { if (!grab) return; const [x, y] = pos(e); t.style.left = x - grab[0] + 'px'; t.style.top = y - grab[1] + 'px'; const over = Math.abs(x - grab[0] + 75 - 750) < 190 && Math.abs(y - grab[1] + 75 - 520) < 200; box.style.transform = over ? 'scale(1.08)' : ''; };
        t.onpointerup = t.onpointercancel = async e => { if (!grab) return; grab = null; box.style.transform = ''; const cx0 = t.offsetLeft + 75, cy0 = t.offsetTop + 75, over = Math.abs(cx0 - 750) < 190 && Math.abs(cy0 - 520) < 200;
          if (!over) return back2();
          if (ch !== r.letter && ch !== r.also) { busy = true; sfx.wrong(); anim(box, 'wob'); back2(); await say(D.say.again); if (live()) busy = false; return; }
          t.dataset.in = 1; t.style.transition = 'left .45s,top .45s,transform .45s,opacity .45s'; t.style.left = '675px'; t.style.top = '430px'; t.style.transform = 'scale(.2) rotate(200deg)'; t.style.opacity = 0;
          const st = stars.children[got++]; st.style.opacity = 1; st.style.filter = 'none'; sfx.right(); setTimeout(() => { if (live()) { anim(box, 'hop'); burst(750, 420); } }, 380);
          if (got === 3) { busy = true; await wait(900); if (live()) win(750, 500); } }; });
      /* a hand shows the way once: from a right letter to the box */
      const hand = add('<div style="position:absolute;left:1070px;top:390px;font-size:70px;pointer-events:none;filter:drop-shadow(0 4px 4px #0006);transition:left 1.1s ease-in-out,top 1.1s ease-in-out;z-index:6">👆</div>'); let hi = 0; const wave = setInterval(() => { if (!live() || hand.style.display === 'none') return clearInterval(wave); hi ^= 1; hand.style.left = (hi ? 740 : 1070) + 'px'; hand.style.top = (hi ? 520 : 390) + 'px'; }, 1300); }
    /* gifts: every choice starts with this week's letter. The child taps a gift, hears its word and WRITES its first letter (ov = a trace round),
       then comes back here for the next gift; the round is done when all the gifts are written (boss 28 Dec: learn the word and practice writing). */
    /* boss 29 Dec: beside a Manito question the left side shows a SCENE of the question (the story's own characters), not a story page:
       the child's secret friend, the gift box and a thought cloud; every gift already written sits by the box. Built from the book cut-outs. */
    if (r.type === 'gift') { const f = pal(), got = [...(gdone[i] || [])];
      add(`<div class="frame" style="left:56px;top:128px;width:770px;height:466px;background:radial-gradient(circle at 50% 38%,#fff6c9,#ffd76a)"><i style="background:none">
        <b style="position:absolute;left:0;right:0;bottom:0;height:120px;background:#f6a93b;border-radius:50% 50% 0 0/40px 40px 0 0"></b>
        <img src="${f.pic}" style="position:absolute;left:70px;bottom:44px;height:330px;width:300px;object-fit:contain;object-position:bottom;animation:bob 1.6s infinite alternate">
        <img src="art/cut-box.png" style="position:absolute;right:90px;bottom:50px;height:250px;width:270px;object-fit:contain;object-position:bottom">
        <b style="position:absolute;right:150px;top:26px;width:150px;height:120px;border-radius:50%;background:#fff;box-shadow:0 6px 0 #0002;display:grid;place-items:center;font:400 84px Jua;color:${r.col};animation:bob 1.1s infinite alternate">${got.length < r.choices.length ? '?' : '♥'}</b>
        <b style="position:absolute;right:232px;top:150px;width:26px;height:26px;border-radius:50%;background:#fff"></b>
        ${got.map((j, n) => `<span class="gem" style="position:absolute;left:${330 + n * 96}px;bottom:26px;width:92px;height:92px;display:flex;align-items:center;justify-content:center;font-size:70px">${r.choices[j].e}</span>`).join('')}
      </i></div>`);
      r.choices.forEach((ch, j) => { const b = add(`<div class="pick btn" data-nosfx style="left:${880 + j * 206}px;top:${top}px;width:188px;height:196px">${ch.img ? `<img src="${ch.img}">` : `<span>${ch.e}</span>`}${ch.t}</div>`); const was = gdone[i] && gdone[i].has(j); if (was) { b.classList.add('ok'); b.insertAdjacentHTML('beforeend', '<i style="position:absolute;right:6px;top:4px;font-style:normal;font-size:40px">✅</i>'); }
        b.onclick = async () => { if (busy) return; busy = true; b.classList.add('ok'); anim(b, 'hop'); sfx.tap(); await say(ch.t); if (!live()) return; await wait(250); if (!live()) return;
          const left = r.choices.length - (gdone[i] ? gdone[i].size : 0) - (was ? 0 : 1), tr = list.find(x => x.type === 'trace' && x.word === r.letter);
          ov = { type: 'trace', word: r.letter, sayw: ch.r || ch.s || r.name, e: ch.e, label: ch.t, col: r.col, q: ch.s || r.q2,   /* boss 28 Dec: the voice says "개구리의 기역!" for each gift, "참 잘했어요!" after the third */ fb: left > 0 && tr ? tr.fb : r.fb, gift: j, of: r.choices.length }; show(); }; }); }
    if (r.type === 'find') { const fr = add(`<div class="frame btn" data-nosfx style="left:56px;top:${r.h ? 128 : 176}px;width:770px;height:${r.h || 343}px"><i style="background-image:url(${r.pic})"></i></div>`), found = new Set(), asp = 770 / (r.h || 343), rad = r.rad || .3;
      // r.seek: the narrator names one thing at a time ("로지를 찾아보세요!") and only that one counts
      const chips = r.items.map((it, j) => add(`<div class="pick word" style="left:${880 + (j % 2) * 308}px;top:${top + (j / 2 | 0) * 118}px;width:292px;height:100px">${it.t}</div>`));
      fr.onclick = async e => { if (busy) return; const bx = fr.getBoundingClientRect(), [fx, fy] = frac(e, fr);
        const j = r.items.findIndex((it, j) => !found.has(j) && (!r.seek || j === found.size) && Math.hypot((fx - it.x) * asp, fy - it.y) < rad);
        if (j < 0) { sfx.wrong(); anim(fr, 'wob'); if (r.seek) { busy = true; await say(D.say.again); if (live()) busy = false; } return; }
        found.add(j); const it = r.items[j]; add(`<b class="ring pop" style="left:${it.x * 100}%;top:${it.y * 100}%;${r.ring ? `width:${r.ring}px;height:${r.ring}px;margin:${-r.ring / 2}px 0 0 ${-r.ring / 2}px` : ''}"></b>`, fr); chips[r.count ? found.size - 1 : j].classList.add('ok'); sfx.tap(); burst(56 + it.x * 770, (r.h ? 128 : 176) + it.y * (r.h || 343)); busy = true; await say(r.count ? ['하나', '둘', '셋', '넷', '다섯', '여섯'][found.size - 1] : it.say || it.t); if (!live()) return;   // r.count: any order, counted aloud
        const nx = r.seek && r.items[found.size]; if (nx) { qc.querySelector('.q').innerHTML = tidy(nx.ask); await wait(250); if (!live()) return; await say(nx.ask); if (!live()) return; } busy = false;
        if (found.size === r.items.length) win(441, 350); }; }
    /* workbook page to draw, color or trace on. Same tools as GB Magic Library's book maker (cest-la-vie/app/coloring simple mode:
       Brush soft and see-through, Pencil grainy, Marker solid, Bucket, Eraser, three sizes, Undo, 8 colours) plus Start again;
       ✅ wakes up after the first mark. The picture (page + drawing) stays on this device. */
    if (r.type === 'draw') { const CW = 1000, CH = 1210, fr = add(`<div class="frame" style="left:190px;top:112px;width:500px;height:605px"><i style="background-image:url(${r.pic})"></i><canvas width="${CW}" height="${CH}" class="dcv"></canvas><canvas width="${CW}" height="${CH}" class="dcv" style="pointer-events:none"></canvas></div>`),
        [cv, tp] = fr.querySelectorAll('canvas'), cx = cv.getContext('2d', { willReadFrequently: true }), tx = tp.getContext('2d', { willReadFrequently: true });
      const page = new Image(); page.src = r.pic;
      let col = '#e5342e', tool = 'marker', size = 22, down = false, marks = 0, last = null; const undo = [];
      const ok = add(`<div class="mic btn wait" data-nosfx style="left:1340px;top:${top + 176}px;width:136px;height:136px;font-size:72px;background:radial-gradient(circle at 35% 30%,#fff,#d9ffd9);box-shadow:0 10px 0 #2a8c4d,0 16px 16px #0003">✅</div>`);
      const used = n => { marks = n; ok.classList.toggle('wait', !n); ok.classList.toggle('go', !!n); };
      const keep = () => { undo.push([cx.getImageData(0, 0, CW, CH), marks]); if (undo.length > 12) undo.shift(); };
      const pt = e => { const [px0, py0] = frac(e, cv); return [px0 * CW, py0 * CH]; };
      const rgb = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16));
      const noise = (x, y) => { const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return s - Math.floor(s); };
      const seg = (c, a, b) => { c.lineWidth = size * (tool === 'pencil' ? .6 : 1); c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0] + .1, b[1] + .1); c.stroke(); };
      // bucket: fills the shape under the finger, stopping at the page's dark lines and at other colours
      const fill = (px, py) => { const w = document.createElement('canvas'); w.width = CW; w.height = CH; const wc = w.getContext('2d'); wc.fillStyle = '#fff'; wc.fillRect(0, 0, CW, CH);
        try { wc.drawImage(page, 0, 0, CW, CH); } catch (x) {} wc.drawImage(cv, 0, 0); const src = wc.getImageData(0, 0, CW, CH).data, out = cx.getImageData(0, 0, CW, CH), o = out.data;
        px |= 0; py |= 0; { const k0 = (py * CW + px) * 4; if (src[k0] + src[k0 + 1] + src[k0 + 2] < 230) return; }   // never from a dark line: it would run along every outline
        const s0 = (py * CW + px) * 4, R = src[s0], G = src[s0 + 1], B = src[s0 + 2], [fr2, fg, fb] = rgb(col), seen = new Uint8Array(CW * CH), st = [py * CW + px]; seen[st[0]] = 1;
        const like = p => { const k = p * 4; return Math.abs(src[k] - R) + Math.abs(src[k + 1] - G) + Math.abs(src[k + 2] - B) < 70; };
        while (st.length) { const p = st.pop(), k = p * 4, x = p % CW; o[k] = fr2; o[k + 1] = fg; o[k + 2] = fb; o[k + 3] = 255;
          if (x > 0 && !seen[p - 1] && like(p - 1)) { seen[p - 1] = 1; st.push(p - 1); } if (x < CW - 1 && !seen[p + 1] && like(p + 1)) { seen[p + 1] = 1; st.push(p + 1); }
          if (p >= CW && !seen[p - CW] && like(p - CW)) { seen[p - CW] = 1; st.push(p - CW); } if (p < CW * (CH - 1) && !seen[p + CW] && like(p + CW)) { seen[p + CW] = 1; st.push(p + CW); } }
        cx.putImageData(out, 0, 0); };
      cv.onpointerdown = e => { if (busy) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} keep(); const p = pt(e);
        if (tool === 'fill') { fill(p[0], p[1]); sfx.tap(); used(marks + 1); return; }
        down = true; last = p; tp.style.opacity = tool === 'brush' ? .5 : 1;
        if (tool === 'erase') { cx.globalCompositeOperation = 'destination-out'; seg(cx, p, p); } else { tx.strokeStyle = col; seg(tx, p, p); } };
      cv.onpointermove = e => { if (!down) return; const p = pt(e); seg(tool === 'erase' ? cx : tx, last, p); last = p; };
      cv.onpointerup = cv.onpointercancel = () => { if (!down) return; down = false; cx.globalCompositeOperation = 'source-over';
        if (tool !== 'erase') { if (tool === 'pencil') { const im = tx.getImageData(0, 0, CW, CH), d = im.data; for (let k = 3; k < d.length; k += 4) if (d[k]) { const q = (k - 3) / 4, f = noise(q % CW, q / CW | 0); d[k] = f < .2 ? 10 : d[k] * (.3 + f * .65); } tx.putImageData(im, 0, 0); }
          cx.globalAlpha = tool === 'brush' ? .5 : 1; cx.drawImage(tp, 0, 0); cx.globalAlpha = 1; tx.clearRect(0, 0, CW, CH); }
        used(marks + 1); };
      ['#e5342e', '#ff8a1f', '#ffd21f', '#3fae49', '#2f8fe0', '#8a4fd0', '#7a4a2a', '#1d1a2b'].forEach((cl, j) => { const bl = add(`<div class="ball btn crayon ${j ? '' : 'on'}" data-nosfx style="left:${880 + j * 76}px;top:${top}px;width:66px;height:66px;background:${cl}"></div>`);
        bl.onclick = () => { col = cl; S.querySelectorAll('.crayon').forEach(x => x.classList.toggle('on', x === bl)); if (tool === 'erase') pickTool('marker'); sfx.tap(); }; });
      const pickTool = t => { tool = t; S.querySelectorAll('.tool[data-t]').forEach(x => x.classList.toggle('on', x.dataset.t === t)); };
      [['brush', '🖌️'], ['pencil', '✏️'], ['marker', '🖍️'], ['fill', '🪣'], ['erase', '🧽']].forEach(([t, ic], j) => { add(`<div class="tool btn ${t === tool ? 'on' : ''}" data-t="${t}" data-nosfx style="left:${880 + j * 82}px;top:${top + 88}px">${ic}</div>`).onclick = () => { pickTool(t); sfx.tap(); }; });
      [12, 22, 40].forEach((z, j) => { const b = add(`<div class="tool size btn ${z === size ? 'on' : ''}" data-nosfx style="left:${1300 + j * 62}px;top:${top + 96}px"><i style="width:${10 + j * 12}px;height:${10 + j * 12}px"></i></div>`);
        b.onclick = () => { size = z; S.querySelectorAll('.tool.size').forEach(x => x.classList.toggle('on', x === b)); sfx.tap(); }; });
      add(`<div class="tool btn" data-nosfx style="left:880px;top:${top + 206}px">↩️</div>`).onclick = () => { const u = undo.pop(); if (!u) return; cx.putImageData(u[0], 0, 0); used(u[1]); sfx.tap(); };
      add(`<div class="tool btn" data-nosfx style="left:962px;top:${top + 206}px">🗑️</div>`).onclick = () => { if (!marks) return; keep(); cx.clearRect(0, 0, CW, CH); used(0); sfx.tap(); };
      ok.onclick = () => { if (busy || !marks) return; busy = true;
        try { const s = document.createElement('canvas'); s.width = CW / 2; s.height = CH / 2; const c = s.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, s.width, s.height); c.drawImage(page, 0, 0, s.width, s.height); c.drawImage(cv, 0, 0, s.width, s.height);
          s.toBlob(bl => { if (bl) putClip(`${D.id}:draw:${idx[i]}`, bl); }, 'image/jpeg', .8); } catch (x) {} win(1408, top + 244); }; }
    if (r.type === 'breathe') { let n = 0; const h = add(`<div class="heart btn" data-nosfx style="left:1085px;top:${top + 4}px">❤️</div>`), cnt = add(`<div class="dots" style="left:880px;width:600px;top:${top + 210}px"><i></i><i></i><i></i></div>`);
      h.onclick = async () => { if (busy) return; busy = true; tone(180, 120, .5, 'sine', .2); tone(170, 110, .4, 'sine', .16, .28); cnt.children[n].style.background = '#ff5a5a'; n++;
        const p = add(`<div class="puff" style="left:${1300}px;top:${top + 30 + n * 14}px">후~</div>`); setTimeout(() => p.remove(), 1100); await wait(900); if (!live()) return; if (n >= 3) win(1180, top + 100); else busy = false; }; }
    // EXPRESS (the book's last activity page): hear it, tap each numbered step to hear it, say the sentence
    // a lesson page that is only looked at or talked about: ✅ wakes up when the narrator has finished
    /* boss 29 Dec: on the 살펴봐요 screens a button makes the story picture FULL SCREEN (the frame crops it); tap the picture or the button, tap again to close. */
    if (r.type === 'look' && r.pic) { const fr = S.querySelector('.frame'), ic = d => `<svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`,
        OUT = 'M8 18V8h10M40 18V8H30M8 30v10h10M40 30v10H30', IN = 'M18 8v10H8M30 8v10h10M18 40V30H8M30 40V30h10';
      const zb = add(`<div class="btn zoomb" data-nosfx style="position:absolute;left:734px;top:502px;width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffc46b,#ff8a1f);border:6px solid #fff;box-shadow:0 8px 0 #0004;display:grid;place-items:center;z-index:3">${ic(OUT)}</div>`);
      const open = () => { sfx.tap(); const ov = add(`<div class="btn" data-nosfx style="position:absolute;inset:0;background:#10241ae6 url(${r.pic}) center/contain no-repeat;z-index:20;animation:pop .3s both"><div style="position:absolute;right:24px;bottom:24px;width:96px;height:96px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffc46b,#ff8a1f);border:6px solid #fff;box-shadow:0 8px 0 #0004;display:grid;place-items:center">${ic(IN)}</div></div>`); ov.onclick = () => { sfx.tap(); ov.remove(); }; };
      zb.onclick = open; if (fr) { fr.classList.add('btn'); fr.dataset.nosfx = ''; fr.onclick = open; } }
    if (r.type === 'look') { const b = add(`<div class="mic btn wait" data-nosfx style="left:1095px;top:${top + 40}px;background:radial-gradient(circle at 35% 30%,#fff,#d9ffd9);box-shadow:0 10px 0 #2a8c4d,0 16px 16px #0003">✅</div>`);
      after = () => { b.classList.remove('wait'); b.classList.add('go'); }; b.onclick = () => { if (busy) return; win(1180, top + 125); }; }
    if (r.type === 'hear') after = () => { if (S.querySelector('.go1')) return; const b = add(`<div class="mic btn go go1" style="left:1095px;top:${top + 20}px;background:radial-gradient(circle at 35% 30%,#fff,#d9ffd9);box-shadow:0 10px 0 #2a8c4d,0 16px 16px #0003">▶️</div>`); b.onclick = () => { if (!busy) win(1180, top + 100); }; };
    if (r.type === 'steps') { const heard = new Set(), q = qc.querySelector('.q');
      r.items.forEach((t, j) => { const b = add(`<div class="ball btn" data-nosfx style="left:${886 + j * 120}px;top:${top + 30}px;width:104px;height:104px;font-size:56px;line-height:90px;background:${C5[j]}">${j + 1}</div>`);
        b.onclick = async () => { if (busy) return; busy = true; sfx.tap(); anim(b, 'hop'); q.textContent = t; anim(q, 'pop'); await say(t); if (!live()) return; heard.add(j); b.textContent = '⭐';
          if (heard.size === r.items.length) win(1180, top + 80); else busy = false; }; }); }
    if (r.type === 'say') after = () => { if (S.querySelector('.mic')) return;
      const m = add(`<div class="mic btn go" data-nosfx style="left:1095px;top:${top + 20}px">🎙️<svg width="206" height="206"><circle cx="103" cy="103" r="96" stroke-dasharray="603" stroke-dashoffset="603"/></svg></div>`); sfx.beep();
      m.onclick = async () => { if (busy) return; busy = true; m.classList.remove('go'); m.classList.add('rec'); sfx.beep(); const ms = Math.min(7000, 2200 + r.text.split(/\s+/).length * 900), c = m.querySelector('circle'); c.style.animation = `ringrun ${ms}ms linear forwards`;
        const blob = await recordFor(ms); if (!live()) return; m.classList.remove('rec'); c.style.animation = '';
        if (blob) { await putClip(`${D.id}:express:${i}`, blob); m.firstChild.textContent = '🔈'; await playBlob(blob); if (!live()) return; } else m.firstChild.textContent = '👏';
        win(1180, top + 100); }; };
    if (r.type === 'order') { let n = 0; r.pics.forEach((p, j) => { const b = add(`<div class="ord btn" data-nosfx style="left:${98 + j * 460}px;top:372px;width:420px;height:254px;background-image:url(${p})"></div>`);
        b.onclick = async () => { if (busy || b.querySelector('b')) return; if (r.order[n] === j) { n++; add(`<b class="pop">${n}</b>`, b); anim(b, 'hop'); sfx.tap(); if (n === r.pics.length) win(768, 500); }
          else { busy = true; anim(b, 'wob'); sfx.wrong(); await say(D.say.again); busy = false; } }; }); }
    wait(450).then(() => live() && ask()); };
  show(); }
// the weeks of a category: one card per week, all open; a finished week shows a star
function weeks(step, bg, pic, open, tag) { screen(bg); back('story'); const c = C5[STEPS.indexOf(step)], n = N[step], w = 272, gap = 40, x0 = (1536 - n * w - (n - 1) * gap) / 2;
  add(`${titleHTML()}<div class="ball" style="right:28px;top:16px;width:92px;height:92px;font-size:46px;line-height:80px;background:${c}">${META[step][2]}</div>`);
  const next = Array.from({ length: n }, (_, k) => k).find(k => !P[step + '_w' + k]);
  for (let k = 0; k < n; k++) { const el = add(`<div class="sc btn ${k === next ? 'next' : ''}" style="left:${x0 + k * (w + gap)}px;top:210px;height:420px;--r:${[-2.5, 1.5, -1.5, 2][k % 4]}deg;animation-delay:${k * .35}s">${paper(272, 420)}
     <div class="pic" style="background-image:url(${pic(k)})">${tag && tag(k) ? `<b style="position:absolute;inset:0;display:grid;place-items:center;white-space:nowrap;${/[가-힣ㄱ-ㅣ]/.test(tag(k)) ? '' : 'background:#0d3b24b3;font-family:Georgia,serif;font-weight:700;'}font-size:${[150, 150, 104, 84, 66][Math.min(4, [...tag(k)].length)]}px;font-family:${/[가-힣ㄱ-ㅣ]/.test(tag(k)) ? 'Jua' : 'Georgia,serif'};color:#fff;-webkit-text-stroke:${[...tag(k)].length > 2 ? 10 : 14}px #1d6b3a;paint-order:stroke fill">${[...tag(k)].join(" ")}</b>` : ''}</div>
     <div class="ball" style="left:50%;top:-40px;margin-left:-55px;width:110px;height:110px;font:700 70px/98px Fredoka;background:${c}">${k + 1}</div>
     <div class="lab" style="top:250px;font-size:44px;color:${c}">${k + 1}주</div><div class="big" style="top:316px">${P[step + '_w' + k] ? '⭐' : '☆'}</div></div>`);
    el.onclick = () => open(k); }
  if (next != null) add(`<div class="hand" style="left:${x0 + next * (w + gap) + 110}px;top:612px">👆</div>`); }
routes.question = () => weeks('question', 'yellow', k => D.question[W.question[k][0]].pic, k => rounds('question', 'yellow', k));
routes.think = () => weeks('think', 'blue', k => (D.thinkVideo && D.thinkVideo[k] ? D.thinkVideo[k].pages[0].pic : D.think[W.think[k][0]].pic), k => { const v = D.thinkVideo && D.thinkVideo[k], act = () => rounds('think', 'blue', k);
  v ? player({ file: v.file, pages: v.pages, lang: 'ko', back: 'think', tall: true, then: act }) : act(); });

// ---------- RECORD (Korean and/or English): listen, then say it ----------
// o = { step, bg, lang, times, list, pkey (progress), clip (recording name), intro, back, end }
function speaking(o) { const { step, list, lang } = o, en = lang === 'en', n = list.length; let i = (P[o.pkey] || 0) >= n ? 0 : (P[o.pkey] || 0);
  const show = async first => { const g = screen(o.bg), r = list[i], live = () => g === gen; head(step, i, n > 8, n); if (o.back) S.querySelector('.ibtn').dataset.go = o.back;
    add(`<div class="frame" style="left:56px;top:128px;width:770px;height:466px"><i style="background-image:url(${r.pic})"></i></div>`);
    const fs = r.text.length > (en ? 34 : 15) ? 40 : r.text.length > (en ? 20 : 9) ? 50 : 62;
    add(`<div class="qcard" style="left:880px;top:150px;width:600px;height:230px">${paper(600, 230)}<div class="line ${en ? 'en' : ''}" style="left:0;top:0;width:600px;height:230px;font-size:${fs}px">${r.text}</div></div>`);
    const ear = add(`<div class="ear" style="left:1143px;top:440px">👂</div>`);
    const m = add(`<div class="mic btn wait" data-nosfx style="left:1095px;top:420px;display:none">🎙️<svg width="206" height="206"><circle cx="103" cy="103" r="96" stroke-dasharray="603" stroke-dashoffset="603"/></svg></div>`);
    const skip = add(`<div class="ibtn btn" style="right:40px;bottom:30px">▶️</div>`);
    const nextLine = () => { if (!live()) return; mark(o.pkey, i + 1); if (i + 1 < n) { i++; show(); } else o.end(); };
    skip.onclick = () => { stopVoice(); stopRec(); nextLine(); };
    await wait(400); if (!live()) return;
    if (first && o.intro) { await say(o.intro); if (!live()) return; await wait(250); }
    for (let t = 0; t < o.times; t++) { await say(r.text, lang); if (!live()) return; await wait(450); if (!live()) return; }
    ear.remove(); m.style.display = ''; m.classList.remove('wait'); m.classList.add('go'); sfx.beep();
    m.onclick = async () => { m.classList.remove('go'); m.classList.add('rec'); sfx.beep();
      const ms = Math.min(7000, 2200 + r.text.split(/\s+/).length * (en ? 480 : 900)), c = m.querySelector('circle'); c.style.animation = `ringrun ${ms}ms linear forwards`;
      const blob = await recordFor(ms); if (!live()) return; m.classList.remove('rec'); c.style.animation = '';
      if (blob) { await putClip(`${o.clip}:${i}`, blob); m.firstChild.textContent = '🔈'; await playBlob(blob); if (!live()) return; } else m.firstChild.textContent = '👏';
      sfx.right(); burst(1180, 505); await wait(800); nextLine(); }; };
  show(true); }
/* user 29 Dec: weeks 2 and 3 open with a given letter video (ㅏ, ㅓ); week 4 will get one for both letters from a coworker. A week plays
   video/<id>-express-w<k>.mp4 first when that file exists (skip button), then its activities. */
async function letterVideo(k) { const f = `video/${D.id}-express-w${k}.mp4`, g = gen, act = () => rounds('express', 'green', k, D.write); let ok = false; try { ok = (await fetch(f, { method: 'HEAD' })).ok; } catch (e) {} if (g !== gen) return;
  ok ? player({ file: f, lang: 'ko', back: 'express', then: act, chapters: (LPARTS[D.id] || {})[k] }) : act(); }
const SONG = { a1: 55 };   // stories whose Express week 1 has a second video (actions + song); the number = the second the song part starts
/* Express week 1: the Manito explanation video, then (user 28 Dec night) the 유희 동작 + song video (video/<id>-express-song.mp4, given). The week's star
   comes after the song. Parts: 1 설명 (first file), 2 동작, 3 노래 (second file). */
function week1(part, at) { const f1 = `video/${D.id}-express.mp4`, f2 = `video/${D.id}-express-song.mp4`, s = SONG[D.id], base = { pages: D.express, lang: 'ko', back: 'express', key: 'express_w0', after: 'express' };
  if (!s) return player({ ...base, file: f1, tall: D.id === 'a1' });
  part ? player({ ...base, file: f2, tall: true, start: at, chapters: [{ n: '설명', go: () => week1(0) }, { n: '동작', t: 0 }, { n: '노래', t: s }] })
       : player({ ...base, file: f1, tall: true, then: () => week1(1), chapters: [{ n: '설명', t: 0 }, { n: '동작', go: () => week1(1) }, { n: '노래', go: () => week1(1, s) }] }); }
const LPARTS = { a1: { 1: [{ n: '낱말', t: 0 }, { n: '쓰기', t: 15 }, { n: '한 번 더', t: 29 }], 2: [{ n: '낱말', t: 0 }, { n: '쓰기', t: 23 }, { n: '한 번 더', t: 31 }], 3: [{ n: '쓰기', t: 0 }, { n: '소리', t: 23 }, { n: '맞혀요', t: 63 }] } };   // parts of the given letter videos (seconds, read from frame sheets)   // stories whose Express week 1 has a second video (actions + song)
routes.express = () => W.express ? weeks('express', 'green', k => k ? D.write[W.express[k][0]].wpic : D.express[0].pic, k => k ? letterVideo(k) : week1(0),
 k => k ? D.write[W.express[k][0]].word : '')   // boss 28 Dec: four weeks. Week 1 = the video, weeks 2-4 = trace important words of the book (D.write)
  : player({ file: `video/${D.id}-express.mp4`, pages: D.express, lang: 'ko', back: 'story', key: 'express', tall: true });   // one video: the book's last activity page
// RECORD: the child chooses Korean and/or English and reads the whole story; a finished language becomes "my book"
const recordLang = lang => speaking({ step: 'record', bg: 'purple', lang, times: lang === 'en' ? 2 : 1, list: FLAT[lang], pkey: 'rec_' + lang, clip: `${D.id}:rec:${lang}`, back: 'record', end: () => myBook(lang, true) });
routes.record = () => chooser('purple', 'record', l => recDone(l) ? '⭐' : P['rec_' + l] ? '🌗' : '☆', l => recDone(l) ? myBook(l) : recordLang(l),
  (l, x) => { if (recDone(l)) add(`<div class="ibtn btn" style="left:${x + 250}px;top:560px">🎙️</div>`).onclick = () => { P['rec_' + l] = 0; save(); recordLang(l); }; });
// my book: the pages with the child's own recordings, in order
routes.mybook = () => { const have = LANGS.filter(([l]) => recDone(l)); if (have.length === 1) return myBook(have[0][0], false, 'done'); if (!have.length) return go('story');
  chooser('dark', 'record', () => '🎧', l => myBook(l, false, 'mybook')); S.querySelector('.ibtn').dataset.go = 'done'; };
async function myBook(lang, firstTime, backTo = 'record') { const g = screen('dark'), live = () => g === gen, list = FLAT[lang]; add(`<div class="ibtn btn" data-go="${backTo}" data-down style="left:28px;top:22px">⬅️</div>`);
  const fr = add(`<div class="frame" style="left:273px;top:14px;width:990px;height:599px"><i></i></div>`), cap = add(`<div class="cap ${lang === 'en' ? 'en' : ''}"></div>`);
  add(`<div class="ball" style="right:28px;top:16px;width:92px;height:92px;font-size:46px;line-height:80px;background:#b56cff">🎧</div>`);
  const end = () => firstTime ? party(() => go('story')) : go(backTo);
  add(`<div class="ibtn btn" style="right:40px;bottom:24px">⏭️</div>`).onclick = end;
  await say(D.say.myBook); if (!live()) return; let pic = '';
  for (let i = 0; i < list.length; i++) { const r = list[i]; if (r.pic !== pic) { pic = r.pic; fr.querySelector('i').style.backgroundImage = `url(${pic})`; anim(fr, 'zoom'); }
    cap.textContent = r.text; anim(cap, 'pop'); const b = await getClip(`${D.id}:rec:${lang}:${i}`); if (!live()) return;
    if (b) await playBlob(b); else await say(r.text, lang); if (!live()) return; await wait(350); }
  end(); }

// ---------- finished books: every story; a finished one plays the child's recordings ----------
routes.done = () => { screen('yellow'); back('front'); const fin = ALL.map(s => finished(s.id)), keep = D.id;
  add(`<div class="count"><span>🏆</span>${fin.filter(Boolean).length}</div><div class="shelf" style="top:340px"></div><div class="shelf" style="top:610px"></div>`);
  for (let i = 0; i < 8; i++) { const x = 190 + (i % 4) * 310, y = (i < 4 ? 340 : 610) - 190, s = ALL[i];
    if (!s) { add(`<div class="fb empty" style="left:${x}px;top:${y}px"><div class="pic"></div></div>`); continue; }
    const el = add(`<div class="fb btn ${fin[i] ? 'pop' : ''}" style="left:${x}px;top:${y}px"><div class="pic" style="background-image:url(${s.cover});${fin[i] ? '' : 'opacity:.5'}"></div>${fin[i] ? '<div class="medal">🎧</div>' : ''}</div>`);
    el.onclick = () => { use(s.id); go(fin[i] ? 'mybook' : 'story'); }; } use(keep); };

window.GBKdev = { P: () => P, set: o => { Object.assign(P, o); save(); }, go, use, N: () => N, FLAT: () => FLAT, D: () => D };
use(localStorage['gbk.cur'] || 'a1');
{ const q = new URLSearchParams(location.search); let first = (location.hash || '#front').slice(1);
  if (q.get('from') === 'magic-library') { try { sessionStorage['gbk.back'] = mlSafe(q.get('back') || ML_HOME); } catch (e) {}
    const id = ML_BOOK[q.get('book')]; if (id && !location.hash) { use(id); first = 'story'; } }
  go(first); }
})();
