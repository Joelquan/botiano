"""Build a specialist's brain (meaning/vectors.json) from her phrasings.
Usage: python3 tools/make_vectors.py --phrasings specs/<name>-phrasings.json --out src/<name>/app/assets/voice/meaning/vectors.json
       [--base existing_vectors.json]   (keep existing entries and add the new ones)
Needs: pip install onnxruntime tokenizers numpy
Uses the shared model and vocab in src/anna/app/assets/voice/meaning/."""
import argparse, base64, gzip, json, os, tempfile
import numpy as np, onnxruntime as ort
from tokenizers import BertWordPieceTokenizer
M = os.path.join(os.path.dirname(__file__), '..', 'src', 'anna', 'app', 'assets', 'voice', 'meaning')
def load_model():
    raw = open(os.path.join(M, 'model_quantized.onnx.bin'), 'rb').read()
    if raw[:2] == b'\x1f\x8b': raw = gzip.decompress(raw)
    vocab = json.load(open(os.path.join(M, 'vocab.json')))
    tf = tempfile.NamedTemporaryFile('w', suffix='.txt', delete=False); tf.write('\n'.join(vocab)); tf.close()
    tok = BertWordPieceTokenizer(tf.name, lowercase=True, strip_accents=True); tok.enable_truncation(96)
    return ort.InferenceSession(raw), tok
def embed(sess, tok, text):
    a = np.array([tok.encode(text).ids], dtype=np.int64)
    h = sess.run(None, {'input_ids': a, 'attention_mask': np.ones_like(a), 'token_type_ids': np.zeros_like(a)})[0][0]
    v = h.mean(0); return v / np.linalg.norm(v)
def quant(v):
    s = float(np.abs(v).max() / 127); q = np.clip(np.round(v / s), -127, 127).astype(np.int8)
    return {'s': round(s, 8), 'v': base64.b64encode(q.tobytes()).decode()}
if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--phrasings', required=True); ap.add_argument('--out', required=True); ap.add_argument('--base')
    a = ap.parse_args()
    out = json.load(open(a.base)) if a.base else {'model': 'all-MiniLM-L6-v2, quantized ONNX (Xenova/all-MiniLM-L6-v2, model_quantized.onnx)', 'dim': 384, 'threshold': 0.4, 'tieMargin': 0.03, 'entries': []}
    sess, tok = load_model(); P = json.load(open(a.phrasings)); n = 0
    for t, phrases in P.items():
        for p in phrases:
            e = quant(embed(sess, tok, p)); e['t'] = t; out['entries'].append(e); n += 1
    os.makedirs(os.path.dirname(a.out) or '.', exist_ok=True)
    json.dump(out, open(a.out, 'w'), separators=(',', ':'))
    print(f'added {n} wordings for {len(P)} targets; {len(out["entries"])} entries in {a.out}')
