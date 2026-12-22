"""Quick pre-car-wash check of a specialist folder. Usage: python3 tools/check_bot.py src/<name>"""
import os, re, sys, json
d = sys.argv[1].rstrip('/'); name = os.path.basename(d); app = os.path.join(d, 'app'); bad = []
def need(p):
    if not os.path.exists(os.path.join(d, p)): bad.append('missing ' + p)
for p in ['index.html', 'app/index.html', 'app/gate.js', 'app/manifest.webmanifest', 'app/sw.js', 'app/icon-192.png', 'app/icon-512.png', 'app/apple-touch-icon.png',
          'app/assets/voice/ort-wasm-simd.wasm.bin', 'app/assets/voice/piper_phonemize.wasm.bin', 'app/assets/voice/piper_phonemize.data.bin',
          'app/assets/voice/meaning/model_quantized.onnx.bin', 'app/assets/voice/meaning/vocab.json', 'app/assets/voice/meaning/vectors.json']: need(p)
if os.path.exists(os.path.join(app, 'assets/voice/ort-wasm.wasm.bin')): bad.append('remove app/assets/voice/ort-wasm.wasm.bin (unused, adds size)')
if os.path.exists(os.path.join(app, 'index.html')):
    s = open(os.path.join(app, 'index.html'), encoding='utf-8').read()
    if len(s) > 15_000_000: bad.append(f'app/index.html is {len(s)//1_000_000} MB: engine files must live in assets/voice/, not inside the HTML')
    for pat, msg in [(r'manifest\.webmanifest', 'no manifest link'), (r'serviceWorker\.register', 'no service worker registration'), (r'gate\.js', 'no gate.js'),
                     (r'call or text (<b>)?988', 'no crisis reply (988) found'), (r'suicid', 'no crisis words found'), (r'Verse of the day', 'no "Verse of the day" card'), (r'Verse for the night', 'no "Verse for the night" card')]:
        if not re.search(pat, s): bad.append(msg)
    B = r"(?:[1-3] ?)?(?:Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|Samuel|Kings|Chronicles|Ezra|Nehemiah|Esther|Job|Psalms?|Proverbs|Ecclesiastes|Song of Solomon|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|Corinthians|Galatians|Ephesians|Philippians|Colossians|Thessalonians|Timothy|Titus|Philemon|Hebrews|James|Peter|Jude|Revelation) \d{1,3}:\d{1,3}"
    verses = len(re.findall(B, s))
    for pat, msg in [(r'[Ll]umitina', 'other brand name "Lumitina"'), (r'(?<!use )this file(?! except)', '"this file" wording'), (r'\$\d+\.\d\d a month', 'monthly price / paywall wording')]:
        if re.search(pat, s): bad.append(msg + ' in app')
if os.path.exists(os.path.join(d, 'index.html')):
    s = open(os.path.join(d, 'index.html'), encoding='utf-8').read()
    if re.search(r'<a[^>]*\sdownload\b|>\s*Download\s*(Anna|now|app)?\s*<', s, re.I): bad.append('sales page has a Download button/attribute')
    if f'/{name}/app/' not in s: bad.append(f'sales page has no "Open" link to /{name}/app/')
    if 'viewBox="36 0 134 186"' not in s: bad.append('sales page missing the visor-b logo')
sw = os.path.join(app, 'sw.js')
if os.path.exists(sw) and not re.search(r"CACHE\s*=\s*'" + re.escape(name), open(sw).read()): bad.append(f"sw.js cache name should start with '{name}-'")
verses = locals().get('verses', 0)
v = os.path.join(app, 'assets/voice/meaning/vectors.json')
if os.path.exists(v):
    m = json.load(open(v)); ts = {}
    for e in m.get('entries', []): ts[e['t']] = ts.get(e['t'], 0) + 1
    thin = [t for t, c in ts.items() if c < 3]
    if os.path.exists(os.path.join(app, 'index.html')) and verses < len(ts): bad.append(f'only {verses} verse references for {len(ts)} answers: every answer needs at least one verse')
    if thin: bad.append(f'{len(thin)} of {len(ts)} answers have fewer than 3 wordings (aim for 5 to 8)')
print(('PASS ' if not bad else 'FAIL ') + name); [print(' -', b) for b in bad]; sys.exit(1 if bad else 0)
