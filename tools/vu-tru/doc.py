"""Records the space lines with the app's own voice (Piper vais1000, CC BY 4.0).
   python3 doc.py MODEL_DIR OUT_DIR     needs sherpa-onnx, numpy, ffmpeg
   MODEL_DIR: vits-piper-vi_VN-vais1000-medium from the k2-fsa/sherpa-onnx releases on GitHub
   Writes vt-loi-XXXXXX.mp3 (clips one after another) and prints the table that goes into public/vu-tru-am.js"""
import sys, json, os, subprocess, hashlib, numpy as np, sherpa_onnx as so
M, OUT = sys.argv[1:3]
here = os.path.dirname(os.path.abspath(__file__))
L = json.load(open(here + '/loi.json', encoding='utf8'))
SAY = {'Voyager 1': 'Voi gia giơ một', 'Webb': 'Oép', 'Magellan': 'Ma gien lăng'}
t = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(
    model=f'{M}/vi_VN-vais1000-medium.onnx', tokens=f'{M}/tokens.txt', data_dir=f'{M}/espeak-ng-data',
    length_scale=1.0, noise_scale=.5, noise_scale_w=.6), num_threads=4)))
blob, ix, total = b'', {}, 0
for k, x in L.items():
    y = x
    for a, b in SAY.items():
        y = y.replace(a, b)
    a = t.generate(y, sid=0, speed=.66)
    s, r = np.array(a.samples, np.float32), a.sample_rate
    on = np.where(np.abs(s) > .012)[0]
    s = s[max(0, on[0] - int(.03 * r)):on[-1] + int(.09 * r)]
    s = s / np.sqrt(np.mean(s[np.abs(s) > .02] ** 2)) * .13
    s = np.tanh(s * 1.05)
    s[-int(.05 * r):] *= np.linspace(1, 0, int(.05 * r))
    s = np.concatenate([np.zeros(int(.03 * r), np.float32), s, np.zeros(int(.06 * r), np.float32)])
    w = f'{OUT}/loi-{k}.wav'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(r), '-ac', '1', '-i', '-', w], input=s.astype('<f4').tobytes(), check=True)
    m = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', w, '-c:a', 'libmp3lame', '-b:a', '56k', '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], capture_output=True, check=True).stdout
    ix[k] = [len(m), round(len(s) / r, 2)]
    total += len(s) / r
    blob += m
n = 'vt-loi-' + hashlib.md5(blob).hexdigest()[:6] + '.mp3'
open(f'{OUT}/{n}', 'wb').write(blob)
print(n, len(blob), round(total), 's')
print(json.dumps({k: [L[k], v[0]] for k, v in ix.items()}, ensure_ascii=False, separators=(',', ':')))
