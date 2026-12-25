// Botiano purchase check. Confirms a Stripe Checkout session was paid,
// and for which specialist. Needs STRIPE_SECRET_KEY set in Vercel.
// Each product's Stripe Payment Link or Price carries metadata: specialist=anna|caroline
const OK = ['anna', 'caroline'];
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ ok: false, why: 'method not allowed' });
  const id = String((req.query && req.query.session_id) || '');
  const want = String((req.query && req.query.specialist) || '');
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(id) || !OK.includes(want)) return res.status(400).json({ ok: false, why: 'bad request' });
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return res.status(503).json({ ok: false, why: 'payments not set up yet' });
  try {
    const r = await fetch('https://api.stripe.com/v1/checkout/sessions/' + id + '?expand[]=line_items.data.price', { headers: { Authorization: 'Bearer ' + key } });
    if (!r.ok) return res.status(404).json({ ok: false, why: 'purchase not found' });
    const s = await r.json();
    const paid = s.payment_status === 'paid' || s.payment_status === 'no_payment_required';
    const tags = [s.metadata && s.metadata.specialist].concat(((s.line_items && s.line_items.data) || []).map(li => li.price && li.price.metadata && li.price.metadata.specialist));
    if (!paid) return res.status(402).json({ ok: false, why: 'not paid' });
    if (!tags.includes(want)) return res.status(403).json({ ok: false, why: 'different specialist' });
    return res.status(200).json({ ok: true, specialist: want });
  } catch (e) {
    return res.status(502).json({ ok: false, why: 'could not reach payments' });
  }
};
