// Coco slatko: konfigurator torte, kutija za slavu i poruka za porudzbinu. Isti fajl koriste sva tri prototipa.
{
const CENE = { torta: 1500, cizkejk: 1800 }; // din/kg, sa njihovog Instagrama
const FIL = {
  torta: ['Čokolada', 'Čokolada i višnja', 'Vanila i malina', 'Plazma', 'Lešnik', 'Karamel'],
  cizkejk: ['Narandža', 'Lešnik i mlečna čokolada', 'Šumsko voće', 'Limun'],
};
const VRH = { 'Narandža': '#f39a1e', 'Lešnik i mlečna čokolada': '#6b3f22', 'Šumsko voće': '#8e1f3b', 'Limun': '#f2d04b' };
const SLOJ = { // biskvit i krem za presek torte
  'Čokolada': ['#5a3220', '#7b4a2c'], 'Čokolada i višnja': ['#5a3220', '#9b2440'], 'Vanila i malina': ['#f0d7a4', '#e9637d'],
  'Plazma': ['#d6b088', '#b98a5e'], 'Lešnik': ['#e5c79a', '#a8764a'], 'Karamel': ['#f0d7a4', '#c98a3c'],
};
const PRILIKE = [
  ['Rođendan', { vrsta: 'torta', gosti: 16, fil: 'Čokolada i višnja', boja: 'Roze', ukras: 'Ruže', natpis: 'Srećan rođendan' }],
  ['Dečji rođendan', { vrsta: 'torta', gosti: 20, fil: 'Plazma', boja: 'Nebo', ukras: 'Posip', natpis: 'Srećan 5. rođendan' }],
  ['Slava', { vrsta: 'torta', gosti: 30, fil: 'Lešnik', boja: 'Krem', ukras: 'Bobičasto voće', natpis: '' }],
  ['Krštenje', { vrsta: 'torta', gosti: 40, fil: 'Vanila i malina', boja: 'Bela', ukras: 'Ruže', natpis: 'Srećno krštenje' }],
  ['Uz kafu', { vrsta: 'cizkejk', gosti: 8, fil: 'Narandža', boja: 'Krem', ukras: 'Bez ukrasa', natpis: '' }],
];
const KORACI = ['Povod', 'Veličina', 'Ukus', 'Izgled', 'Natpis i datum'];
const BOJE = [['Krem', '#f3e3c8'], ['Roze', '#f2b8c3'], ['Čokolada', '#6a3d26'], ['Bela', '#fbf7f1'], ['Pistać', '#c9d9a6'], ['Nebo', '#bcd8ea']];
const UKRASI = ['Ruže', 'Bobičasto voće', 'Posip', 'Bez ukrasa'];
const KUTIJA = [ // cene na komad su PRIMER dok ih Coco slatko ne posalje
  ['Slane kiflice', 35, 'slano'], ['Projice', 40, 'slano'], ['Slatke kiflice', 35, 'slatko'],
  ['Krofne', 80, 'slatko'], ['Mafini', 120, 'slatko'], ['Popsi', 100, 'slatko'],
];
const IG = 'https://ig.me/m/coco.slatko';
const din = n => n.toLocaleString('sr-RS') + ' din';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const s = { povod: 'Rođendan', vrsta: 'torta', gosti: 16, fil: 'Čokolada i višnja', boja: 'Roze', ukras: 'Ruže', natpis: 'Srećan rođendan, Hana', datum: '', kutija: {} };
const POLJA = ['povod', 'vrsta', 'gosti', 'fil', 'boja', 'ukras', 'natpis'];
try { Object.assign(s, JSON.parse(localStorage.getItem('coco-izbor') || '{}')); } catch (e) {}
try { const t = new URLSearchParams(location.search).get('torta'); if (t) { const o = JSON.parse(t); POLJA.forEach(k => { if (k in o) s[k] = k === 'gosti' ? Math.min(60, Math.max(6, +o[k] || 16)) : String(o[k]).slice(0, 40); }); } } catch (e) {}
let korak = 0;
const vibriraj = () => { try { navigator.vibrate?.(6); } catch (e) {} };
const linkTorte = () => { const o = {}; POLJA.forEach(k => o[k] = s[k]); return location.origin + location.pathname + '?torta=' + encodeURIComponent(JSON.stringify(o)) + '#napravi'; };
const kg = () => Math.max(1, Math.ceil(s.gosti / 8 * 2) / 2);
const cenaTorte = () => kg() * CENE[s.vrsta];
const cenaKutije = () => KUTIJA.reduce((a, [n, c]) => a + (s.kutija[n] || 0) * c, 0);
const osoba = n => n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'osobe' : 'osoba';
const danas = () => { const d = new Date(); d.setHours(12, 0, 0, 0); return d; };
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const lepDatum = v => { if (!v) return ''; const [y, m, d] = v.split('-').map(Number); const t = new Date(y, m - 1, d); return t.toLocaleDateString('sr-Latn-RS', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' }); };

// ---------- crtez torte ----------
function rng(seed) { let x = seed; return () => (x = (x * 9301 + 49297) % 233280) / 233280; }
function senka(hex, k) { const n = parseInt(hex.slice(1), 16); const f = v => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; }
function ruza(x, y, r, c) { const k = r / 13, t = senka(c, .74); return `<g transform="translate(${x} ${y}) scale(${k.toFixed(3)})"><ellipse cx="-13" cy="7" rx="8" ry="3.6" fill="#7a9a5a" transform="rotate(-28 -13 7)"/><ellipse cx="12" cy="8" rx="7" ry="3.2" fill="#6f8f50" transform="rotate(24 12 8)"/><circle r="13" fill="${c}"/><circle r="13" fill="url(#ruzaSenka)"/><path d="M0 0a2.6 2.6 0 0 1 3.6 2.4a5.4 5.4 0 0 1-8 2.2a8 8 0 0 1 2-11a10.6 10.6 0 0 1 12.6 6.6" fill="none" stroke="${t}" stroke-width="1.7" stroke-linecap="round"/><path d="M-10.6 4.6a11 11 0 0 0 9.6 6.8 M8.6 8.4a11 11 0 0 1-4 3.4" fill="none" stroke="${t}" stroke-width="1.4" stroke-linecap="round"/></g>`; }
function crtajTortu() {
  const W = 400, H = 394, k = kg(), dva = s.vrsta === 'torta' && k > 3;
  const w1 = Math.min(320, 236 + k * 12), h1 = Math.min(140, 92 + k * 8), cx = W / 2, dno = 322;
  const boja = (BOJE.find(b => b[0] === s.boja) || BOJE[0])[1];
  const R = rng(k * 7 + s.fil.length);
  let g = `<defs><linearGradient id="strana" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient><radialGradient id="ruzaSenka" cx=".35" cy=".3"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></radialGradient><radialGradient id="sjaj" cx=".4" cy=".35"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
  g += `<ellipse cx="${cx}" cy="${dno + 16}" rx="${w1 / 2 + 46}" ry="22" fill="#000" opacity=".12"/><ellipse cx="${cx}" cy="${dno + 6}" rx="${w1 / 2 + 40}" ry="20" fill="#f4f1ec" stroke="#d9d2c7"/><ellipse cx="${cx}" cy="${dno + 2}" rx="${w1 / 2 + 22}" ry="12" fill="#e9e4dc"/>`;
  const sprat = (w, h, y0, telo, vrh, ivica) => {
    const x0 = cx - w / 2, ry = w * .13;
    let t = `<path d="M${x0} ${y0 - h} v${h} a${w / 2} ${ry} 0 0 0 ${w} 0 v${-h} z" fill="${telo}"/>`;
    t += `<path d="M${x0} ${y0 - h} v${h} a${w / 2} ${ry} 0 0 0 ${w} 0 v${-h} z" fill="url(#strana)"/>`;
    t += `<ellipse cx="${cx}" cy="${y0 - h}" rx="${w / 2}" ry="${ry}" fill="${vrh}"/>`;
    if (ivica) for (let a = 0; a <= 1.0001; a += 1 / 14) { const xx = x0 + a * w, yy = y0 + Math.sin(a * Math.PI) * ry; t += `<circle cx="${xx.toFixed(1)}" cy="${(yy - 3).toFixed(1)}" r="5.5" fill="${ivica}"/>`; }
    return { t, top: y0 - h, ry, x0 };
  };
  let vrhY, vrhRy, vrhW;
  if (s.vrsta === 'cizkejk') {
    const korica = sprat(w1, 22, dno, '#a8743f', '#b98550');
    const krem = sprat(w1, h1 - 22, dno - 22, '#f6ecdb', '#fbf4e8');
    const c = VRH[s.fil] || '#f39a1e';
    const sloj = sprat(w1, 14, dno - h1, c, senka(c, 1.12));
    g += korica.t + krem.t + sloj.t + `<ellipse cx="${cx}" cy="${sloj.top}" rx="${w1 / 2}" ry="${sloj.ry}" fill="url(#sjaj)"/>`;
    vrhY = sloj.top; vrhRy = sloj.ry; vrhW = w1;
    if (s.fil === 'Narandža') for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g += `<path d="M0 0 l14 -4 a14 14 0 0 1 0 8 z" fill="#ff9e1b" stroke="#ffe0a3" stroke-width="1.5" transform="translate(${(cx + Math.cos(a) * w1 * .4).toFixed(1)} ${(vrhY + Math.sin(a) * vrhRy * .8).toFixed(1)}) rotate(${(a * 57.3).toFixed(0)})"/>`; }
    if (s.fil === 'Lešnik i mlečna čokolada') for (let i = 0; i < 22; i++) { const a = R() * Math.PI * 2, r = Math.sqrt(R()) * .85; g += `<circle cx="${(cx + Math.cos(a) * r * w1 / 2).toFixed(1)}" cy="${(vrhY + Math.sin(a) * r * vrhRy).toFixed(1)}" r="${(4 + R() * 3).toFixed(1)}" fill="${R() > .5 ? '#c08a4a' : '#3d2414'}"/>`; }
  } else {
    const ivica = senka(boja, s.boja === 'Čokolada' ? 1.35 : .9);
    const s1 = sprat(w1, h1, dno, boja, senka(boja, 1.06), ivica);
    g += s1.t; vrhY = s1.top; vrhRy = s1.ry; vrhW = w1;
    if (dva) { const w2 = w1 * .66, h2 = h1 * .8; const s2 = sprat(w2, h2, s1.top + s1.ry * .2, boja, senka(boja, 1.06), ivica); g += s2.t; vrhY = s2.top; vrhRy = s2.ry; vrhW = w2; }
    if (s.boja === 'Čokolada' || s.fil.includes('Čokolada')) { // kapljice glazure
      const w = vrhW, x0 = cx - w / 2; let p = `M${x0} ${vrhY}`; for (let i = 0; i <= 12; i++) { const xx = x0 + i * w / 12, yy = vrhY + Math.sin(i / 12 * Math.PI) * vrhRy, d = 6 + R() * 12; p += ` L${xx.toFixed(1)} ${(yy + d).toFixed(1)} a4 4 0 0 0 ${(w / 24).toFixed(1)} 0`; }
      g += `<path d="${p} L${x0 + w} ${vrhY} A${w / 2} ${vrhRy} 0 0 1 ${x0} ${vrhY} z" fill="#4a2616" opacity="${s.boja === 'Čokolada' ? .85 : .95}"/><ellipse cx="${cx}" cy="${vrhY}" rx="${w / 2}" ry="${vrhRy}" fill="#4a2616"/>`;
    }
  }
  // ukras na vrhu
  const tacka = () => { const a = R() * Math.PI * 2, r = Math.sqrt(R()) * .75; return [cx + Math.cos(a) * r * vrhW / 2, vrhY + Math.sin(a) * r * vrhRy]; };
  if (s.ukras === 'Ruže') { const n = vrhW > 220 ? 5 : 3, boje = ['#f6c9cf', '#fbefe9', '#eaa3b1']; for (let i = 0; i < n; i++) { const x = cx - vrhW * .28 + i * vrhW * .56 / (n - 1), y = vrhY - 6 + (i % 2) * 8; g += ruza(x, y, 16 + (i % 2 ? 0 : 4), boje[i % 3]); } }
  if (s.ukras === 'Bobičasto voće') for (let i = 0; i < 14; i++) { const [x, y] = tacka(); g += R() > .45 ? `<g transform="translate(${x.toFixed(1)} ${(y - 5).toFixed(1)})"><path d="M-8 -3 q8 18 16 0 q-8 -6 -16 0z" fill="#d7263d"/><path d="M-5 -4 l5 -4 l5 4" fill="none" stroke="#4f8a3a" stroke-width="2.5" stroke-linecap="round"/></g>` : `<circle cx="${x.toFixed(1)}" cy="${(y - 3).toFixed(1)}" r="6" fill="#3b3f8f"/><circle cx="${(x - 2).toFixed(1)}" cy="${(y - 5).toFixed(1)}" r="1.8" fill="#fff" opacity=".5"/>`; }
  if (s.ukras === 'Posip') { const bp = ['#ff6fa1', '#ffd23f', '#3ecbd1', '#8b5cf6', '#fff', '#7ed957']; for (let i = 0; i < 70; i++) { const [x, y] = tacka(); g += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="8" height="2.6" rx="1.3" fill="${bp[i % 6]}" transform="rotate(${(R() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } }
  g += parce(10, dno + 46, boja);
  if (s.natpis.trim()) { const t = esc(s.natpis.trim().slice(0, 32)); const fs = Math.max(15, Math.min(30, 560 / Math.max(8, t.length))); const tamno = s.vrsta === 'torta' && s.boja === 'Čokolada'; const kap = s.vrsta === 'torta' && (s.boja === 'Čokolada' || s.fil.includes('Čokolada')) && !dva ? 18 : dva ? 10 : 4, gornja = dno - h1 + w1 * .13 + kap, donja = s.vrsta === 'cizkejk' ? dno - 22 : dno - 6; g += `<text x="${cx}" y="${((gornja + donja) / 2 + fs * .3).toFixed(0)}" text-anchor="middle" font-family="'Great Vibes','Brush Script MT',cursive" font-size="${fs.toFixed(0)}" fill="${tamno ? '#f7e6cf' : '#6b2f3a'}">${t}</text>`; }
  return `<svg viewBox="0 40 ${W} ${H - 40}" role="img" aria-label="Crtež izabrane torte">${g}</svg>`;
}

function parce(x, yb, boja) { // parce torte spreda levo: presek pokazuje fil
  const w = 48, h = 54, dx = 28, dy = 16;
  let slojevi;
  if (s.vrsta === 'cizkejk') { const v = VRH[s.fil] || '#f39a1e'; slojevi = [['#a8743f', .26], ['#f6ecdb', .58], [v, .16]]; }
  else { const [b, k] = SLOJ[s.fil] || SLOJ['Čokolada']; slojevi = [[b, .22], [k, .12], [b, .22], [k, .12], [b, .22], [boja, .1]]; }
  let y = yb, t = '<g class="parce">' + `<ellipse cx="${x + w / 2 + 14}" cy="${yb + 6}" rx="${w / 2 + 34}" ry="13" fill="#f4f1ec" stroke="#d9d2c7"/>`;
  slojevi.forEach(([c, d]) => { const hh = h * d; t += `<rect x="${x}" y="${(y - hh).toFixed(1)}" width="${w}" height="${(hh + .6).toFixed(1)}" fill="${c}"/>`; y -= hh; });
  const vrh = s.vrsta === 'cizkejk' ? (VRH[s.fil] || '#f39a1e') : boja;
  t += `<path d="M${x + w} ${yb} L${x + w + dx} ${yb - dy} L${x + w + dx} ${yb - h - dy} L${x + w} ${yb - h} z" fill="${senka(vrh.startsWith('#') ? vrh : '#f2b8c3', .82)}"/>`;
  t += `<path d="M${x} ${yb - h} L${x + w} ${yb - h} L${x + w + dx} ${yb - h - dy} z" fill="${senka(vrh.startsWith('#') ? vrh : '#f2b8c3', 1.08)}"/>`;
  t += `<rect x="${x}" y="${yb - h}" width="${w}" height="${h}" fill="url(#strana)" opacity=".35"/>`;
  return t + '</g>';
}

// ---------- poruka ----------
function poruka() {
  const k = kg(), red = [];
  red.push('Zdravo! Želim da poručim:');
  red.push(`${s.vrsta === 'torta' ? 'Torta' : 'Čizkejk'}, ${k.toLocaleString('sr-RS')} kg (za oko ${Math.round(k * 8)} ${osoba(Math.round(k * 8))})`);
  red.push(`${s.vrsta === 'torta' ? 'Fil' : 'Ukus'}: ${s.fil}`);
  if (s.vrsta === 'torta') red.push(`Glazura: ${s.boja.toLowerCase()}`);
  red.push(`Ukras: ${s.ukras.toLowerCase()}`);
  if (s.natpis.trim()) red.push(`Natpis: „${s.natpis.trim()}“`);
  const kut = KUTIJA.filter(([n]) => s.kutija[n] > 0);
  if (kut.length) { red.push(''); red.push('Uz to:'); kut.forEach(([n]) => red.push(`${n}: ${s.kutija[n]} kom`)); }
  red.push('');
  if (s.datum) red.push(`Za: ${lepDatum(s.datum)}`);
  red.push(`Okvirna cena: ${din(cenaTorte() + cenaKutije())}`);
  return red.join('\n');
}

// ---------- konfigurator ----------
const pil = (ime, vr, izabran, tekst, sw) => `<label class="pil${sw ? ' sw' : ''}"><input type="radio" name="${ime}" value="${esc(vr)}"${izabran ? ' checked' : ''}>${sw ? `<i style="background:${sw}"></i>` : ''}<span>${esc(tekst)}</span></label>`;
function konfigurator(el) {
  const min = new Date(danas()); min.setDate(min.getDate() + 3);
  if (!s.datum || s.datum < iso(min)) { const d = new Date(danas()); d.setDate(d.getDate() + 7); s.datum = iso(d); }
  el.innerHTML = `<div class="kf-slika"><div class="kf-crtez" id="kf-crtez"></div><div class="kf-cena"><b id="kf-iznos" aria-live="polite"></b><span id="kf-kg"></span></div></div>
  <div class="kf-desno"><nav class="kf-koraci" aria-label="Koraci">${KORACI.map((k, i) => `<button type="button" data-korak="${i}"><i>${i + 1}</i>${k}</button>`).join('')}</nav>
  <form class="kf-izbor" id="kf-forma" onsubmit="return false"></form>
  <div class="kf-dalje"><button type="button" class="dugme tiho" data-nazad>Nazad</button><button type="button" class="dugme" data-dalje>Dalje</button></div></div>`;
  const forma = document.getElementById('kf-forma');
  const iscrtajFormu = () => {
    forma.innerHTML = `
    <fieldset data-k="0"><legend>Za koju priliku?</legend><div class="pils">${PRILIKE.map(([n]) => pil('povod', n, s.povod === n, n)).join('')}</div><p class="kf-savet">Izaberite povod i dobićete predlog torte. Sve posle možete da promenite.</p></fieldset>
    <div data-k="1"><fieldset><legend>Šta pravimo</legend><div class="pils">${pil('vrsta', 'torta', s.vrsta === 'torta', 'Torta · 1500 din/kg')}${pil('vrsta', 'cizkejk', s.vrsta === 'cizkejk', 'Čizkejk · 1800 din/kg')}</div></fieldset>
    <fieldset><legend>Koliko gostiju <output id="kf-gosti-izlaz"></output></legend><div class="kf-gosti"><button type="button" data-gosti="-2" aria-label="Manje gostiju">−</button><input type="range" id="kf-gosti" min="6" max="60" step="1" value="${s.gosti}" aria-label="Broj gostiju"><button type="button" data-gosti="2" aria-label="Više gostiju">+</button></div><div class="kf-skala"><span>6</span><span>30</span><span>60</span></div></fieldset></div>
    <fieldset data-k="2"><legend id="kf-fil-naslov">Fil</legend><div class="pils" id="kf-fil">${FIL[s.vrsta].map(f => pil('fil', f, s.fil === f, f)).join('')}</div><p class="kf-savet">Presek ispred torte pokazuje fil.</p></fieldset>
    <div data-k="3"><fieldset id="kf-boja-polje"><legend>Glazura</legend><div class="pils">${BOJE.map(([n, c]) => pil('boja', n, s.boja === n, n, c)).join('')}</div></fieldset>
    <fieldset><legend>Ukras</legend><div class="pils">${UKRASI.map(u => pil('ukras', u, s.ukras === u, u)).join('')}</div></fieldset></div>
    <div class="kf-dva" data-k="4"><label class="polje"><span>Natpis na torti</span><input type="text" id="kf-natpis" maxlength="32" value="${esc(s.natpis)}" placeholder="npr. Srećan rođendan" enterkeyhint="done" autocomplete="off"></label>
    <label class="polje"><span>Za datum <small>najranije za 3 dana</small></span><input type="date" id="kf-datum" min="${iso(min)}" value="${s.datum}"></label></div>`;
    pokaziKorak(korak, false);
  };
  let stara = 0;
  const brojac = (cilj) => { const iz = document.getElementById('kf-iznos'), od = stara, t0 = performance.now(); stara = cilj;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || od === cilj) { iz.textContent = din(cilj); return; }
    const k = (t) => { const p = Math.min(1, (t - t0) / 350); iz.textContent = din(Math.round((od + (cilj - od) * (1 - (1 - p) ** 3)) / 50) * 50); if (p < 1) requestAnimationFrame(k); }; requestAnimationFrame(k); };
  const crtaj = (skok) => {
    const k = kg(), cr = document.getElementById('kf-crtez');
    if (!FIL[s.vrsta].includes(s.fil)) s.fil = FIL[s.vrsta][0];
    cr.innerHTML = crtajTortu();
    if (skok) { cr.classList.remove('skok'); void cr.offsetWidth; cr.classList.add('skok'); }
    brojac(cenaTorte());
    document.getElementById('kf-kg').textContent = `${k.toLocaleString('sr-RS')} kg · ${Math.round(k * 8)}-${Math.round(k * 10)} parčadi`;
    const go = document.getElementById('kf-gosti-izlaz'); if (go) go.textContent = s.gosti;
    const bp = document.getElementById('kf-boja-polje'); if (bp) bp.hidden = s.vrsta !== 'torta';
    const fn = document.getElementById('kf-fil-naslov'); if (fn) fn.textContent = s.vrsta === 'torta' ? 'Fil' : 'Ukus';
    osvezi();
  };
  const pokaziKorak = (i, skrol = true) => {
    korak = Math.max(0, Math.min(KORACI.length - 1, i));
    el.dataset.korak = korak;
    forma.querySelectorAll('[data-k]').forEach(x => x.classList.toggle('aktivan', +x.dataset.k === korak));
    el.querySelectorAll('[data-korak]').forEach(b => { const n = +b.dataset.korak; b.setAttribute('aria-current', n === korak ? 'step' : 'false'); b.classList.toggle('gotov', n < korak); });
    el.querySelector('[data-nazad]').disabled = korak === 0;
    el.querySelector('[data-dalje]').textContent = korak === KORACI.length - 1 ? 'Pogledaj porudžbinu' : 'Dalje: ' + KORACI[korak + 1].toLowerCase();
    // pomera se samo traka sa koracima, nikad cela strana (inače strana sama skoči pri otvaranju)
    const dug = el.querySelector('[data-korak="' + korak + '"]'), traka = dug?.parentElement;
    if (traka) { const a = dug.getBoundingClientRect(), b = traka.getBoundingClientRect(); traka.scrollBy({ left: a.left + a.width / 2 - b.left - b.width / 2, behavior: skrol ? 'smooth' : 'auto' }); }
    if (skrol && matchMedia('(max-width: 760px)').matches) { const r = el.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .4) scrollTo({ top: scrollY + r.top - 70, behavior: 'smooth' }); }
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.korak) pokaziKorak(+b.dataset.korak);
    else if ('nazad' in b.dataset) pokaziKorak(korak - 1);
    else if ('dalje' in b.dataset) { if (korak === KORACI.length - 1) { const p = el.parentElement.querySelector('.poruka') || document.querySelector('.poruka'); p?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } else pokaziKorak(korak + 1); }
    else if (b.dataset.gosti) { s.gosti = Math.min(60, Math.max(6, s.gosti + +b.dataset.gosti)); document.getElementById('kf-gosti').value = s.gosti; vibriraj(); crtaj(true); }
  });
  forma.addEventListener('input', e => {
    const t = e.target;
    if (t.name === 'povod') { s.povod = t.value; const p = PRILIKE.find(x => x[0] === t.value); if (p) Object.assign(s, p[1]); vibriraj(); iscrtajFormu(); crtaj(true); return; }
    if (t.name === 'vrsta') { s.vrsta = t.value; if (!FIL[s.vrsta].includes(s.fil)) s.fil = FIL[s.vrsta][0]; document.getElementById('kf-fil').innerHTML = FIL[s.vrsta].map(f => pil('fil', f, s.fil === f, f)).join(''); }
    else if (t.name) s[t.name] = t.value;
    else if (t.id === 'kf-gosti') s.gosti = +t.value;
    else if (t.id === 'kf-natpis') s.natpis = t.value;
    else if (t.id === 'kf-datum') s.datum = t.value;
    if (t.type === 'radio') vibriraj();
    crtaj(t.type === 'radio');
  });
  iscrtajFormu(); crtaj(false);
}

// ---------- kutija za slavu ----------
function kutija(el) {
  el.innerHTML = `<div class="kt-lista">${KUTIJA.map(([n, c, v]) => `<div class="kt-red" data-v="${v}"><div><b>${n}</b><small>${c} din/kom</small></div><div class="kt-broj"><button type="button" data-n="${n}" data-d="-10" aria-label="Manje: ${n}">−</button><output id="kt-${n.replace(/\W+/g, '')}">${s.kutija[n] || 0}</output><button type="button" data-n="${n}" data-d="10" aria-label="Više: ${n}">+</button></div></div>`).join('')}</div>
  <div class="kt-zbir"><span>Ukupno</span><b id="kt-ukupno"></b><small>Cene na komad su primer dok ih Coco slatko ne potvrdi.</small></div>`;
  el.addEventListener('click', e => { const b = e.target.closest('button[data-n]'); if (!b) return; const n = b.dataset.n; s.kutija[n] = Math.max(0, (s.kutija[n] || 0) + +b.dataset.d); el.querySelector('#kt-' + n.replace(/\W+/g, '')).textContent = s.kutija[n]; osvezi(); });
}

// ---------- zajednicki izlaz ----------
function osvezi() {
  try { localStorage.setItem('coco-izbor', JSON.stringify(s)); } catch (e) {}
  const p = poruka();
  document.querySelectorAll('[data-poruka]').forEach(x => x.textContent = p);
  const u = document.getElementById('kt-ukupno'); if (u) u.textContent = din(cenaKutije());
  document.querySelectorAll('[data-ukupno]').forEach(x => x.textContent = din(cenaTorte() + cenaKutije()));
}
function dugmad() {
  document.querySelectorAll('[data-posalji]').forEach(a => {
    a.href = IG; a.target = '_blank'; a.rel = 'noopener';
    a.addEventListener('click', () => { const t = a.closest('[data-blok]')?.querySelector('[data-status]'); navigator.clipboard?.writeText(poruka()).then(() => { if (t) t.textContent = 'Poruka je kopirana. U Instagramu je samo nalepite i pošaljite.'; }, () => { if (t) t.textContent = 'Kopirajte poruku iznad, pa je nalepite u Instagram.'; }); });
  });
  document.querySelectorAll('[data-kopiraj]').forEach(b => b.addEventListener('click', () => { const t = b.closest('[data-blok]')?.querySelector('[data-status]'); navigator.clipboard?.writeText(poruka()).then(() => { if (t) t.textContent = 'Kopirano.'; }, () => { if (t) t.textContent = 'Kopiranje nije dozvoljeno ovde: označite tekst i kopirajte ga.'; }); }));
}
function podeli() {
  document.querySelectorAll('[data-podeli]').forEach(b => {
    b.addEventListener('click', async () => { const t = b.closest('[data-blok]')?.querySelector('[data-status]'); const url = linkTorte();
      if (navigator.share) { try { await navigator.share({ title: 'Moja torta iz Coco slatko', text: 'Pogledaj tortu koju sam složio/la:', url }); } catch (e) {} return; }
      navigator.clipboard?.writeText(url).then(() => { if (t) t.textContent = 'Link do vaše torte je kopiran. Pošaljite ga kome hoćete.'; }, () => { if (t) t.textContent = url; }); });
  });
}
function traka() { // dugme na dnu telefona: dok ste u konfiguratoru, salje porudzbinu
  const n = document.getElementById('napravi'), a = document.querySelector('[data-traka]'); if (!n || !a || !('IntersectionObserver' in window)) return;
  const tekst = a.querySelector('[data-traka-tekst]'), osn = tekst?.textContent;
  a.addEventListener('click', e => { if (a.dataset.mod !== 'salji') return; navigator.clipboard?.writeText(poruka()).catch(() => {}); });
  const posmatrac = new IntersectionObserver(([x]) => { const u = x.isIntersecting; a.dataset.mod = u ? 'salji' : ''; a.href = u ? IG : '#napravi'; if (u) { a.target = '_blank'; a.rel = 'noopener'; } else a.removeAttribute('target'); if (tekst) tekst.textContent = u ? 'Pošalji porudžbinu' : osn; }, { rootMargin: '-35% 0px -35% 0px' });
  posmatrac.observe(n);
}
window.Coco = { CENE, FIL, BOJE, KUTIJA, kg, din };
document.querySelectorAll('[data-konfigurator]').forEach(konfigurator);
document.querySelectorAll('[data-kutija]').forEach(kutija);
dugmad(); podeli(); traka(); osvezi();
// jedna dvoumica: otvori/zatvori meni na telefonu
document.querySelectorAll('[data-meni]').forEach(b => b.addEventListener('click', () => document.body.classList.toggle('meni-otvoren')));
document.querySelectorAll('.meni a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('meni-otvoren')));
}
