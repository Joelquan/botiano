/* Botiano purchase check. Off until payments are live: set ON to true.
   After paying, Stripe returns the buyer to <app>/?session_id=cs_...;
   the check confirms the payment once, then the phone remembers it. */
(function(){
  var ON = false;
  var app = (document.currentScript && document.currentScript.dataset.specialist) || '';
  var SHOP = { anna: '/anna/', caroline: '/caroline/' }[app] || '/';
  var KEY = 'botiano.owned.' + app;
  var q = new URLSearchParams(location.search), sid = q.get('session_id');
  // On iPhone, the Home Screen copy may not see what Safari saved. So in the browser we keep the
  // purchase in the address and drop the manifest link: the Home Screen copy then opens with it and confirms itself.
  var alone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function carry(id){
    if (!/^cs_(test|live)_/.test(id || '')) return;
    if (alone) { history.replaceState(null, '', location.pathname); return; }
    history.replaceState(null, '', location.pathname + '?session_id=' + encodeURIComponent(id));
    var drop = function(){ var m = document.querySelector('link[rel="manifest"]'); if (m && /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) m.remove(); };
    drop(); document.addEventListener('DOMContentLoaded', drop);
  }
  try { var own = localStorage.getItem(KEY); if (own) { carry(own); return; } } catch(e) {}
  function screen(title, body, btn){
    var d = document.createElement('div');
    d.id = 'botianoGate';
    d.setAttribute('style', 'position:fixed;inset:0;z-index:99999;background:#faf5ec;color:#471429;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;text-align:center;font-family:system-ui,sans-serif');
    d.innerHTML = '<h1 style="font-size:1.6rem;margin:0 0 12px">' + title + '</h1><p style="max-width:340px;line-height:1.55;margin:0 0 22px">' + body + '</p>' + (btn ? '<a href="' + btn[1] + '" style="background:#5e1f38;color:#fff;text-decoration:none;font-weight:700;padding:13px 30px;border-radius:999px">' + btn[0] + '</a>' : '');
    var old = document.getElementById('botianoGate'); if (old) old.remove();
    (document.body || document.documentElement).appendChild(d);
    return d;
  }
  function unlock(){
    try { localStorage.setItem(KEY, sid || 'ok'); } catch(e) {}
    carry(sid);
    var g = document.getElementById('botianoGate'); if (g) g.remove();
  }
  if (sid) {
    var shown = function(){ screen('Thank you', 'Confirming your purchase\u2026'); };
    document.body ? shown() : document.addEventListener('DOMContentLoaded', shown);
    fetch('/api/verify?specialist=' + app + '&session_id=' + encodeURIComponent(sid))
      .then(function(r){ return r.json(); })
      .then(function(j){
        if (j && j.ok) unlock();
        else screen('We could not confirm this purchase', 'If you just paid, wait a minute and open this page again, or reply to your receipt email and we will sort it out.', ['Back to the shop', SHOP]);
      })
      .catch(function(){ screen('No connection', 'Connect to the internet once to confirm your purchase. After that she works offline.', ['Try again', location.href]); });
    return;
  }
  if (!ON) return;
  var lock = function(){ screen('She is waiting for you', 'This specialist opens once she is yours. One payment, yours to keep.', ['See her in the shop', SHOP]); };
  document.body ? lock() : document.addEventListener('DOMContentLoaded', lock);
})();
