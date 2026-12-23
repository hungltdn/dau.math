"""Records word groups the lesson texts need, with the app's own voice (Piper vais1000, CC BY 4.0).
   python3 doc.py MODEL_DIR WORDS.json      needs sherpa-onnx<1.13, numpy, ffmpeg
   MODEL_DIR: vits-piper-vi_VN-vais1000-medium from the k2-fsa/sherpa-onnx releases on GitHub
   WORDS.json: a list of word groups (lower case, no digits, no signs), see tests/screens/giong.mjs
   Adds them to the second set: writes public/vb-XXXXXXXX.mp3 and the table IX2 in public/vo.js. Groups recorded before are kept as they are."""
import sys, json, os, re, subprocess, hashlib, glob, numpy as np, sherpa_onnx as so
from concurrent.futures import ThreadPoolExecutor
M, W = sys.argv[1:3]
PUB = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public')
js = open(f'{PUB}/vo.js', encoding='utf8').read()
m = re.search(r'IX2="(.*?)",URL2=\'(.*?)\'', js)
old, blob, o = {}, b'', 0
if m[1]:
    b = open(f'{PUB}/{m[2]}', 'rb').read()
    for x in m[1].split('|'):
        k, n = x.rsplit(':', 1); n = int(n, 36); old[k] = b[o:o + n]; o += n
SAY = {'xăng ti mét': 'xen ti mét', 'đề xi mét': 'đề xi mét', 'ki lô': 'ki lô'}
t = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(
    model=f'{M}/vi_VN-vais1000-medium.onnx', tokens=f'{M}/tokens.txt', data_dir=f'{M}/espeak-ng-data',
    length_scale=1.0, noise_scale=.5, noise_scale_w=.6), num_threads=4)))
new = [k for k in json.load(open(W, encoding='utf8')) if k not in old]
def wav(k):
    y = k
    for a, b in SAY.items(): y = y.replace(a, b)
    a = t.generate(y, sid=0, speed=.8); s, r = np.array(a.samples, np.float32), a.sample_rate
    on = np.where(np.abs(s) > .012)[0]; s = s[max(0, on[0] - int(.03 * r)):on[-1] + int(.05 * r)]
    s = np.tanh(s / np.sqrt(np.mean(s[np.abs(s) > .02] ** 2)) * .12 * 1.05); s[-int(.03 * r):] *= np.linspace(1, 0, int(.03 * r)); return s, r
def mp3(x):
    s, r = x; return subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(r), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '32k', '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], input=s.astype('<f4').tobytes(), capture_output=True, check=True).stdout
w = [wav(k) for k in new]
with ThreadPoolExecutor(8) as p: old.update(zip(new, p.map(mp3, w)))
b36 = lambda n: (b36(n // 36) if n > 35 else '') + '0123456789abcdefghijklmnopqrstuvwxyz'[n % 36]
blob = b''.join(old.values()); name = 'vb-' + hashlib.md5(blob).hexdigest()[:8] + '.mp3'
for f in glob.glob(f'{PUB}/vb-*.mp3'): os.remove(f)
open(f'{PUB}/{name}', 'wb').write(blob)
js = js[:m.start()] + 'IX2="' + '|'.join(f'{k}:{b36(len(v))}' for k, v in old.items()) + f'",URL2=\'{name}\'' + js[m.end():]
open(f'{PUB}/vo.js', 'w', encoding='utf8').write(js)
print(len(new), 'new,', len(old), 'in all,', len(blob), 'bytes', name)
