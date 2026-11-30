// figma2code gates B1-B7 on the page as rendered (see the skill's references/checks.md). Prints failures only.
(async () => {
await document.fonts.ready;
const ROOT = document, FRAME = document.querySelector('.page'), F = FRAME.getBoundingClientRect();
const out = {};
out.B1 = [F.width, F.height];
// B2 width probe
const SKIP = /^(STYLE|SCRIPT|TEMPLATE|TITLE)$/;
const c = document.createElement('canvas').getContext('2d');
const S = 'Hamburgefonstiv 0123456789 £%&@';
const w = f => { c.font = f; return c.measureText(S).width; };
const renders = (wt, st, fam) => ['monospace','serif','sans-serif'].some(g => w(`${st} ${wt} 40px "${fam}", ${g}`) !== w(`${st} ${wt} 40px ${g}`));
const used = new Map();
ROOT.querySelectorAll('*').forEach(e => {
  if (SKIP.test(e.tagName)) return;
  if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return;
  const cs = getComputedStyle(e); const fam = cs.fontFamily.split(',')[0].trim().replace(/["']/g, '');
  used.set(`${cs.fontStyle} ${cs.fontWeight} ${fam}`, {wt: cs.fontWeight, st: cs.fontStyle, fam});
});
out.B2_faces = [...used.keys()];
out.B2_fail = [...used.values()].filter(u => !renders(u.wt, u.st, u.fam)).map(u => `${u.st} ${u.wt} ${u.fam}`);
// B3 heights vs Figma text-node heights (box height = lines x line height)
const FIG = [['orbispay',42],['early wage access',42],['Early access to earned',408],['Director of Design',40],['Jun 2020',32],['Market',38],['/B2C',76],['platform',38],['Mobile web',38],['location',38],['/Remote',76],
 ['Financial suite',81],['Very ambitious',570],['Advance Wages flow',42],['This turned out',30],['3 views',36],['First flow',55],['Complexities',432],['16 views',36],['Second flow',55],['Adding onboarding',468],
 ['Onboarding was a joint',720],['Design language',81],['Strong visual',30],['Once I had',120],['Inviting and',30],['The majority',120],['Monospaced blue',30],['An important',120],
 ['Onboarding i',55],['Zip to narrow',30],['We wanted',120],['Helping users',30],['Specially in',390],['Privacy-conscious',30],['We knew from',300],['3 steps',30],
 ['Onboarding ii',55],['First time /home',30],['It’s very important',540],['Going Plaid',30],['It’s important to know',60],
 ['Onboarding iii',55],['Final nudge',30],['In terms of onboarding',180],['Interface Design',30],['Every now and then',390],['Advancing',81],['Once you’re set up',180]];
const els = [...ROOT.querySelectorAll('h1,h2,h3,p,div')];
out.B3_fail = [];
for (const [t, h] of FIG) {
  const e = els.find(e => e.textContent.trim().startsWith(t) && [...e.children].every(k => !k.textContent.trim().startsWith(t)));
  if (!e) { out.B3_fail.push({t, missing: 1}); continue; }
  const bh = e.getBoundingClientRect().height;
  if (Math.abs(bh - h) > 0.5) out.B3_fail.push({t, figma: h, build: bh});
}
// list (sec 03): its Figma box is 200 high
const fl = document.querySelector('.flow-list'); if (Math.abs(fl.getBoundingClientRect().height - 200) > .5) out.B3_fail.push({t:'flow-list', build: fl.getBoundingClientRect().height});
const st = document.querySelector('.steps > div'); if (Math.abs(st.getBoundingClientRect().height - 300) > .5) out.B3_fail.push({t:'3 steps body', build: st.getBoundingClientRect().height});
// B4 clipping
out.B4_fail = [...ROOT.querySelectorAll('*')].map(e => {
  if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return null;
  const rg = document.createRange(); rg.selectNodeContents(e); const ink = rg.getBoundingClientRect(); if (!ink.width) return null;
  let clip = e; while (clip && clip !== document.body) { const cs = getComputedStyle(clip); if (cs.overflow !== 'visible') break; clip = clip.parentElement; }
  if (!clip || clip === document.body) return null;
  const cr = clip.getBoundingClientRect();
  const cut = Math.max(0, ink.right - cr.right) + Math.max(0, cr.left - ink.left) + Math.max(0, ink.bottom - cr.bottom) + Math.max(0, cr.top - ink.top);
  return cut > 1 ? {txt: e.textContent.trim().slice(0,24), px: +cut.toFixed(1)} : null;
}).filter(Boolean);
// B5 occlusion (scroll each asset into view first: elementsFromPoint needs it on screen)
const nm = n => String(n.className && n.className.baseVal !== undefined ? n.className.baseVal : (n.className || n.tagName));
out.B5 = [];
for (const el of ROOT.querySelectorAll('svg, img')) {
  el.scrollIntoView({block: 'center'});
  const r = el.getBoundingClientRect(); if (r.width < 1) continue;
  const stack = ROOT.elementsFromPoint(r.left + r.width/2, r.top + r.height/2);
  const mine = stack.findIndex(n => n === el || el.contains(n) || n.contains(el));
  const blockers = stack.slice(0, Math.max(mine, 0)).filter(n => !n.contains(el));
  if (blockers.length || mine < 0) out.B5.push({el: (el.getAttribute('src') || nm(el)), mine, by: blockers.map(nm)});
}
window.scrollTo(0, 0);
// B6 centred text, line by line (a multi-line block's union box says nothing)
out.B6_fail = [];
for (const e of ROOT.querySelectorAll('*')) {
  const cs = getComputedStyle(e); if (cs.textAlign !== 'center') continue;
  if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
  const r = e.getBoundingClientRect(); const rg = document.createRange(); rg.selectNodeContents(e);
  const lines = new Map();
  for (const q of rg.getClientRects()) { if (q.width < 1) continue; const k = Math.round(q.top); const l = lines.get(k) || [1e9, -1e9]; lines.set(k, [Math.min(l[0], q.left), Math.max(l[1], q.right)]); }
  for (const [top, [a, b]] of lines) { const off = (a + b) / 2 - (r.left + r.width / 2); if (Math.abs(off) > 0.5) out.B6_fail.push({txt: e.textContent.trim().slice(0, 20), top, off: +off.toFixed(2)}); }
}
// B7 opacity / blend present
out.B7 = [...ROOT.querySelectorAll('*')].filter(e => { const cs = getComputedStyle(e); return cs.mixBlendMode !== 'normal' || (cs.opacity !== '1' && cs.opacity !== ''); }).map(e => ({txt: e.textContent.trim().slice(0,16), op: getComputedStyle(e).opacity}));
return out;
})()
