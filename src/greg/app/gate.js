/* Botiano purchase check. Off until payments are live: set ON to true.
   After paying, Stripe returns the buyer to <app>/?session_id=cs_...;
   the check confirms the payment once, then the phone remembers it. */
(function(){
  var ON = true;
  var app = (document.currentScript && document.currentScript.dataset.specialist) || '';
  // Owner test copy only: on the private, sign-in-protected greg-test preview, Greg opens without buying.
  if (app === 'greg' && /^bodyload-git-greg-test-/.test(location.hostname)) ON = false;
  var SHOP = { anna: '/anna/', caroline: '/caroline/', greg: '/greg/' }[app] || '/';
  var WHO = { anna: ['Anna','she','her','She'], caroline: ['Caroline','she','her','She'], greg: ['Greg','he','him','He'] }[app] || ['This specialist','it','it','It'];
  var NM = WHO[0], HE = WHO[1], HIM = WHO[2], HE_ = WHO[3];
  var COL = { greg: ['#2e3a46', '#17191d'] }[app] || ['#471429', '#5e1f38'], C1 = COL[0], C2 = COL[1];
  var KEY = 'botiano.owned.' + app;
  var q = new URLSearchParams(location.search), sid = q.get('session_id');
  // This phone's own id, so a purchase can be counted per phone. The Home Screen copy on iPhone
  // has its own storage, so the id also travels in the address (d=) and the copy adopts it.
  var DKEY = 'botiano.phone', dev = '';
  try { dev = localStorage.getItem(DKEY) || ''; } catch(e) {}
  var qd = q.get('d') || '';
  if (/^[a-z0-9]{16,40}$/.test(qd) && dev !== qd) { dev = qd; try { localStorage.setItem(DKEY, dev); } catch(e) {} }
  if (!/^[a-z0-9]{16,40}$/.test(dev)) {
    var a = new Uint8Array(12); (window.crypto || window.msCrypto).getRandomValues(a);
    dev = Array.prototype.map.call(a, function(x){ return ('0' + x.toString(36)).slice(-2); }).join('').slice(0, 24);
    while (dev.length < 16) dev += Math.floor(Math.random() * 36).toString(36);
    try { localStorage.setItem(DKEY, dev); } catch(e) {}
  }
  var NKEY = 'botiano.owner.' + app, CKEY = 'botiano.checked.' + app, GRACE = 30;
  // The buyer's own link for his other phone or iPad. Never carries this phone's id (d=).
  function myLink(){
    var s = ''; try { s = localStorage.getItem(KEY) || ''; } catch(e) {}
    return /^cs_(test|live)_/.test(s) ? location.origin + location.pathname + '?session_id=' + encodeURIComponent(s) : '';
  }
  function sendLink(){
    var u = myLink(); if (!u) return;
    var msg = 'My link to open ' + NM + ' on my other phone: ' + u;
    if (navigator.share) { navigator.share({ title: NM, text: 'My link to open ' + NM + ' on my other phone', url: u }).catch(function(){}); return; }
    location.href = 'sms:?&body=' + encodeURIComponent(msg);
  }
  function offer(){
    if (!myLink()) return;
    var put = function(){
      if (document.getElementById('botianoSend')) return;
      var d = document.createElement('div'); d.id = 'botianoSend';
      d.setAttribute('style', 'position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:99997;background:' + C1 + ';color:#fff;border-radius:18px;padding:16px 16px 14px;font-family:system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25)');
      d.innerHTML = '<div style="font-weight:700;font-size:1rem;margin-bottom:4px">' + NM + ' is yours.</div><div style="font-size:.88rem;line-height:1.45;opacity:.9;margin-bottom:12px">Want ' + HIM + ' on your other phone or iPad too? Send yourself your link. Each purchase opens on two phones.</div><div style="display:flex;gap:8px"><button type="button" id="bsGo" style="flex:1;background:#e9c46a;color:' + C1 + ';border:0;border-radius:999px;padding:11px;font-weight:700;font-size:.92rem">Send to my other phone</button><button type="button" id="bsNo" style="background:transparent;color:#fff;border:1px solid rgba(255,255,255,.5);border-radius:999px;padding:11px 16px;font-weight:600;font-size:.92rem">Not now</button></div>';
      document.body.appendChild(d);
      document.getElementById('bsGo').addEventListener('click', function(){ sendLink(); d.remove(); });
      document.getElementById('bsNo').addEventListener('click', function(){ d.remove(); });
    };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', put) : put();
  }
  function licensed(){
    var n = ''; try { n = localStorage.getItem(NKEY) || ''; } catch(e) {}
    if (!n) return;
    var put = function(){
      if (document.getElementById('botianoLic')) return;
      var l = document.createElement('div'); l.id = 'botianoLic';
      l.setAttribute('style', 'text-align:center;font:600 11px system-ui,sans-serif;color:#8a6d5a;opacity:.8;padding:10px 0 4px');
      l.textContent = 'Licensed to ' + n + ' \u00b7 ';
      if (myLink()) { var s = document.createElement('a'); s.href = '#'; s.textContent = 'send to my other phone'; s.setAttribute('style', 'color:inherit;text-decoration:underline'); s.addEventListener('click', function(ev){ ev.preventDefault(); sendLink(); }); l.appendChild(s); }
      else l.appendChild(document.createTextNode('one purchase, two phones'));
      var hl = Array.prototype.find.call(document.querySelectorAll('button,a'), function(e){ return /Help lines/.test(e.textContent); });
      if (hl && hl.parentElement && hl.parentElement.parentElement) hl.parentElement.parentElement.insertBefore(l, hl.parentElement.nextSibling);
      else { l.style.paddingBottom = 'calc(78px + env(safe-area-inset-bottom))'; document.body.appendChild(l); }
    };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', put) : put();
  }
  // On iPhone, the Home Screen copy may not see what Safari saved. So in the browser we keep the
  // purchase in the address and drop the manifest link: the Home Screen copy then opens with it and confirms itself.
  var alone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function carry(id){
    if (!/^cs_(test|live)_/.test(id || '')) return;
    if (alone) { history.replaceState(null, '', location.pathname); return; }
    history.replaceState(null, '', location.pathname + '?session_id=' + encodeURIComponent(id) + '&d=' + dev);
    var drop = function(){ var m = document.querySelector('link[rel="manifest"]'); if (m && /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) m.remove(); };
    drop(); document.addEventListener('DOMContentLoaded', drop);
  }
  try { var own = localStorage.getItem(KEY); if (own && (!sid || sid === own)) { carry(own); licensed(); recheck(own); return; } } catch(e) {}
  // Quiet check-in on every open with internet: is this purchase still paid, and is this phone
  // still one of the allowed ones? Offline she keeps working, but she must check in once
  // every GRACE days, so a refund or a copied phone cannot keep her by staying offline.
  function recheck(own){
    if (!/^cs_(test|live)_/.test(own || '')) return;
    var last = 0; try { last = parseInt(localStorage.getItem(CKEY) || '0', 10) || 0; } catch(e) {}
    if (!last) { last = Date.now(); try { localStorage.setItem(CKEY, String(last)); } catch(e) {} }
    var overdue = Date.now() - last > GRACE * 86400000;
    var lockOut = function(title, body, mine){
      try { localStorage.removeItem(KEY); localStorage.removeItem(NKEY); localStorage.removeItem(CKEY); } catch(e) {}
      var go = function(){ var l = document.getElementById('botianoLic'); if (l) l.remove(); var d = screen(title, body, ['See ' + HIM + ' in the shop', SHOP]); if (mine) restoreLink(d, 'I bought ' + HIM + '. Move ' + HIM + ' here'); };
      document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
    };
    var needNet = function(){
      var go = function(){ screen('Connect once to keep ' + NM + '', '' + NM + ' checks in once a month to confirm your purchase. Connect to the internet and open ' + HIM + ' again. It takes a second, and then ' + HE + ' works offline again.', ['Try again', location.pathname]); };
      document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
    };
    fetch('/api/verify?specialist=' + app + '&session_id=' + encodeURIComponent(own) + '&device=' + dev, { cache: 'no-store' })
      .then(function(r){ return r.json().then(function(j){ return { s: r.status, j: j }; }); })
      .then(function(x){
        var j = x.j || {};
        if (j.ok) { try { localStorage.setItem(CKEY, String(Date.now())); if (j.name) localStorage.setItem(NKEY, j.name); } catch(e) {} var g = document.getElementById('botianoGate'); if (g) g.remove(); return; }
        if (j.why === 'refunded') return lockOut('This purchase was refunded', '' + NM + ' was refunded, so ' + HE + ' is locked on this phone. If that is a mistake, reply to your receipt email. You are welcome back any time.');
        if (j.why === 'phone limit') return lockOut('' + NM + ' is on two other phones', 'Each purchase opens ' + NM + ' on two phones, and this one is no longer one of them. If you bought ' + HIM + ', tap the line below to bring ' + HIM + ' back.', true);
        if (j.why === 'purchase not found' || j.why === 'different specialist' || j.why === 'not paid') return lockOut('We could not confirm this purchase', 'Reply to your receipt email and we will sort it out.');
        // Payments down or not set up: keep working, but still honour the monthly check-in.
        if (overdue && x.s !== 503) needNet();
      })
      .catch(function(){ if (overdue) needNet(); });
  }
  function screen(title, body, btn){
    var d = document.createElement('div');
    d.id = 'botianoGate';
    d.setAttribute('style', 'position:fixed;inset:0;z-index:99999;background:#faf5ec;color:' + C1 + ';display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;text-align:center;font-family:system-ui,sans-serif');
    d.innerHTML = '<h1 style="font-size:1.6rem;margin:0 0 12px">' + title + '</h1><p style="max-width:340px;line-height:1.55;margin:0 0 22px">' + body + '</p>' + (btn ? '<a href="' + btn[1] + '" style="background:' + C2 + ';color:#fff;text-decoration:none;font-weight:700;padding:13px 30px;border-radius:999px">' + btn[0] + '</a>' : '');
    var old = document.getElementById('botianoGate'); if (old) old.remove();
    (document.body || document.documentElement).appendChild(d);
    return d;
  }
  // "Already bought?" For a buyer who lost his browser or changed phone: he types the email he
  // paid with and his card's last four digits, Stripe finds the purchase, and the normal check (two phones, refunds) does the rest.
  function restoreLink(d, words){
    if (!d) return;
    var a = document.createElement('a');
    a.href = '#'; a.id = 'botianoRestore'; a.textContent = words || 'Already bought? Open ' + HIM + ' here';
    a.setAttribute('style', 'margin-top:20px;padding:10px;color:' + C2 + ';font-weight:700;text-decoration:underline');
    a.addEventListener('click', function(ev){ ev.preventDefault(); restoreForm(); });
    d.appendChild(a);
  }
  function restoreForm(){
    var d = screen('Welcome back', 'Two things from when you paid, and ' + NM + ' will open on this phone.');
    var f = document.createElement('form');
    f.noValidate = true;
    f.setAttribute('style', 'width:100%;max-width:340px;display:flex;flex-direction:column;gap:12px');
    f.innerHTML = '<label for="brEmail" style="text-align:left;font-weight:700;font-size:.92rem">Email on your receipt</label><input id="brEmail" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" style="width:100%;box-sizing:border-box;border:1px solid #c9a98a;border-radius:14px;background:#fff;color:#2b1b23;padding:14px;font:16px system-ui,sans-serif"><label for="brCode" style="text-align:left;font-weight:700;font-size:.92rem">Last 4 digits of the card you used <span style="font-weight:400;opacity:.75">(free copy: your free code)</span></label><input id="brCode" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" maxlength="12" aria-describedby="brHint" style="width:100%;box-sizing:border-box;border:1px solid #c9a98a;border-radius:14px;background:#fff;color:#2b1b23;padding:14px;font:16px system-ui,sans-serif"><p id="brHint" style="margin:-4px 0 4px;text-align:left;font-size:.84rem;line-height:1.45;opacity:.8">Paid with Link, Klarna, Cash App or Amazon Pay? Type your billing ZIP code instead.</p><button type="submit" id="brGo" style="background:' + C2 + ';color:#fff;border:0;border-radius:999px;padding:14px 30px;font:700 1rem system-ui,sans-serif">Open ' + NM + '</button><p id="brMsg" role="status" style="margin:0;min-height:3em;line-height:1.5;font-size:.95rem"></p><a href="' + SHOP + '" style="color:' + C2 + ';font-weight:600">Back to the shop</a>';
    d.appendChild(f);
    var inp = document.getElementById('brEmail'), cod = document.getElementById('brCode'), go = document.getElementById('brGo'), msg = document.getElementById('brMsg');
    var help = ' Still stuck? Write to support@botiano.com and we will open ' + HIM + ' for you.';
    f.addEventListener('submit', function(ev){
      ev.preventDefault();
      var em = inp.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { msg.textContent = 'Please type your full email address.'; inp.focus(); return; }
      if (cod.value.replace(/[^A-Za-z0-9]/g, '').length < 4) { msg.textContent = 'Please type the last 4 digits of your card, or your free code.'; cod.focus(); return; }
      go.disabled = true; go.textContent = 'Looking\u2026'; msg.textContent = '';
      var back = function(t){ go.disabled = false; go.textContent = 'Open ' + NM + ''; msg.textContent = t; };
      fetch('/api/restore', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: em, code: cod.value, specialist: app, device: dev }) })
        .then(function(r){ return r.json(); })
        .then(function(j){
          if (j && j.ok && /^cs_(test|live)_[A-Za-z0-9]+$/.test(j.session_id || '')) { location.replace(location.pathname + '?session_id=' + encodeURIComponent(j.session_id)); return; }
          var w = j && j.why;
          if (w === 'no match') back('Those two do not match a purchase of ' + NM + '. Check the email on your receipt and the card digits (or the free code), then try again.' + help);
          else if (w === 'too many tries') back('That is a lot of tries. Please wait ten minutes and try again.' + help);
          else back('We could not check just now. Please try again in a minute.' + help);
        })
        .catch(function(){ back('No connection. Connect to the internet and try again.'); });
    });
    inp.focus();
  }
  function unlock(name){
    try { localStorage.setItem(KEY, sid || 'ok'); localStorage.setItem(CKEY, String(Date.now())); if (name) localStorage.setItem(NKEY, name); } catch(e) {}
    licensed();
    carry(sid);
    offer();
    var g = document.getElementById('botianoGate'); if (g) g.remove();
  }
  if (sid) {
    var settled = false;
    var shown = function(){ if (!settled) screen('Thank you', 'Confirming your purchase\u2026'); };
    document.body ? shown() : document.addEventListener('DOMContentLoaded', shown);
    fetch('/api/verify?specialist=' + app + '&session_id=' + encodeURIComponent(sid) + '&device=' + dev)
      .then(function(r){ return r.json(); })
      .then(function(j){
        settled = true;
        if (j && j.ok) unlock(j.name);
        else if (j && j.why === 'phone limit') restoreLink(screen('Already on ' + (j.limit || 2) + ' phones', 'Each purchase opens ' + NM + ' on ' + (j.limit || 2) + ' phones. If you bought ' + HIM + ', tap the line below to move ' + HIM + ' to this one.', ['Back to the shop', SHOP]), 'I bought ' + HIM + '. Move ' + HIM + ' here');
        else if (j && j.why === 'refunded') screen('This purchase was refunded', 'This link no longer opens ' + NM + '. If that is a mistake, reply to your receipt email.', ['Back to the shop', SHOP]);
        else restoreLink(screen('We could not confirm this purchase', 'If you just paid, wait a minute and open this page again, or write to support@botiano.com and we will sort it out.', ['Back to the shop', SHOP]));
      })
      .catch(function(){ settled = true; screen('No connection', 'Connect to the internet once to confirm your purchase. After that ' + HE + ' works offline.', ['Try again', location.href]); });
    return;
  }
  if (!ON) return;
  var lock = function(){ if (q.get('restore')) { restoreForm(); return; } restoreLink(screen('' + HE_ + ' is waiting for you', 'This specialist opens once ' + HE + ' is yours. One payment, yours to keep.', ['See ' + HIM + ' in the shop', SHOP])); };
  document.body ? lock() : document.addEventListener('DOMContentLoaded', lock);
})();
