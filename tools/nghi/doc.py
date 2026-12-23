"""Records the word groups of nghi.js with the app's own voice (Piper vais1000, CC BY 4.0), to match vo.js.
   python3 doc.py MODEL_DIR ../../public     needs sherpa-onnx 1.13, numpy, ffmpeg
   MODEL_DIR: vits-piper-vi_VN-vais1000-medium from the k2-fsa/sherpa-onnx releases on GitHub
   Writes nc-loi-XXXXXX.mp3 (clips one after another) and prints the line for __ddVO.them in nghi.js"""
import sys, os, subprocess, hashlib, numpy as np, sherpa_onnx as so
M, OUT = sys.argv[1:3]
here = os.path.dirname(os.path.abspath(__file__))
L = list(dict.fromkeys(x.strip() for x in open(here + '/loi.txt', encoding='utf8').read().replace('\n', '|').split('|') if x.strip()))
t = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(
    model=f'{M}/vi_VN-vais1000-medium.onnx', tokens=f'{M}/tokens.txt', data_dir=f'{M}/espeak-ng-data',
    length_scale=1.0, noise_scale=.5, noise_scale_w=.6), num_threads=4)))
B = '0123456789abcdefghijklmnopqrstuvwxyz'
b36 = lambda n: (b36(n // 36) if n > 35 else '') + B[n % 36]
blob, ix, total = b'', [], 0
for x in L:
    a = t.generate(x, sid=0, speed=.66 if len(x) < 7 else .88)
    s, r = np.array(a.samples, np.float32), a.sample_rate
    on = np.where(np.abs(s) > .012)[0]
    s = s[max(0, on[0] - int(.02 * r)):on[-1] + int(.05 * r)]
    s = np.clip(s / np.sqrt(np.mean(s[np.abs(s) > .02] ** 2)) * .121, -.98, .98)
    s[-int(.03 * r):] *= np.linspace(1, 0, int(.03 * r))
    s = np.concatenate([np.zeros(int(.03 * r), np.float32), s, np.zeros(int(.05 * r), np.float32)])
    m = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(r), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '32k', '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], input=s.astype('<f4').tobytes(), capture_output=True, check=True).stdout
    ix.append(x + ':' + b36(len(m)))
    total += len(s) / r
    blob += m
n = 'nc-loi-' + hashlib.md5(blob).hexdigest()[:6] + '.mp3'
open(f'{OUT}/{n}', 'wb').write(blob)
print(n, len(blob), round(total), 's', len(L), 'groups', file=sys.stderr)
print(f"__ddVO.them('{n}','{'|'.join(ix)}')")
