// "Already bought?" Finds a buyer's purchase by the email he paid with plus the
// last four digits of his card, using Stripe only. (Paid with Link, Klarna, Cash App or another way
// that has no card digits: his billing ZIP or postal code instead.)
// Wrong codes are counted on the payment itself in Stripe, so guessing stops after MAX_WRONG a day.
// It gives this phone a place and hands back the purchase code; api/verify.js then does its usual checks.
// A cleared browser looks like a new phone, so a proven buyer always gets in: if both places are
// taken, this phone takes the oldest one. Never more than two phones are active at once.
// Uses the same STRIPE_SECRET_KEY as verify.js. No other service, no database.
const OK = ['anna', 'caroline', 'greg'];
const TRIES = 8, WINDOW = 10 * 60000; // slows down guessing: tries per address per 10 minutes
const LIMIT = 2, MAX_WRONG = 8, DAY = 86400000;
const seen = new Map();

function tooMany(ip) {
  const now = Date.now();
  if (seen.size > 5000) seen.clear();
  const list = (seen.get(ip) || []).filter(t => now - t < WINDOW);
  list.push(now); seen.set(ip, list);
  return list.length > TRIES;
}

async function stripe(key, path, form) {
  const opt = { headers: { Authorization: 'Bearer ' + key } };
  if (form) {
    opt.method = 'POST';
    opt.headers['Content-Type'] = 'application/x-www-form-urlencoded';
    opt.body = new URLSearchParams(form).toString();
  }
  const r = await fetch('https://api.stripe.com/v1/' + path, opt);
  if (!r.ok) throw new Error('stripe ' + r.status);
  return r.json();
}

function phones(m) { return String((m && m.phones) || '').split(',').filter(Boolean).map(x => x.split(':')[0]); }

const plain = x => String(x || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

// The codes that prove this purchase is his: card digits if it has them, else the billing ZIP.
function proofs(s, pi) {
  const ch = pi && pi.latest_charge && typeof pi.latest_charge === 'object' ? pi.latest_charge : null;
  const card = ch && ch.payment_method_details && ch.payment_method_details.card;
  // With Apple Pay or Google Pay the phone can show a different number from the card, so take both.
  const digits = [card && card.last4, card && card.wallet && card.wallet.dynamic_last4].filter(Boolean).map(String);
  if (digits.length) return digits;
  const zip = plain((s.customer_details && s.customer_details.address && s.customer_details.address.postal_code) ||
    (ch && ch.billing_details && ch.billing_details.address && ch.billing_details.address.postal_code));
  return zip.length >= 4 ? [zip].concat(/^\d{9}$/.test(zip) ? [zip.slice(0, 5)] : []) : [];
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false, why: 'method not allowed' });
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  b = b || {};
  const email = String(b.email || '').trim();
  const want = String(b.specialist || '');
  const phone = String(b.device || '');
  const code = plain(b.code).slice(0, 12);
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || code.length < 4 || !OK.includes(want) || !/^[a-z0-9]{16,40}$/.test(phone))
    return res.status(400).json({ ok: false, why: 'bad request' });
  const ip = String((req.headers && req.headers['x-forwarded-for']) || '').split(',')[0].trim() || 'unknown';
  if (tooMany(ip)) return res.status(429).json({ ok: false, why: 'too many tries' });
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return res.status(503).json({ ok: false, why: 'payments not set up yet' });
  try {
    const found = new Map();
    for (const e of new Set([email, email.toLowerCase()])) {
      const l = await stripe(key, 'checkout/sessions?limit=50&status=complete&customer_details[email]=' + encodeURIComponent(e) + '&expand[]=data.payment_intent.latest_charge');
      for (const s of l.data || []) found.set(s.id, s);
    }
    const good = [];
    for (const s of found.values()) {
      if (s.payment_status !== 'paid' && s.payment_status !== 'no_payment_required') continue;
      const pi = s.payment_intent && typeof s.payment_intent === 'object' ? s.payment_intent : null;
      const meta = (pi || s).metadata || {};
      if (meta.revoked === 'yes') continue;
      if (pi && (pi.status === 'canceled' || (pi.latest_charge && typeof pi.latest_charge === 'object' && pi.latest_charge.refunded))) continue;
      let tag = s.metadata && s.metadata.specialist;
      if (tag !== want) {
        const li = await stripe(key, 'checkout/sessions/' + s.id + '/line_items?limit=10&expand[]=data.price.product');
        const tags = (li.data || []).flatMap(x => [x.price && x.price.metadata && x.price.metadata.specialist, x.price && x.price.product && x.price.product.metadata && x.price.product.metadata.specialist]);
        if (!tags.includes(want)) continue;
      }
      const today = Math.floor(Date.now() / DAY);
      const [d, n] = String(meta.restore_wrong || '').split(':').map(Number);
      const wrong = d === today ? n || 0 : 0;
      if (wrong >= MAX_WRONG) continue;
      let proof = proofs(s, pi);
      // A free copy (100% code) has no card and maybe no ZIP: the free code itself proves it,
      // whole or its last 4 characters.
      if (!pi && s.discounts && s.discounts[0] && typeof s.discounts[0].promotion_code === 'string') {
        const pc = await stripe(key, 'promotion_codes/' + s.discounts[0].promotion_code).catch(() => null);
        const c = plain(pc && pc.code);
        if (c.length >= 4) proof = proof.concat([c, c.slice(-4)]);
      }
      if (!proof.includes(code)) {
        await stripe(key, pi ? 'payment_intents/' + pi.id : 'checkout/sessions/' + s.id, { 'metadata[restore_wrong]': today + ':' + (wrong + 1) }).catch(() => null);
        continue;
      }
      const p = phones(meta);
      // Best first: one this phone already opened, then one with room, then his own over a gift.
      good.push({ id: s.id, path: pi ? 'payment_intents/' + pi.id : 'checkout/sessions/' + s.id, list: String(meta.phones || '').split(',').filter(Boolean), rank: (p.includes(phone) ? 0 : 10) + (p.length < LIMIT ? 0 : 5) + (s.metadata && s.metadata.gift === 'yes' ? 1 : 0) });
    }
    if (!good.length) return res.status(404).json({ ok: false, why: 'no match' });
    good.sort((x, y) => x.rank - y.rank);
    const g = good[0];
    if (!g.list.some(x => x.split(':')[0] === phone)) {
      while (g.list.length >= LIMIT) g.list.shift();
      g.list.push(phone + ':' + Math.floor(Date.now() / DAY));
      // A free copy has no payment, and Stripe may refuse changes to a finished session: the
      // purchase is proven above, so open her anyway; the verify step keeps the list on the code.
      await stripe(key, g.path, { 'metadata[phones]': g.list.join(',') }).catch(() => null);
    }
    return res.status(200).json({ ok: true, session_id: g.id });
  } catch (e) {
    return res.status(502).json({ ok: false, why: 'could not reach payments' });
  }
};
