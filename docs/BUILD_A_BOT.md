# How to build a Botiano specialist

A specialist is a Christian companion people buy once and keep on their phone.
She works offline, speaks in her own voice, and answers from her own store of counsel.
Every specialist goes through the same line: **Spec → Build → Car wash → Package → Joel's approval → Release.**
Read `RULES.md` first. Nothing here overrides it.

---

## 1. Before building: the spec (Design station)
Copy `templates/bot-spec.md` to `specs/<name>.md` and fill every section. Joel approves the spec before any building starts.
The spec decides:
- **Her person**: name, role, one-line promise, who she is for, her tone of voice, her seven portraits (one face, seven days).
- **Her knowledge**: every question she answers, the full answer, and 5 to 8 real-world wordings for each question.
- **Her daily life**: verse of the day, daily card or action, reminders, weekly checkup, card designs.
- **Her safety rules**: what she must never answer casually, when she points to a doctor, counsellor, pastor or emergency services.
- **Her price**: one payment, no extras. Joel sets it.
- **Her test list**: 40 to 60 real questions with the answer she must give (`templates/testlist.csv`).

## 2. Folder layout
```
src/<name>/index.html                sales page
src/<name>/assets/                   sales page images (portrait, mockup, demo video)
src/<name>/app/index.html            the app (one file of HTML, CSS and JS, no packed engine files inside)
src/<name>/app/gate.js               purchase check (copy from src/anna/app/gate.js, set data-specialist)
src/<name>/app/manifest.webmanifest  install details
src/<name>/app/sw.js                 offline cache
src/<name>/app/icon-192.png, icon-512.png, apple-touch-icon.png
src/<name>/app/assets/voice/         her engines (see 4)
specs/<name>.md                      her approved spec
tests/<name>.csv                     her test list
```
The folder name, her name in the app, and her face file names must match.

## 3. The app (index.html)
Build on Anna's app (`src/anna/app/index.html`) as the reference. It already has the voice engine, the meaning brain, the chat, cards and reminders.
Required:
- `window.__ANNA_PACK_TEXT = null` and `window.__ANNA_PACK = null`: engine files load from `assets/voice/`, never packed inside the HTML.
- `<link rel="manifest" href="manifest.webmanifest">`, `<link rel="apple-touch-icon" href="apple-touch-icon.png">`.
- `<script src="gate.js" data-specialist="<name>"></script>` before `<title>`.
- Service worker registration just before `</body>`:
  `<script>if('serviceWorker' in navigator){addEventListener('load',function(){navigator.serviceWorker.register('sw.js')})}</script>`
- No "Download" button, no "this file" wording, no paywall, no other brand names.
- Wording says "on your phone" and "your Home Screen".

### Safety guard (must run before any matching)
Put this at the very top of the chat answer function (see Caroline's `answerInChat` for the working version):
1. **Crisis words** (suicide, kill myself, end my life, don't want to live, want to die, self-harm, hurt myself, cut myself): a caring reply with **988** (US Suicide and Crisis Lifeline), the local emergency number, **911** if in danger, "tell someone near you tonight", and a short verse. Then stop.
2. **Empty or punctuation-only** message: a gentle "tell me what is on your heart" prompt.
3. **Off-topic** (weather, taxes, sports, code): a kind redirect to what she is for.
Bots in sensitive areas add their own rule: medical symptoms → doctor; carbon monoxide, gas, electrical danger → leave the house and call 911; child safety → emergency services first; debt and money → general education only, not financial advice.

## 4. Her engines (assets/voice/)
Copy these from `src/anna/app/assets/voice/` unchanged (same files for every bot):
```
ort-wasm-simd.wasm.bin           (gzip)
piper_phonemize.wasm.bin         (gzip)
piper_phonemize.data.bin         (gzip)
meaning/model_quantized.onnx.bin (gzip; all-MiniLM-L6-v2 quantized)
meaning/vocab.json
```
Her own files:
```
piper/<voice>.onnx.bin    a Piper voice, gzip (e.g. en_US-amy-medium, en_US-john-medium)
piper/<voice>.onnx.json   that voice's config, plain JSON
meaning/vectors.json      her brain (built with tools/make_vectors.py)
```
Do not include `ort-wasm.wasm.bin`, `ort-wasm-simd-threaded`, or any speech-to-text model: they only add size.

## 5. Her brain (meaning/vectors.json)
Her answers are matched by meaning, not keywords.
- Each answer has a target id: questions `q0, q1 …`, and other rooms by letter (`w` wise counsel, `p` psychology, `m` myths), or `t0…` in Anna.
- For every target, write the question itself plus **5 to 8 wordings** people really use: short, long, casual, misspelled, emotional.
- Build: `python3 tools/make_vectors.py --phrasings specs/<name>-phrasings.json --out src/<name>/app/assets/voice/meaning/vectors.json`
- Threshold 0.40: below it she falls back to keyword matching, so wordings matter.
- Every question a tester or customer asks that she misreads: add it as a wording to the right target, rebuild, and add it to her test list.

Format (for reference):
```
{"model": "...", "dim": 384, "threshold": 0.4, "tieMargin": 0.03,
 "entries": [{"t": "q0", "s": <scale>, "v": "<base64 of 384 int8 values>"}, ...]}
```

## 5b. Her scripture (every bot is verse-heavy)
Every Botiano specialist speaks from the Bible first, and from her PDF or book second.
- Every answer carries at least one verse, quoted in full with its reference (for example: "The Lord is nigh unto them that are of a broken heart." Psalm 34:18).
- Aim for 1 to 3 verses per answer. More than 3 starts to feel like a list, not counsel.
- The verse must fit the question in its own context. Never pull a verse away from what it means (no proof-texting). If unsure, pick a different verse.
- The verse sits alongside the practical help and the safety reply, never in place of them.
- Quote the King James Version or the World English Bible: both are public domain. NIV, ESV, NLT and most modern translations are copyrighted and need a licence before they go in a paid product. Ask Joel first.
- Check every verse word for word against a KJV text before release. A wrong verse in a Christian product is the worst error she can make.
- Add a verse to the crisis reply too (Psalm 34:18 is the house default).
- **Verse of the day and Verse for the night.** Her home screen shows two cards that change every day:
  - *Verse of the day* (shown until 6 pm): a morning verse for courage and direction in her topic.
  - *Verse for the night* (shown after 6 pm, or both side by side): a verse for rest, peace and trust.
  - Write 365 pairs in `specs/<name>-verses.json` as `[{"day":1,"morning":{"ref":"...","text":"..."},"night":{"ref":"...","text":"..."}}, ...]`, pick by day of the year, all offline. She reads them aloud when tapped.
  - The cards must carry the exact labels "Verse of the day" and "Verse for the night".
- `tools/check_bot.py` fails a bot whose verse references are fewer than her answers.

## 6. Install and offline (manifest and sw.js)
- `templates/manifest.webmanifest`: fill name, short_name, description, colours. `start_url` and `scope` stay `./`.
- `templates/sw.js`: list every file in the app folder in `FILES`, and give the cache a new name (`<name>-<version>`) every release.
  The cache name must start with the bot's name; old caches are cleared only if they start with the same name, so bots never delete each other's offline copies.

## 7. Her sales page (src/<name>/index.html)
Same family layout as Caroline's page, in her own colour:
hero with portrait, kicker, headline, lede, price and Buy button · "See her at work" phone mockup · her daily rhythm · her rooms and counts · "Hear how she talks" with real answers word for word · facts (one payment, Home Screen, offline, private) · closing band with Buy and "Open <name>" (links to `/<name>/app/`).
- Botiano visor-b logo in the top bar (see `brand/` and Caroline's page).
- Every number on the page must be true of the app (question counts, days, books).
- Buy buttons stay `#buy` until Stripe is live.

## 8. Store card (src/index.html)
Add one card: name, role, one line on who she is for, price, "One payment. Yours to keep.", "Meet <name>" → `/<name>`.

## 9. Car wash (Claude runs it)
`python3 tools/check_bot.py src/<name>` must pass first (layout, files, guard, wording). Then the seven bays:
1. Brain: test list + 15 new questions; pass 90% right topic and no wrong safety answer.
2. Voice: speaks on iPhone and Android in under 10 seconds.
3. Daily life: every daily feature works seven days running.
4. Install and offline: answers with no signal after adding to Home Screen.
5. Devices: 360 to 430 px wide, nothing cut off.
6. Words: sales page, store card and app agree on price, counts and brand.
7. Money path: test purchase unlocks her (once Stripe is live).

## 10. Release
Branch → car wash → Claude merges to `main` → Joel approves → release. Update `HANDOFF.md`.
