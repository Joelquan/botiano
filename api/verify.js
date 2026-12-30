// Botiano purchase check. Confirms a Stripe Checkout session was paid, for which specialist,
// and that it is not opened on more phones than the purchase allows.
// Needs STRIPE_SECRET_KEY set in Vercel.
// Each product (or its price) carries metadata: specialist=anna|caroline
//
// Phone limit: the phones that opened a purchase are kept in Stripe itself, on the payment's
// metadata (key "phones", "id:days,id:days"), so no extra database is needed.
// LIMIT phones may be active. When all are taken, a new phone may replace the oldest one only if
// no phone was added in the last MOVE_DAYS: a buyer who upgrades his phone is never locked out,
// but a code posted in a group can only move to one new phone a month.
const OK = ['anna', 'caroline', 'greg'];
const LIMIT = 2;
const MOVE_DAYS = 30;
const DAY = 86400000;

async function stripe(key, path, form) {
  const opt = { headers: { Authorization: 'Bearer ' + key } };
  if (form) {
    opt.method = 'POST';
    opt.headers['Content-Type'] = 'application/x-www-form-urlencoded';
    opt.body = new URLSearchParams(form).toString();
  }
  const r = await fetch('https://api.stripe.com/v1/' + path, opt);
  return r.ok ? r.json() : null;
}

function readPhones(s) {
  return String(s || '').split(',').filter(Boolean).map(x => {
    const [id, d] = x.split(':');
    return { id, d: parseInt(d, 10) || 0 };
  }).filter(p => /^[a-z0-9]{16,40}$/.test(p.id));
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ ok: false, why: 'method not allowed' });
  const id = String((req.query && req.query.session_id) || '');
  const want = String((req.query && req.query.specialist) || '');
  const phone = String((req.query && req.query.device) || '');
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(id) || !OK.includes(want) || (phone && !/^[a-z0-9]{16,40}$/.test(phone)))
    return res.status(400).json({ ok: false, why: 'bad request' });
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return res.status(503).json({ ok: false, why: 'payments not set up yet' });
  try {
    const s = await stripe(key, 'checkout/sessions/' + id + '?expand[]=line_items.data.price.product&expand[]=payment_intent.latest_charge');
    if (!s) return res.status(404).json({ ok: false, why: 'purchase not found' });
    const paid = s.payment_status === 'paid' || s.payment_status === 'no_payment_required';
    const tags = [s.metadata && s.metadata.specialist].concat(((s.line_items && s.line_items.data) || []).map(li => li.price && li.price.metadata && li.price.metadata.specialist))
      .concat(((s.line_items && s.line_items.data) || []).map(li => li.price && li.price.product && typeof li.price.product === 'object' && li.price.product.metadata && li.price.product.metadata.specialist));
    if (!paid) return res.status(402).json({ ok: false, why: 'not paid' });
    if (!tags.includes(want)) return res.status(403).json({ ok: false, why: 'different specialist' });

    // Where the phone list lives: the payment if there is one, otherwise the session.
    const pi = s.payment_intent && typeof s.payment_intent === 'object' ? s.payment_intent : null;
    const holder = pi ? pi : s;
    const path = pi ? 'payment_intents/' + pi.id : 'checkout/sessions/' + s.id;
    if (holder.metadata && holder.metadata.revoked === 'yes') return res.status(403).json({ ok: false, why: 'refunded' });
    if (pi && (pi.status === 'canceled' || (pi.latest_charge && typeof pi.latest_charge === 'object' && pi.latest_charge.refunded))) return res.status(403).json({ ok: false, why: 'refunded' });

    // The gift page only checks that the gift was paid. It does not take one of his phones,
    // and it does not show the giver's name inside his copy.
    const gift = (s.metadata && s.metadata.gift === 'yes');
    if (!phone) return res.status(200).json({ ok: true, specialist: want, name: '' });

    const today = Math.floor(Date.now() / DAY);
    let phones = readPhones(holder.metadata && holder.metadata.phones);
    if (!pi && !phones.length && s.discounts && s.discounts[0] && typeof s.discounts[0].promotion_code === 'string') {
      const pc = await stripe(key, 'promotion_codes/' + s.discounts[0].promotion_code);
      phones = readPhones(pc && pc.metadata && pc.metadata.phones);
    }
    const name = gift ? '' : String((s.customer_details && s.customer_details.name) || '').trim().split(/\s+/)[0].slice(0, 30);
    const done = () => res.status(200).json({ ok: true, specialist: want, name });

    if (phones.some(p => p.id === phone)) return done();
    if (phones.length < LIMIT) {
      phones.push({ id: phone, d: today });
    } else {
      phones.sort((a, b) => a.d - b.d);
      const wait = Math.max.apply(null, phones.map(p => p.d)) + MOVE_DAYS - today;
      if (wait > 0) return res.status(409).json({ ok: false, why: 'phone limit', wait, limit: LIMIT });
      phones[0] = { id: phone, d: today };
    }
    const list = { 'metadata[phones]': phones.map(p => p.id + ':' + p.d).join(',') };
    const saved = await stripe(key, path, list);
    if (!saved) {
      // A free copy (a 100% code) has no payment to hold the list, and Stripe may refuse
      // changes to a finished session. Keep the list on the one-use promotion code instead;
      // if that is refused too, still open her: the purchase itself is proven above.
      const promo = !pi && s.discounts && s.discounts[0] && s.discounts[0].promotion_code;
      if (promo && typeof promo === 'string') {
        const kept = await stripe(key, 'promotion_codes/' + promo, list);
        if (!kept) console.log('verify: free copy, phone list not saved', s.id);
        return done();
      }
      console.log('verify: could not save phone list', s.id, pi ? 'pi' : 'session');
      if (!pi) return done();
      return res.status(502).json({ ok: false, why: 'could not save phone' });
    }
    return done();
  } catch (e) {
    return res.status(502).json({ ok: false, why: 'could not reach payments' });
  }
};
