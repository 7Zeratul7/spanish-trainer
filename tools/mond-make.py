"""Mondbewegingen voor de videoverhalen: per opname hoe luid elk stukje van 40 ms is (0 = stil … 9 = luid).
De app (js/verhaal.js) opent de mond van het personage precies zo ver als het geluid op dat moment, in plaats van
steeds hetzelfde klapperen. Draait vanzelf in de workflow «Stemmen maken» (na tools/tts-make.py). Met de hand:
    node tools/tts-texts.js > texts.json && python tools/mond-make.py texts.json
Schrijft content/mond-vv.js (S.MOND[sleutel] = '0012578…'). Alleen opnames uit de naamruimte 'vv'."""
import json, os, subprocess, sys

import numpy as np

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
RATE, STEP = 8000, 320  # 8 kHz, 40 ms per stap (25 per seconde)


def envelope(path):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-ac', '1', '-ar', str(RATE), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
    n = len(x) // STEP
    if not n:
        return ''
    rms = np.sqrt((x[:n * STEP].reshape(n, STEP) ** 2).mean(axis=1))
    top = np.percentile(rms, 95) or 1
    floor = top * .12  # zachter dan dit = mond dicht (ademhaling, ruis)
    v = np.clip((rms - floor) / (top - floor), 0, 1)
    v = np.convolve(v, [.25, .5, .25], mode='same')  # iets zachter, anders flikkert de mond
    return ''.join(str(int(round(a * 9))) for a in v).rstrip('0')


def main():
    items = [i for i in json.load(open(sys.argv[1], encoding='utf8')) if i.get('ns') == 'vv']
    out = {}
    for i in items:
        p = os.path.join(ROOT, 'audio', i['k'] + '.mp3')
        if os.path.exists(p):
            out[i['k']] = envelope(p)
    body = ',\n'.join(f'{json.dumps(k)}:"{v}"' for k, v in sorted(out.items()))
    with open(os.path.join(ROOT, 'content', 'mond-vv.js'), 'w', encoding='utf8') as fh:
        fh.write('/* Gemaakt door tools/mond-make.py: hoe ver de mond open is per 40 ms van elke opname van de videoverhalen (0–9).\n'
                 '   Niet met de hand aanpassen; opnieuw maken na nieuwe verhalen. */\n'
                 'window.SPT = window.SPT || {};\nwindow.SPT.MOND = {\n' + body + '\n};\n')
    print(f'{len(out)} van {len(items)} opnames', flush=True)


main()
