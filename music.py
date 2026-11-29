import numpy as np, subprocess, sys, os
from scipy.signal import fftconvolve, lfilter
SR = 44100
rng = np.random.default_rng(7)

def note_f(n):  # midi -> Hz
    return 440.0 * 2 ** ((n - 69) / 12)

def env(n, a=.005, r=.05, sus=1.0):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4))
    rel = np.clip((n / SR - t) / max(r, 1e-4), 0, 1)
    return e * rel * sus

def lp(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    return lfilter([1 - a], [1, -a], x)

def hp(x, cutoff):
    return x - lp(x, cutoff)

def piano(f, dur, vel=.5, bright=1.0):
    n = int((dur + 1.2) * SR); t = np.arange(n) / SR; out = np.zeros(n)
    B = .0003
    for k in range(1, 10):
        fk = f * k * np.sqrt(1 + B * k * k)
        if fk > 12000: break
        amp = (1 / k ** 1.35) * (bright if k > 3 else 1)
        dec = np.exp(-t * (1.2 + .5 * k) * (1 + f / 900))
        out += amp * np.sin(2 * np.pi * fk * t + rng.random() * 6) * dec
    damp = np.where(t > dur, np.exp(-(t - dur) * 9), 1)
    out *= damp * np.minimum(1, t / .004)
    hammer = rng.standard_normal(n) * np.exp(-t * 90) * .05
    return (out + lp(hammer, 2500)) * vel * .35

def epiano(f, dur, vel=.5):
    n = int((dur + .8) * SR); t = np.arange(n) / SR
    I = 1.6 * np.exp(-t * 4)
    out = np.sin(2 * np.pi * f * t + I * np.sin(2 * np.pi * f * t)) * np.exp(-t * 1.4)
    out += .25 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 3)
    out *= np.where(t > dur, np.exp(-(t - dur) * 7), 1) * np.minimum(1, t / .003)
    trem = 1 + .15 * np.sin(2 * np.pi * 4.5 * t)
    return out * trem * vel * .3

def pad(freqs, dur, vel=.2, cutoff=1400):
    n = int((dur + .6) * SR); t = np.arange(n) / SR; out = np.zeros(n)
    for f in freqs:
        for d in (-.12, 0, .11):
            ph = rng.random()
            out += 2 * ((f * (1 + d / 100) * t + ph) % 1) - 1
    out = lp(lp(out, cutoff), cutoff)
    e = np.minimum(1, t / .5) * np.where(t > dur, np.exp(-(t - dur) * 4), 1)
    return out * e * vel / (len(freqs) * 3) * 1.6

def bass(f, dur, vel=.5):
    n = int((dur + .2) * SR); t = np.arange(n) / SR
    out = np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2 * f * t)
    out = np.tanh(out * 1.4)
    e = np.minimum(1, t / .01) * np.exp(-t * .8) * np.where(t > dur, np.exp(-(t - dur) * 30), 1)
    return out * e * vel * .45

def pluck(f, dur, vel=.4):
    n = int((dur + .5) * SR); t = np.arange(n) / SR
    saw = 2 * ((f * t) % 1) - 1
    out = lp(saw * np.exp(-t * 5), 3000) * np.exp(-t * 3)
    return out * vel * .3

def kick(vel=.8):
    n = int(.4 * SR); t = np.arange(n) / SR
    f = 45 + 90 * np.exp(-t * 30)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 9) * vel

def snare(vel=.5, brush=False):
    n = int(.3 * SR); t = np.arange(n) / SR
    nz = rng.standard_normal(n)
    if brush:
        return lp(hp(nz, 900), 5000) * np.exp(-t * 16) * vel * .13
    return (hp(nz, 1200) * np.exp(-t * 18) * .6 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25) * .5) * vel

def hat(vel=.25, open_=False):
    n = int(.25 * SR); t = np.arange(n) / SR
    return hp(rng.standard_normal(n), 7000) * np.exp(-t * (12 if open_ else 45)) * vel

def reverb(x, sec=2.2, mix=.25):
    n = int(sec * SR); t = np.arange(n) / SR
    ir = rng.standard_normal(n) * np.exp(-t * 3.2 / sec * 2)
    ir = lp(ir, 5000); ir /= np.sqrt(np.sum(ir ** 2))
    wet = fftconvolve(x, ir)[:len(x)]
    return x * (1 - mix) + wet * mix * 1.2

class Track:
    def __init__(self, seconds):
        self.buf = np.zeros(int((seconds + 4) * SR))
        self.rv = np.zeros_like(self.buf)
    def add(self, sig, at, wet=True, gain=1.0):
        i = int(at * SR); j = min(len(self.buf), i + len(sig))
        if i >= len(self.buf): return
        (self.rv if wet else self.buf)[i:j] += sig[:j - i] * gain
    def mix(self, rv_sec=2.4, rv_mix=.3):
        out = self.buf + reverb(self.rv, rv_sec, rv_mix)
        out = out / (np.max(np.abs(out)) + 1e-9) * .9
        fade = int(3 * SR); out[-fade:] *= np.linspace(1, 0, fade); out[:2000] *= np.linspace(0, 1, 2000)
        return out

def chord_notes(root, kind):
    iv = {'maj': [0, 4, 7], 'min': [0, 3, 7], 'maj7': [0, 4, 7, 11], 'min7': [0, 3, 7, 10], 'dom7': [0, 4, 7, 10], 'add9': [0, 4, 7, 14], 'min9': [0, 3, 7, 10, 14], 'sus2': [0, 2, 7]}[kind]
    return [root + i for i in iv]

def melody_line(prog, bars_per_chord, beats, scale, seed, density=.6, octave=72):
    r = np.random.default_rng(seed)
    motif = []
    for b in range(4):
        pos = 0.0; m = []
        while pos < beats:
            d = r.choice([.5, 1, 1, 1.5, 2]) if r.random() > density else r.choice([.5, .5, 1])
            d = min(d, beats - pos)
            if r.random() < .82: m.append((pos, d, int(r.integers(-2, 3))))
            pos += d
        motif.append(m)
    return motif

def snap_to(note, chord, scale_pc, prefer_chord):
    pcs = [c % 12 for c in chord] if prefer_chord else scale_pc
    best = min(range(note - 6, note + 7), key=lambda n: (abs(n - note) if n % 12 in pcs else 99))
    return best

def render(name, bpm, prog, scale_pc, style, seconds, seed, key_oct=60, swing=0.0, meter=4):
    beat = 60 / bpm; bar = beat * meter
    T = Track(seconds); r = np.random.default_rng(seed)
    nbars = int(seconds / bar)
    motifs = melody_line(prog, 1, meter, scale_pc, seed)
    form = [0, 0, 1, 0, 2, 2, 3, 1]
    for b in range(nbars):
        root, kind = prog[b % len(prog)]
        ch = chord_notes(key_oct + root, kind)
        t0 = b * bar
        section = (b // 8) % 4  # 0 intro-ish, builds
        intensity = [0.5, 1, 1, .8][section] if b < nbars - 4 else .4
        # --- harmony
        if style in ('ballad', 'rain', 'bus'):
            if style == 'rain':
                for i in range(meter * 2):
                    n = ch[(i * 2) % len(ch)] + (12 if i % 4 == 3 else 0)
                    T.add(piano(note_f(n), beat * .9, .32 + .05 * r.random()), t0 + i * beat / 2)
            elif style == 'bus':  # 6/8 arpeggio + tremolo pad
                for i in range(6):
                    n = [ch[0], ch[1], ch[2], ch[0] + 12, ch[2], ch[1]][i]
                    T.add(piano(note_f(n), beat * .9, .3), t0 + i * beat)
                T.add(pad([note_f(c) for c in ch], bar, .12 * intensity, 900) * (1 + .3 * np.sin(np.linspace(0, bar * 6 * 2 * np.pi, int((bar + .6) * SR)))), t0)
            else:
                for i, off in enumerate([0, 1.5, 2, 3] if meter == 4 else [0]):
                    for c in ch: T.add(piano(note_f(c), beat * 1.4, .22), t0 + off * beat + .008 * ch.index(c))
            T.add(bass(note_f(key_oct - 24 + root), bar * .95, .55), t0, wet=False)
            if style != 'bus': T.add(pad([note_f(c) for c in ch], bar, .09 * intensity, 1100), t0)
        if style == 'lofi':
            for c in ch: T.add(epiano(note_f(c), beat * 1.8, .3), t0 + .02 * ch.index(c))
            for c in ch[:3]: T.add(epiano(note_f(c + 12), beat * .5, .12), t0 + beat * 2.5 + swing)
            T.add(bass(note_f(key_oct - 24 + root), beat * 1.5, .6), t0, wet=False)
            T.add(bass(note_f(key_oct - 24 + root + 7), beat * .8, .45), t0 + beat * 2.5 + swing, wet=False)
        if style == 'synth':
            T.add(pad([note_f(c) for c in ch], bar, .22 * intensity, 1800 + 1200 * intensity), t0)
            for i in range(8):
                T.add(bass(note_f(key_oct - 24 + root + (12 if i % 2 else 0)), beat * .4, .55), t0 + i * beat / 2, wet=False)
            for i in range(16):
                T.add(pluck(note_f(ch[i % len(ch)] + 12), beat * .2, .25 * intensity), t0 + i * beat / 4)
        # --- drums
        if style == 'synth' and b >= 2:
            for i in range(4): T.add(kick(.8), t0 + i * beat, wet=False)
            for i in (1, 3): T.add(snare(.45), t0 + i * beat)
            for i in range(8): T.add(hat(.18, i % 2 == 1), t0 + i * beat / 2, wet=False)
        if style == 'lofi' and b >= 1:
            T.add(kick(.6), t0, wet=False); T.add(kick(.45), t0 + beat * 2.5 + swing, wet=False)
            for i in (1, 3): T.add(snare(.35), t0 + i * beat + .01)
            for i in range(8): T.add(hat(.1), t0 + i * beat / 2 + (swing if i % 2 else 0), wet=False)
        if style == 'ballad' and b >= 4 and intensity > .6:
            T.add(kick(.45), t0, wet=False); T.add(kick(.3), t0 + beat * 2.5, wet=False)
            for i in (1, 3): T.add(snare(.4, brush=True), t0 + i * beat)
        if style == 'bus' and b >= 4:
            T.add(kick(.35), t0, wet=False); T.add(snare(.35, brush=True), t0 + beat * 3)
        # --- melody
        if b >= 2 and b < nbars - 2:
            mot = motifs[form[(b // 2) % len(form)] % 4]
            base = key_oct + 12 + root
            last = base
            for (pos, d, step) in mot:
                n = snap_to(last + step * 2, ch, scale_pc, pos % 1 == 0)
                n = int(np.clip(n, key_oct + 8, key_oct + 24)); last = n
                tt = t0 + pos * beat + (swing if pos % 1 else 0)
                if style == 'synth': T.add(pluck(note_f(n), d * beat * .9, .38) + epiano(note_f(n), d * beat * .8, .2)[:int((d * beat * .9 + .5) * SR)].__array__() if False else pluck(note_f(n), d * beat * .9, .4), tt)
                elif style == 'lofi': T.add(epiano(note_f(n), d * beat, .26), tt)
                else: T.add(piano(note_f(n), d * beat, .42, 1.2), tt)
    out = T.mix(2.8 if style in ('rain', 'bus') else 2.2, .34 if style != 'synth' else .22)
    if style == 'lofi':  # vinyl crackle + gentle lowpass
        crack = (rng.random(len(out)) > .9993) * rng.standard_normal(len(out)) * .25
        out = lp(out, 5200) + lp(crack, 3000) + rng.standard_normal(len(out)) * .004
    if style == 'rain':
        rain = lp(hp(rng.standard_normal(len(out)), 800), 5000) * .025
        out = out + rain
    out = out / np.max(np.abs(out)) * .89
    st = np.stack([out, np.concatenate([np.zeros(240), out[:-240]])], 1)
    pcm = (st * 32767).astype(np.int16)
    os.makedirs('out/music', exist_ok=True)
    p = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-b:a', '128k',
                        '-metadata', f'title={name}', '-metadata', 'artist=PhoneLogy Studio', '-metadata', 'copyright=CC0 1.0', f'out/music/{name}.mp3'], input=pcm.tobytes())
    print(name, len(out) / SR, 's')

C_MAJ = [0, 2, 4, 5, 7, 9, 11]
A_MIN = [9, 11, 0, 2, 4, 5, 7]
which = sys.argv[1:] or ['kitchen-light', 'velvet-static', 'rain-window', 'neon-heartbeat', 'last-bus']
if 'kitchen-light' in which:
    render('kitchen-light', 74, [(0, 'add9'), (7, 'maj'), (9, 'min7'), (5, 'maj7')], C_MAJ, 'ballad', 120, 11)
if 'velvet-static' in which:
    render('velvet-static', 78, [(2, 'min9'), (7, 'dom7'), (0, 'maj7'), (9, 'min7')], C_MAJ, 'lofi', 115, 23, key_oct=60, swing=.06)
if 'rain-window' in which:
    render('rain-window', 66, [(9, 'min'), (5, 'maj7'), (0, 'add9'), (7, 'sus2')], A_MIN, 'rain', 120, 31, key_oct=57)
if 'neon-heartbeat' in which:
    render('neon-heartbeat', 112, [(9, 'min'), (5, 'maj'), (0, 'maj'), (7, 'maj')], A_MIN, 'synth', 110, 47, key_oct=57)
if 'last-bus' in which:
    render('last-bus', 132, [(3, 'maj'), (10, 'maj'), (0, 'min'), (8, 'maj7')], [3, 5, 7, 8, 10, 0, 2], 'bus', 120, 59, key_oct=58, meter=6)
if 'solder-smoke' in which:
    render('solder-smoke', 84, [(2, 'min7'), (7, 'dom7'), (0, 'maj7'), (5, 'maj7')], C_MAJ, 'lofi', 115, 71, key_oct=60, swing=.05)
if 'morning-shift' in which:
    render('morning-shift', 96, [(0, 'maj'), (9, 'min7'), (5, 'add9'), (7, 'maj')], C_MAJ, 'ballad', 110, 83)
if 'night-market' in which:
    render('night-market', 104, [(9, 'min'), (7, 'maj'), (5, 'maj7'), (4, 'min')], A_MIN, 'synth', 110, 97, key_oct=57)
