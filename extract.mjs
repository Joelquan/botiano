import { writeFileSync, mkdirSync } from 'node:fs';
const URL_SRC = 'https://botiano.vercel.app/anna/happy-wife-specialist.html';
mkdirSync('out', { recursive: true });
const info = [];
try {
  const res = await fetch(URL_SRC);
  const src = await res.text();
  info.push('status ' + res.status + ' length ' + src.length);
  function matchEnd(s, i) {
    const open = s[i], close = open === '{' ? '}' : ']'; let d = 0, str = null;
    for (let k = i; k < s.length; k++) { const c = s[k];
      if (str) { if (c === '\\') { k++; continue } if (c === str) str = null; continue }
      if (c === '"' || c === "'" || c === '`') { str = c; continue }
      if (c === open) d++; else if (c === close) { d--; if (d === 0) return k + 1; } }
    return -1; }
  function literalAfter(name) {
    const a = src.indexOf('var ' + name + '='); if (a < 0) return null;
    let b = a; while (src[b] !== '[' && src[b] !== '{') b++;
    return src.slice(b, matchEnd(src, b));
  }
  function fnSrc(name) { const a = src.indexOf('function ' + name + '('); if (a < 0) return null; const b = src.indexOf('{', a); return src.slice(a, matchEnd(src, b)); }
  const framesLit = literalAfter('FRAMES'), designsLit = literalAfter('DESIGNS');
  const FRAMES = framesLit ? (0, eval)('(' + framesLit + ')') : null;
  const DESIGNS = designsLit ? (0, eval)('(' + designsLit + ')') : null;
  const stmt = (n) => { const a = src.indexOf('var ' + n + '='); return a < 0 ? null : src.slice(a, a + 160).replace(/[A-Za-z0-9+/=]{60,}/g, '<b64>'); };
  info.push('FRAMES ' + (FRAMES ? FRAMES.length : 'none') + ' :: ' + stmt('FRAMES'));
  info.push('DESIGNS ' + (DESIGNS ? DESIGNS.length : 'none') + ' :: ' + stmt('DESIGNS'));
  const names = ['toCard', 'cardItemsS', 'pickCardItems', 'drawCardS', 'letterCard', 'frameSrc', 'loadIm', 'drawPortraitS', 'dAdvance', 'closeCov'];
  const around = (needle, before, after) => { const a = src.indexOf(needle); return a < 0 ? null : src.slice(Math.max(0, a - before), a + after); };
  const snippets = { dIx: around('dIx', 200, 400), cv4: around('id="cv4"', 300, 600), framesStmt: (() => { const a = src.indexOf('var FRAMES='); return src.slice(a, a + 40) + ' ... ' ; })(), framesTail: (() => { const a = src.indexOf('var FRAMES='); let b = a; while (src[b] !== '[') b++; const e = matchEnd(src, b); return src.slice(e, e + 300); })() };
  writeFileSync('out/snips.json', JSON.stringify(snippets));
  const fns = Object.fromEntries(names.map(n => [n, fnSrc(n)]));
  writeFileSync('out/cards.json', JSON.stringify({ FRAMES, DESIGNS, fns }));
  for (const [k, v] of Object.entries(fns)) info.push(k + ' ' + (v ? v.length : 'none'));
} catch (e) { info.push('ERROR ' + (e && e.stack || e)); }
writeFileSync('out/info.txt', info.join('\n'));
writeFileSync('out/index.html', '<pre>' + info.join('\n') + '</pre>');
