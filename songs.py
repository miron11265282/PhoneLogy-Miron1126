# PhoneLogy soundtrack v9: composed songs (hand-written melodies and chords) rendered with real sampled
# instruments (FluidR3 GM soundfont, MIT licence) through FluidSynth, then mixed: room reverb, tape warmth, gentle compression.
# usage: python3 songs.py out_dir      needs: fluidsynth, /usr/share/sounds/sf2/FluidR3_GM.sf2, mido, numpy, scipy, ffmpeg
import sys, os, subprocess, random, numpy as np, mido
from scipy.io import wavfile
from scipy.signal import fftconvolve, lfilter
SF2 = '/usr/share/sounds/sf2/FluidR3_GM.sf2'; SR = 44100; TPB = 480
NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def nn(s):  # 'F#5' -> midi
    b = NOTE[s[0]]; i = 1
    while i < len(s) and s[i] in '#b': b += 1 if s[i] == '#' else -1; i += 1
    return b + 12 * (int(s[i:]) + 1)
Q = {'maj': [0, 4, 7], 'min': [0, 3, 7], '7': [0, 4, 7, 10], 'maj7': [0, 4, 7, 11], 'min7': [0, 3, 7, 10], 'm9': [0, 3, 7, 10, 14], '13': [0, 4, 10, 14, 21], '6': [0, 4, 7, 9],
     'add9': [0, 4, 7, 14], 'sus2': [0, 2, 7], '7b9': [0, 4, 7, 10, 13], 'dim': [0, 3, 6]}
def chord(sym):  # 'F#min7' -> (root midi in octave 3, intervals)
    r = sym[0]; i = 1
    if len(sym) > 1 and sym[1] in '#b': r += sym[1]; i = 2
    q = sym[i:] or 'maj'; q = {'m': 'min', 'm7': 'min7'}.get(q, q)
    return nn(r + '3'), Q[q]
def mel(s):
    out = []
    for bar in s.split('|'):
        for tok in bar.split():
            p, d = tok.split(':'); out.append((None if p == 'r' else nn(p), float(d)))
    return out
class Song:
    def __init__(s, bpm, meter=4, swing=0.0, seed=1):
        s.bpm, s.meter, s.swing = bpm, meter, swing; s.ev = []; s.rnd = random.Random(seed); s.prog = {}
    def note(s, ch, p, beat, dur, vel, hum=1.0):
        if p is None: return
        b = beat
        if s.swing and abs((beat * 2) % 2 - 1) < 1e-6: b += s.swing  # swung off-beats
        t = b + s.rnd.gauss(0, .012) * hum; v = max(1, min(127, int(vel + s.rnd.gauss(0, 6) * hum)))
        s.ev.append((max(0, t), ch, p, v, dur))
    def melody(s, ch, notes, start, vel=88, oct=0):
        b = start
        for p, d in notes:
            if p is not None:
                s.note(ch, p + 12 * oct, b, d * .95, vel + (6 if abs((b % s.meter)) < 1e-6 else 0) - (8 if d <= .5 else 0))
            b += d
        return b
    def midi(s, path, programs, drumkit=None):
        mf = mido.MidiFile(ticks_per_beat=TPB); tr = mido.MidiTrack(); mf.tracks.append(tr)
        tr.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(s.bpm)))
        msgs = []
        for ch, prog in programs.items():
            msgs.append((0, mido.Message('program_change', channel=ch, program=prog))); msgs.append((0, mido.Message('control_change', channel=ch, control=91, value=50)))
            msgs.append((0, mido.Message('control_change', channel=ch, control=10, value={0: 64, 1: 50, 2: 78, 3: 64, 4: 40, 5: 88}.get(ch, 64))))
        if drumkit is not None: msgs.append((0, mido.Message('control_change', channel=9, control=0, value=1))); msgs.append((0, mido.Message('program_change', channel=9, program=drumkit)))
        for t, ch, p, v, d in s.ev:
            a = int(t * TPB); msgs.append((a, mido.Message('note_on', channel=ch, note=p, velocity=v))); msgs.append((a + max(10, int(d * TPB)), mido.Message('note_off', channel=ch, note=p, velocity=0)))
        msgs.sort(key=lambda x: (x[0], x[1].type == 'note_on')); last = 0
        for a, m in msgs: m.time = a - last; last = a; tr.append(m)
        mf.save(path)
# ---- accompaniment patterns ----
def voicing(sym, low=48, top=67):
    r, iv = chord(sym); ns = [r + i for i in iv]
    while ns[0] < low: ns = [n + 12 for n in ns]
    return sorted(n if n <= top else n - 12 for n in ns)
def fingerpick(S, ch, prog, start, beats_per, vel=62):
    b = start
    for sym in prog:
        r, iv = chord(sym); bassn = r if r >= 40 else r + 12; v = voicing(sym, 52, 71); pat = [bassn, v[1 % len(v)], v[2 % len(v)], v[-1], v[2 % len(v)] + 12 if v[2 % len(v)] + 12 < 79 else v[-1], v[-1], v[2 % len(v)], v[1 % len(v)]]
        for k in range(int(beats_per * 2)): S.note(ch, pat[k % 8] if k % 4 else (bassn if k == 0 else bassn + 7), b + k * .5, 1.2, vel - (10 if k % 2 else 0))
        b += beats_per
def strum(S, ch, prog, start, beats_per, vel=70):
    pat = [(0, 'D'), (1, 'D'), (1.5, 'U'), (2.5, 'U'), (3, 'D'), (3.5, 'U')]; b = start
    for sym in prog:
        r, iv = chord(sym); v = sorted(set([r + 12] + voicing(sym, 52, 76)))
        for k in range(int(beats_per / 4) or 1):
            for off, d in pat:
                if off >= beats_per: continue
                ns = v if d == 'D' else list(reversed(v[-3:]))
                for j, n in enumerate(ns): S.note(ch, n, b + k * 4 + off + j * .025, .9, vel - (14 if d == 'U' else 0), .7)
        b += beats_per
def pianoarp(S, ch, prog, start, beats_per, vel=58):
    b = start
    for sym in prog:
        r, iv = chord(sym); v = voicing(sym, 48, 64); seq = [r - 12 if r - 12 >= 33 else r] + v + [v[0] + 12] + list(reversed(v))
        for k in range(int(beats_per * 2)): S.note(ch, seq[k % len(seq)], b + k * .5, 1.6, vel - (8 if k % 2 else 0))
        b += beats_per
def comp(S, ch, prog, start, beats_per, vel=60, hits=(0, 1.5)):
    b = start
    for sym in prog:
        v = voicing(sym, 55, 72)
        for h in hits:
            if h < beats_per:
                for j, n in enumerate(v): S.note(ch, n, b + h + j * .01, 1.4, vel)
        b += beats_per
def bassline(S, ch, prog, start, beats_per, vel=78, walk=False):
    b = start
    for i, sym in enumerate(prog):
        r, iv = chord(sym); r = r - 12 if r - 12 >= 28 else r; nxt = chord(prog[(i + 1) % len(prog)])[0]; nxt = nxt - 12 if nxt - 12 >= 28 else nxt
        if walk:
            line = [r, r + iv[1], r + 7, nxt + (1 if S.rnd.random() < .5 else -1)]
            for k in range(int(beats_per)): S.note(ch, line[k % 4], b + k, .9, vel - (6 if k % 2 else 0))
        else:
            S.note(ch, r, b, beats_per / 2 - .1, vel); S.note(ch, r + 7 if beats_per >= 4 else r, b + beats_per / 2, beats_per / 2 - .1, vel - 8)
        b += beats_per
def brushes(S, start, bars, meter=4, vel=40, kick=True, ride=False):
    for bar in range(bars):
        b = start + bar * meter
        for k in range(meter * 2):
            S.note(9, 51 if ride else 42, b + k * .5, .2, vel - (10 if k % 2 else 0) + (8 if ride and k % 2 == 0 else 0))
        for k in range(meter):
            if kick and k % 2 == 0: S.note(9, 36, b + k, .3, vel + 18)
            if k % 2 == 1: S.note(9, 38, b + k, .3, vel + 6)
        if S.rnd.random() < .3: S.note(9, 38, b + meter - .5, .2, vel - 14)
def waltz(S, ch, bch, prog, start, bars_per=2, vel=55):
    b = start
    for sym in prog:
        r, iv = chord(sym); v = voicing(sym, 55, 70); r2 = r - 12 if r - 12 >= 28 else r
        for k in range(bars_per):
            S.note(bch, r2 if k % 2 == 0 else r2 + 7, b + k * 3, 1.0, vel + 18)
            for h in (1, 2):
                for n in v: S.note(ch, n, b + k * 3 + h, .7, vel - (6 if h == 2 else 0))
        b += 3 * bars_per
# ---- the songs: (title, file, bpm, meter, swing, programs, drumkit, A prog, B prog, beats per chord, A melody, B melody, style) ----
def build(name):
    D = SONGS[name]; S = Song(D['bpm'], D['meter'], D.get('swing', 0), D['seed']); m = D['meter']; bpc = D['bpc']
    A, B = D['A'], D['B']; mA, mB = mel(D['mA']), mel(D['mB']); lenA = len(A) * bpc; lenB = len(B) * bpc
    sec = [('intro', A[:4] if len(A) >= 4 else A, None), ('A', A, mA), ('B', B, mB), ('A2', A, mA), ('B', B, mB), ('outro', A[:2] + [A[0]], None)]
    t = 0.0
    for kind, prog, melo in sec:
        st = D['style']; L = len(prog) * bpc
        if st == 'nylon': fingerpick(S, 1, prog, t, bpc, 60); (bassline(S, 3, prog, t, bpc, 66) if kind not in ('intro', 'outro') else None)
        if st == 'steel': fingerpick(S, 1, prog, t, bpc, 64); (comp(S, 4, prog, t, bpc, 34, (0,)) if kind in ('B', 'A2') else None)
        if st == 'rhodes': comp(S, 1, prog, t, bpc, 58, (0, 1.5, 3)); bassline(S, 3, prog, t, bpc, 74)
        if st == 'piano': pianoarp(S, 1, prog, t, bpc, 54); (comp(S, 4, prog, t, bpc, 30, (0,)) if kind == 'B' else None)
        if st == 'strum': strum(S, 1, prog, t, bpc, 66); bassline(S, 3, prog, t, bpc, 76)
        if st == 'waltz': waltz(S, 1, 3, prog, t, bpc // 3, 50)
        if st == 'pizz': comp(S, 1, prog, t, bpc, 62, (.5, 1.5, 2.5, 3.5)); bassline(S, 3, prog, t, bpc, 72)
        if st == 'jazz': comp(S, 1, prog, t, bpc, 54, tuple(sorted(S.rnd.sample([0, 1.5, 2, 2.5, 3.5], 2)))); bassline(S, 3, prog, t, bpc, 80, walk=True)
        if D.get('drums') and kind not in ('intro',): brushes(S, t, int(L // m), m, D.get('dv', 38), kick=st not in ('jazz', 'waltz'), ride=st in ('jazz', 'waltz'))
        if melo:
            ch = 2 if kind != 'A2' or 'alt' not in D else 5
            S.melody(ch, melo, t, D.get('mv', 86), D.get('moct', 0))
            if kind == 'B' and D.get('dbl'): S.melody(4, melo, t, 50, -1)
        t += L
    return S, t
SONGS = {
 'workshop-morning': dict(title=('Утро в мастерской', 'Workshop Morning'), bpm=84, meter=4, seed=3, style='nylon', bpc=4, drums=True, dv=30, prog={1: 24, 2: 73, 3: 32, 5: 71}, alt=1,
   A=['G', 'Em', 'C', 'D', 'G', 'Em', 'C', 'D'], B=['C', 'D', 'Bm', 'Em', 'C', 'D', 'G', 'G'],
   mA='B4:1 D5:1 G5:1.5 F#5:.5 | E5:2 D5:1 B4:1 | C5:1 E5:1 G5:1.5 E5:.5 | D5:3 r:1 | B4:1 D5:1 G5:1.5 A5:.5 | B5:2 A5:1 G5:1 | E5:1 G5:1 C5:1.5 E5:.5 | D5:4',
   mB='E5:1.5 D5:.5 C5:1 E5:1 | F#5:1.5 E5:.5 D5:2 | D5:1 F#5:1 B5:1.5 A5:.5 | G5:3 E5:1 | E5:1.5 F#5:.5 G5:1 E5:1 | F#5:1 A5:1 D5:2 | B4:1 D5:1 G5:2 | G5:4'),
 'warm-iron': dict(title=('Тёплый паяльник', 'Warm Iron'), bpm=76, meter=4, swing=.12, seed=5, style='rhodes', bpc=4, drums=True, dv=34, prog={1: 4, 2: 11, 3: 33, 4: 4}, mv=80,
   A=['Dm9', 'G13', 'Cmaj7', 'A7b9', 'Dm9', 'G13', 'Cmaj7', 'A7b9'], B=['Fmaj7', 'Em7', 'Dm9', 'G13', 'Em7', 'A7b9', 'Dm9', 'A7b9'],
   mA='A4:1.5 C5:.5 E5:1 D5:1 | B4:1 A4:.5 G4:.5 B4:2 | E5:1.5 D5:.5 C5:1 B4:1 | C#5:2 E5:1 r:1 | F5:1.5 E5:.5 D5:1 A4:1 | B4:1.5 D5:.5 F5:2 | E5:1 G5:1 E5:1 C5:1 | A4:3 r:1',
   mB='C5:.5 E5:.5 A5:1 G5:1 E5:1 | G5:1.5 E5:.5 B4:2 | D5:.5 E5:.5 F5:1 A5:1 F5:1 | G5:2 F5:1 D5:1 | E5:1 D5:1 B4:1 G4:1 | C#5:2 E5:1 G5:1 | F5:1 E5:1 D5:1 A4:1 | C#5:3 r:1'),
 'rain-outside': dict(title=('Дождь за окном', 'Rain Outside'), bpm=66, meter=4, seed=7, style='piano', bpc=4, prog={1: 0, 2: 0, 4: 48, 5: 42}, alt=1, mv=78,
   A=['Am', 'F', 'C', 'G', 'Am', 'F', 'C', 'G'], B=['F', 'G', 'Em', 'Am', 'F', 'G', 'C', 'E'],
   mA='E5:1 A5:1 G5:1 E5:1 | F5:2 C5:2 | E5:1 G5:1 C6:1 B5:1 | B5:2 G5:2 | A5:1 B5:1 C6:1 E5:1 | F5:1 A5:1 C5:2 | G5:1 E5:1 C5:1 E5:1 | D5:4',
   mB='C6:1.5 B5:.5 A5:2 | B5:1.5 A5:.5 G5:2 | G5:1 E5:1 B5:1 G5:1 | A5:3 E5:1 | C6:1 B5:1 A5:1 F5:1 | D6:1.5 C6:.5 B5:2 | C6:1 G5:1 E5:1 C5:1 | B4:2 G#4:2'),
 'friday-evening': dict(title=('Пятничный вечер', 'Friday Evening'), bpm=112, meter=4, seed=9, style='strum', bpc=4, drums=True, dv=44, prog={1: 25, 2: 22, 3: 33, 4: 25}, mv=84,
   A=['D', 'A', 'Bm', 'G', 'D', 'A', 'Bm', 'G'], B=['G', 'A', 'F#m', 'Bm', 'G', 'A', 'D', 'D'],
   mA='F#5:1 F#5:.5 E5:.5 D5:1 E5:1 | C#5:1 E5:1 A5:2 | B5:1 A5:.5 F#5:.5 D5:1 F#5:1 | G5:1 F#5:1 E5:2 | F#5:1 F#5:.5 E5:.5 D5:1 A5:1 | A5:1 G5:.5 E5:.5 C#5:2 | B4:1 D5:1 F#5:1 B5:1 | A5:2 G5:2',
   mB='B5:1.5 A5:.5 G5:1 D5:1 | C#5:1 E5:1 A5:2 | A5:1.5 F#5:.5 C#5:1 F#5:1 | D5:2 B4:2 | G5:1 F#5:1 E5:1 D5:1 | E5:1 F#5:1 G5:1 A5:1 | F#5:2 D5:2 | D5:4'),
 'last-bus': dict(title=('Последний автобус', 'Last Bus'), bpm=138, meter=3, seed=11, style='waltz', bpc=6, drums=True, dv=28, prog={1: 0, 2: 11, 3: 32}, mv=84,
   A=['Fmaj7', 'Dm7', 'Gm7', 'C7', 'Fmaj7', 'Dm7', 'Gm7', 'C7'], B=['Bbmaj7', 'Am7', 'Gm7', 'C7', 'Bbmaj7', 'Am7', 'Gm7', 'C7'],
   mA='A5:2 G5:1 | F5:3 | D5:2 E5:1 | F5:3 | Bb5:2 A5:1 | G5:2 F5:1 | E5:2 D5:1 | C5:3 | A5:2 G5:1 | F5:2 A5:1 | C6:2 Bb5:1 | A5:3 | G5:2 Bb5:1 | D6:2 C6:1 | Bb5:2 E5:1 | F5:3',
   mB='D6:2 C6:1 | Bb5:3 | C6:2 A5:1 | G5:3 | Bb5:2 A5:1 | G5:2 F5:1 | E5:2 G5:1 | C6:3 | D6:2 C6:1 | Bb5:2 D5:1 | C6:2 A5:1 | E5:3 | G5:1 A5:1 Bb5:1 | D6:2 C6:1 | A5:2 G5:1 | F5:3'),
 'cat-on-boards': dict(title=('Кот на стопке плат', 'Cat on the Boards'), bpm=100, meter=4, seed=13, style='pizz', bpc=4, drums=True, dv=30, prog={1: 45, 2: 71, 3: 32, 5: 72}, alt=1, mv=84,
   A=['C', 'Am', 'F', 'G', 'C', 'Am', 'F', 'G'], B=['F', 'G', 'Em', 'Am', 'Dmin7', 'G', 'C', 'C'],
   mA='G4:.5 C5:.5 E5:.5 G5:.5 E5:1 C5:1 | A4:.5 C5:.5 E5:.5 A5:.5 G5:2 | F5:.5 E5:.5 D5:.5 C5:.5 A4:1 C5:1 | B4:1 D5:.5 F5:.5 G5:2 | G4:.5 C5:.5 E5:.5 G5:.5 C6:1 G5:1 | A5:.5 G5:.5 E5:.5 C5:.5 E5:2 | F5:1 A5:1 G5:.5 F5:.5 E5:.5 D5:.5 | C5:3 r:1',
   mB='A5:1 G5:.5 F5:.5 C5:2 | B4:.5 D5:.5 G5:1 F5:1 D5:1 | E5:1 G5:1 B5:1 G5:1 | A5:2 E5:2 | F5:1 E5:.5 D5:.5 A4:1 D5:1 | G5:1 F5:1 D5:1 B4:1 | C5:.5 E5:.5 G5:.5 C6:.5 G5:1 E5:1 | C5:4'),
 'old-radio': dict(title=('Старое радио', 'Old Radio'), bpm=120, meter=4, swing=.17, seed=17, style='jazz', bpc=4, drums=True, dv=34, prog={1: 0, 2: 0, 3: 32}, mv=82, moct=0,
   A=['Cmin7', 'F7', 'Bbmaj7', 'Gmin7', 'Cmin7', 'F7', 'Bb6', 'Bb6'], B=['Ebmaj7', 'Ab7', 'Dmin7', 'G7', 'Cmin7', 'F7', 'Bb6', 'F7'],
   mA='G5:1 F5:.5 Eb5:.5 D5:1 C5:1 | A4:1.5 C5:.5 Eb5:2 | D5:1 F5:1 Bb5:1 A5:1 | G5:3 r:1 | G5:1 Bb5:.5 G5:.5 Eb5:1 C5:1 | F5:1 Eb5:1 C5:1 A4:1 | Bb4:2 D5:1 F5:1 | Bb5:4',
   mB='G5:1.5 F5:.5 Eb5:1 Bb4:1 | C5:1 Eb5:1 Gb5:2 | F5:1.5 E5:.5 D5:1 A4:1 | B4:2 D5:1 F5:1 | Eb5:1 G5:1 Bb5:1 G5:1 | A5:1 F5:1 Eb5:1 C5:1 | D5:2 Bb4:2 | C5:3 r:1'),
 'way-home': dict(title=('Дорога домой', 'The Way Home'), bpm=72, meter=4, seed=19, style='steel', bpc=4, prog={1: 25, 2: 40, 4: 48, 5: 73}, alt=1, mv=80,
   A=['E', 'C#m', 'A', 'B', 'E', 'C#m', 'A', 'B'], B=['A', 'B', 'G#m', 'C#m', 'A', 'B', 'E', 'E'],
   mA='B4:1 E5:1 G#5:1.5 F#5:.5 | E5:2 C#5:2 | C#5:1 E5:1 A5:1.5 G#5:.5 | F#5:3 r:1 | G#5:1 B5:1 G#5:1 E5:1 | C#5:1.5 E5:.5 G#5:2 | A5:1 G#5:1 F#5:1 E5:1 | D#5:4',
   mB='C#6:1.5 B5:.5 A5:2 | B5:1.5 A5:.5 F#5:2 | G#5:1 B5:1 D#6:1 B5:1 | C#6:3 G#5:1 | A5:1 C#6:1 E6:1.5 C#6:.5 | B5:2 F#5:2 | G#5:1 E5:1 B4:1 E5:1 | E5:4'),
 'short-break': dict(title=('Чайный перерыв', 'Tea Break'), bpm=80, meter=4, swing=.12, seed=23, style='rhodes', bpc=4, drums=True, dv=30, prog={1: 4, 2: 73, 3: 33, 4: 4}, mv=78,
   A=['Fmaj7', 'Dm7', 'Gm7', 'C7', 'Fmaj7', 'Dm7', 'Gm7', 'C7'], B=['Bbmaj7', 'Am7', 'Dm7', 'G7', 'Gm7', 'C7', 'Fmaj7', 'C7'],
   mA='A4:1 C5:1 E5:1.5 D5:.5 | C5:1 A4:1 F4:2 | Bb4:1 D5:1 F5:1.5 E5:.5 | E5:3 r:1 | A4:1 C5:1 F5:1.5 E5:.5 | D5:1 C5:1 A4:2 | G4:1 Bb4:1 D5:1 C5:1 | C5:4',
   mB='D5:1.5 C5:.5 Bb4:1 F5:1 | E5:2 C5:2 | F5:1 A5:1 G5:1 F5:1 | B4:2 D5:2 | D5:1 F5:1 Bb5:1.5 A5:.5 | G5:1 E5:1 C5:2 | A4:1 C5:1 F5:1 E5:1 | G5:3 r:1'),
 'first-snow': dict(title=('Первый снег', 'First Snow'), bpm=70, meter=4, seed=29, style='piano', bpc=4, prog={1: 0, 2: 10, 4: 48, 5: 40}, alt=1, mv=76,
   A=['D', 'Bm', 'G', 'A', 'D', 'Bm', 'G', 'A'], B=['G', 'A', 'F#m', 'Bm', 'Em', 'A', 'D', 'D'],
   mA='F#5:1 A5:1 D6:1.5 C#6:.5 | B5:2 F#5:2 | G5:1 B5:1 D6:1 B5:1 | A5:3 r:1 | F#5:1 A5:1 D6:1.5 E6:.5 | F#6:2 D6:2 | B5:1 G5:1 E5:1 G5:1 | A5:4',
   mB='B5:1.5 A5:.5 G5:2 | C#6:1.5 B5:.5 A5:2 | A5:1 C#6:1 F#6:1 E6:1 | D6:3 B5:1 | G5:1 B5:1 E6:1 D6:1 | C#6:1 E6:1 A5:2 | F#5:1 A5:1 D6:2 | D6:4'),
 'market-day': dict(title=('Базарный день', 'Market Day'), bpm=104, meter=4, seed=31, style='strum', bpc=4, drums=True, dv=42, prog={1: 25, 2: 21, 3: 33, 4: 25}, mv=82,
   A=['G', 'C', 'D', 'G', 'Em', 'C', 'D', 'G'], B=['C', 'G', 'D', 'Em', 'C', 'G', 'A', 'D'],
   mA='D5:1 G5:1 B5:1 G5:1 | E5:1 G5:1 C6:2 | A5:1 F#5:1 D5:1 F#5:1 | G5:3 r:1 | B5:1 G5:1 E5:1 G5:1 | C6:1 B5:1 A5:1 G5:1 | F#5:1 A5:1 D6:1 C6:1 | B5:4',
   mB='C6:1.5 B5:.5 A5:1 G5:1 | B5:1.5 A5:.5 G5:2 | A5:1 B5:1 C6:1 A5:1 | B5:2 G5:2 | E5:1 G5:1 C6:1 E5:1 | D5:1 G5:1 B5:2 | C#6:1 B5:1 A5:1 G5:1 | F#5:3 r:1'),
 'night-shift': dict(title=('Ночная смена', 'Night Shift'), bpm=96, meter=4, swing=.16, seed=37, style='jazz', bpc=4, drums=True, dv=32, prog={1: 0, 2: 66, 3: 32}, mv=80,
   A=['Am7', 'D7', 'Gmaj7', 'Cmaj7', 'Fmaj7', 'E7', 'Am7', 'E7'], B=['Dm7', 'G7', 'Cmaj7', 'Fmaj7', 'Bm7', 'E7', 'Am7', 'E7'],
   mA='E5:1 C5:.5 A4:.5 C5:1 E5:1 | F#5:1.5 D5:.5 A4:2 | B4:1 D5:1 F#5:1 A5:1 | G5:3 r:1 | A5:1 G5:.5 E5:.5 C5:1 A4:1 | G#4:1.5 B4:.5 D5:2 | C5:1 E5:1 A5:1 G5:1 | E5:3 r:1',
   mB='F5:1 A5:1 C6:1 A5:1 | B5:1.5 G5:.5 F5:2 | E5:1 G5:1 B5:1 G5:1 | A5:2 F5:2 | D5:1 F#5:1 A5:1 F#5:1 | G#5:1.5 E5:.5 B4:2 | C5:1 E5:1 A5:1 C6:1 | B5:3 r:1'),
}
def room(n, sec=1.8):
    t = np.arange(int(sec * SR)) / SR; ir = np.random.default_rng(1).standard_normal(len(t)) * np.exp(-t * 3.6)
    ir = lfilter([.3], [1, -.7], ir); ir[0] = 1; return ir / np.abs(ir).sum() * 3
def master(x, lofi=False):
    x = x.astype(np.float64) / 32768
    if lofi:  # tape: soft low-pass + wow + quiet vinyl crackle
        a = np.exp(-2 * np.pi * 7000 / SR); x = lfilter([1 - a], [1, -a], x, axis=0)
        cr = (np.random.default_rng(3).random(x.shape[0]) < .0006) * np.random.default_rng(4).standard_normal(x.shape[0]) * .05; x += cr[:, None]
    ir = room(SR); wet = np.stack([fftconvolve(x[:, c], ir)[:x.shape[0]] for c in range(2)], 1); x = x * .86 + wet * .16
    x = np.tanh(x * 1.6) / np.tanh(1.6)  # warmth
    pk = np.max(np.abs(x)) or 1; x = x / pk * .89
    fade = int(3 * SR); x[-fade:] *= np.linspace(1, 0, fade)[:, None]; x[:int(.05 * SR)] *= np.linspace(0, 1, int(.05 * SR))[:, None]
    return (x * 32767).astype(np.int16)
if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else 'out/music'; os.makedirs(out, exist_ok=True); only = sys.argv[2:] or list(SONGS)
    for name in only:
        D = SONGS[name]; S, beats = build(name); mid = f'/tmp/{name}.mid'; wav = f'/tmp/{name}.wav'
        S.midi(mid, D['prog'], drumkit=40 if D.get('drums') else None)
        subprocess.run(['fluidsynth', '-ni', '-g', '0.7', '-r', str(SR), '-F', wav, SF2, mid], check=True, capture_output=True)
        sr, x = wavfile.read(wav); y = master(x, lofi=D['style'] in ('rhodes', 'jazz'))
        wavfile.write(wav, SR, y); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-b:a', '128k', f'{out}/{name}.mp3'], check=True)
        print(name, round(beats * 60 / D['bpm']), 's')
