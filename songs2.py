# PhoneLogy soundtrack v13: 22 more songs with real sampled instruments (FluidR3 GM soundfont, MIT) through FluidSynth.
# Chord progressions are written by hand; melodies are built from them with motif repetition, chord tones on strong beats
# and stepwise passing notes, then mixed like songs.py (room reverb, tape warmth, gentle compression).
# usage: python3 songs2.py out/music [name ...]
import sys, os, subprocess, random
from scipy.io import wavfile
from songs import Song, chord, voicing, fingerpick, strum, pianoarp, comp, bassline, brushes, waltz, master, SF2, SR, nn
SCALE = {'maj': [0, 2, 4, 5, 7, 9, 11], 'min': [0, 2, 3, 5, 7, 8, 10], 'dor': [0, 2, 3, 5, 7, 9, 10]}
def pad(S, ch, prog, start, bpc, vel=34):
    b = start
    for sym in prog:
        for j, n in enumerate(voicing(sym, 53, 72)): S.note(ch, n, b + j * .02, bpc * .98, vel, .4)
        b += bpc
def bossa(S, ch, bch, prog, start, bpc, vel=56):
    b = start
    for sym in prog:
        r, iv = chord(sym); r2 = r - 12 if r - 12 >= 28 else r; v = voicing(sym, 55, 71)
        for h in (0, 1.5, 3) if bpc >= 4 else (0, 1.5):
            for j, n in enumerate(v): S.note(ch, n, b + h + j * .015, .8, vel - (6 if h else 0))
        S.note(bch, r2, b, 1.4, vel + 18); S.note(bch, r2 + 7, b + 1.5, .9, vel + 10)
        if bpc >= 4: S.note(bch, r2 + 7, b + 2, 1.4, vel + 14); S.note(bch, r2, b + 3.5, .4, vel + 6)
        b += bpc
def shaker(S, start, bars, meter, vel=28):
    for bar in range(bars):
        for k in range(meter * 2): S.note(9, 70, start + bar * meter + k * .5, .2, vel + (10 if k % 2 else 0))
        S.note(9, 37, start + bar * meter + 1.5, .2, vel + 14)
# ---- melody maker ----
RH4 = {'calm': [[2, 1, 1], [1, 1, 2], [1.5, .5, 2], [3, 1]], 'walk': [[1, 1, 1, 1], [1.5, .5, 1, 1], [1, .5, .5, 2], [1, 1, 2]], 'dance': [[.5, .5, 1, 1, 1], [1, .5, .5, 1, 1], [1.5, .5, 1, 1], [.5, .5, .5, .5, 2]], 'swing': [[1.5, .5, 1, 1], [1, .5, .5, 1.5, .5], [2, 1, 1], [.5, 1, .5, 2]]}
RH3 = {'calm': [[2, 1], [3], [1, 2], [1.5, .5, 1]], 'walk': [[1, 1, 1], [2, 1], [1.5, .5, 1], [1, .5, .5, 1]], 'dance': [[1, 1, 1], [.5, .5, 1, 1], [2, 1], [1, 1, 1]], 'swing': [[2, 1], [1, 1, 1], [1.5, .5, 1], [3]]}
def make_melody(prog, key, mode, meter, bpc, feel, seed, lo=67, hi=84):
    rnd = random.Random(seed); root = nn(key + '4') % 12; sc = sorted({(root + i) % 12 for i in SCALE[mode]})
    inscale = [n for n in range(lo - 5, hi + 5) if n % 12 in sc]
    bars_per_chord = max(1, int(bpc // meter)); RH = (RH3 if meter == 3 else RH4)[feel]
    motif = [rnd.choice(RH[:3]), rnd.choice(RH)]
    out = []; prev = (lo + hi) // 2; nbars = len(prog) * bars_per_chord
    def tones(sym):
        r, iv = chord(sym); pcs = {(r + i) % 12 for i in iv[:4]}; return [n for n in range(lo, hi + 1) if n % 12 in pcs]
    for b in range(nbars):
        sym = prog[b // bars_per_chord]; ct = tones(sym); last_of_phrase = (b % 4 == 3)
        rhythm = [meter - 1, 1] if last_of_phrase and b != nbars - 1 else ([meter] if b == nbars - 1 else (motif[0] if b % 2 == 0 else motif[1]))
        arch = [2, 4, 1, -3][b % 4] + (3 if b >= nbars // 2 and b % 8 < 4 else 0)
        target = prev + arch + rnd.choice([-2, 0, 2])
        if b == nbars - 1: ct = [n for n in ct if n % 12 == chord(sym)[0] % 12] or ct
        p = min(ct, key=lambda n: abs(n - target)); first = True
        nxt_sym = prog[min(len(prog) - 1, (b + 1) // bars_per_chord)]; nt = tones(nxt_sym); goal = min(nt, key=lambda n: abs(n - p + rnd.choice([-3, 3])))
        for i, d in enumerate(rhythm):
            if last_of_phrase and i == len(rhythm) - 1 and b != nbars - 1: out.append((None, d)); continue
            if not first:
                step = 1 if goal > p else -1
                if d >= 1 and rnd.random() < .5: p = min(ct, key=lambda n: abs(n - (p + step * 3)))
                else:
                    k = min(range(len(inscale)), key=lambda j: abs(inscale[j] - p)); k = max(0, min(len(inscale) - 1, k + step)); p = inscale[k]
            p = max(lo, min(hi, p)); out.append((p, d)); first = False
        prev = p
    return out
# ---- the songs ----
G = dict  # programs: 1 accompaniment, 2 melody, 3 bass, 4 pad/second voice
SONGS2 = {
 'r13-morning-coffee': G(t=('Утренний кофе', 'Morning Coffee'), bpm=92, m=4, key='D', mode='maj', style='bossa', feel='walk', prog={1: 24, 2: 73, 3: 32}, drums='shaker',
   A=['Dmaj7', 'Bm7', 'Em7', 'A7', 'Dmaj7', 'Bm7', 'Em7', 'A7'], B=['Gmaj7', 'F#m7', 'Em7', 'A7', 'Gmaj7', 'F#m7', 'Em7', 'Dmaj7']),
 'r13-soldering-blues': G(t=('Блюз паяльника', 'Soldering Blues'), bpm=88, m=4, swing=.17, key='C', mode='dor', style='jazz', feel='swing', prog={1: 0, 2: 66, 3: 32}, drums='kit',
   A=['C7', 'F7', 'C7', 'C7', 'F7', 'F7', 'C7', 'G7'], B=['F7', 'F7', 'C7', 'A7', 'Dm7', 'G7', 'C7', 'G7']),
 'r13-sunny-window': G(t=('Солнечное окно', 'Sunny Window'), bpm=108, m=4, key='G', mode='maj', style='strum', feel='dance', prog={1: 25, 2: 22, 3: 33}, drums='kit',
   A=['G', 'D', 'Em', 'C', 'G', 'D', 'C', 'D'], B=['C', 'G', 'Am', 'Em', 'C', 'G', 'D', 'G']),
 'r13-quiet-street': G(t=('Тихая улица', 'Quiet Street'), bpm=68, m=4, key='F', mode='maj', style='ballad', feel='calm', prog={1: 0, 2: 71, 3: 32, 4: 49},
   A=['F', 'Am', 'Bb', 'C', 'F', 'Dm', 'Bb', 'C'], B=['Dm', 'Am', 'Bb', 'F', 'Gm', 'Am', 'Bb', 'C']),
 'r13-screwdriver-waltz': G(t=('Вальс отвёртки', 'Screwdriver Waltz'), bpm=150, m=3, key='D', mode='min', style='waltz', feel='dance', prog={1: 21, 2: 21, 3: 32}, drums='kit',
   A=['Dm', 'Gm', 'C', 'F', 'Bb', 'Gm', 'A7', 'Dm'], B=['F', 'C', 'Dm', 'A7', 'Bb', 'Gm', 'A7', 'Dm']),
 'r13-city-lights': G(t=('Огни города', 'City Lights'), bpm=84, m=4, swing=.12, key='Eb', mode='maj', style='lounge', feel='swing', prog={1: 4, 2: 11, 3: 32, 4: 89}, drums='kit',
   A=['Ebmaj7', 'Cm7', 'Fm7', 'Bb7', 'Ebmaj7', 'Cm7', 'Fm7', 'Bb7'], B=['Abmaj7', 'Gm7', 'Fm7', 'Bb7', 'Abmaj7', 'Gm7', 'Fm7', 'Ebmaj7']),
 'r13-old-photos': G(t=('Старые фотографии', 'Old Photos'), bpm=72, m=4, key='A', mode='min', style='harp', feel='calm', prog={1: 46, 2: 68, 3: 32, 4: 48},
   A=['Am', 'F', 'C', 'G', 'Am', 'F', 'Dm', 'E7'], B=['F', 'G', 'Em', 'Am', 'Dm', 'G', 'C', 'E7']),
 'r13-grandma-parcel': G(t=('Посылка от бабушки', 'Parcel from Grandma'), bpm=104, m=4, key='Bb', mode='maj', style='pizz', feel='dance', prog={1: 45, 2: 71, 3: 32}, drums='kit',
   A=['Bb', 'Gm', 'Eb', 'F', 'Bb', 'Gm', 'Cm7', 'F'], B=['Eb', 'F', 'Dm', 'Gm', 'Eb', 'F', 'Bb', 'Bb']),
 'r13-evening-tram': G(t=('Вечерний трамвай', 'Evening Tram'), bpm=112, m=4, swing=.16, key='G', mode='dor', style='jazz', feel='swing', prog={1: 0, 2: 59, 3: 32}, drums='kit',
   A=['Gm7', 'C7', 'Fmaj7', 'Bbmaj7', 'Ebmaj7', 'Am7', 'D7', 'Gm7'], B=['Cm7', 'F7', 'Bbmaj7', 'Ebmaj7', 'Am7', 'D7', 'Gm7', 'D7']),
 'r13-windowsill-flower': G(t=('Цветок на подоконнике', 'Windowsill Flower'), bpm=78, m=4, key='E', mode='maj', style='nylon', feel='calm', prog={1: 24, 2: 73, 3: 32},
   A=['E', 'B', 'C#m', 'A', 'E', 'B', 'A', 'B'], B=['A', 'E', 'F#m', 'C#m', 'A', 'B', 'E', 'E']),
 'r13-leaves-in-the-yard': G(t=('Листопад во дворе', 'Leaves in the Yard'), bpm=70, m=4, key='E', mode='min', style='ballad', feel='calm', prog={1: 0, 2: 42, 3: 32, 4: 48},
   A=['Em', 'C', 'G', 'D', 'Em', 'C', 'Am', 'B7'], B=['C', 'D', 'Bm', 'Em', 'Am', 'D', 'G', 'B7']),
 'r13-repair-groove': G(t=('Ремонтный грув', 'Repair Groove'), bpm=100, m=4, key='A', mode='dor', style='rhodes', feel='dance', prog={1: 4, 2: 27, 3: 33}, drums='kit',
   A=['Am7', 'D7', 'Am7', 'D7', 'Fmaj7', 'E7', 'Am7', 'E7'], B=['Dm7', 'G7', 'Cmaj7', 'Fmaj7', 'Bm7', 'E7', 'Am7', 'E7']),
 'r13-harbour-wind': G(t=('Ветер с гавани', 'Harbour Wind'), bpm=132, m=3, key='D', mode='maj', style='waltz', feel='walk', prog={1: 24, 2: 40, 3: 32}, drums='kit',
   A=['D', 'G', 'A', 'D', 'Bm', 'G', 'A', 'D'], B=['G', 'D', 'Em', 'A', 'G', 'D', 'A', 'D']),
 'r13-snowy-roofs': G(t=('Заснеженные крыши', 'Snowy Roofs'), bpm=64, m=4, key='C', mode='maj', style='ballad', feel='calm', prog={1: 0, 2: 0, 3: 32, 4: 49},
   A=['C', 'Am', 'F', 'G', 'C', 'Em', 'F', 'G'], B=['Am', 'Em', 'F', 'C', 'Dm', 'Em', 'F', 'G']),
 'r13-neighbours': G(t=('Соседи', 'Neighbours'), bpm=116, m=4, key='G', mode='maj', style='strum', feel='dance', prog={1: 25, 2: 105, 3: 33}, drums='kit',
   A=['G', 'C', 'G', 'D', 'G', 'C', 'D', 'G'], B=['Em', 'C', 'G', 'D', 'Em', 'C', 'D', 'D']),
 'r13-lamp-light': G(t=('Свет лампы', 'Lamp Light'), bpm=66, m=4, key='C', mode='maj', style='ballad', feel='calm', prog={1: 0, 2: 42, 3: 32, 4: 48},
   A=['Cmaj7', 'Am7', 'Dm7', 'G7', 'Cmaj7', 'Am7', 'Fmaj7', 'G7'], B=['Fmaj7', 'Em7', 'Dm7', 'Cmaj7', 'Fmaj7', 'Em7', 'Dm7', 'G7']),
 'r13-saturday-fair': G(t=('Субботняя ярмарка', 'Saturday Fair'), bpm=120, m=4, key='A', mode='maj', style='strum', feel='dance', prog={1: 25, 2: 21, 3: 33}, drums='kit',
   A=['A', 'D', 'E', 'A', 'F#m', 'D', 'E', 'A'], B=['D', 'A', 'E', 'F#m', 'D', 'A', 'E', 'E']),
 'r13-stars-over-roof': G(t=('Звёзды над крышей', 'Stars over the Roof'), bpm=74, m=4, key='Bb', mode='maj', style='harp', feel='calm', prog={1: 46, 2: 73, 3: 32, 4: 49},
   A=['Bbmaj7', 'Gm7', 'Ebmaj7', 'F', 'Bbmaj7', 'Dm7', 'Ebmaj7', 'F'], B=['Ebmaj7', 'F', 'Dm7', 'Gm7', 'Cm7', 'F', 'Bbmaj7', 'F']),
 'r13-late-customer': G(t=('Поздний клиент', 'Late Customer'), bpm=92, m=4, swing=.17, key='F', mode='min', style='jazz', feel='swing', prog={1: 0, 2: 65, 3: 32}, drums='kit',
   A=['Fm7', 'Bbm7', 'Eb7', 'Abmaj7', 'Dbmaj7', 'Gm7', 'C7', 'Fm7'], B=['Bbm7', 'Eb7', 'Abmaj7', 'Dbmaj7', 'Gm7', 'C7', 'Fm7', 'C7']),
 'r13-home-again': G(t=('Снова дома', 'Home Again'), bpm=82, m=4, key='G', mode='maj', style='steel', feel='walk', prog={1: 25, 2: 0, 3: 32, 4: 48},
   A=['G', 'Em', 'C', 'D', 'G', 'Bm', 'C', 'D'], B=['C', 'D', 'Em', 'G', 'C', 'D', 'G', 'G']),
 'r13-storm-outside': G(t=('Гроза и чай', 'Storm and Tea'), bpm=76, m=4, key='E', mode='min', style='piano', feel='walk', prog={1: 0, 2: 0, 3: 32, 4: 48},
   A=['Em', 'Am', 'D', 'G', 'C', 'Am', 'B7', 'Em'], B=['Am', 'D', 'G', 'C', 'Am', 'B7', 'Em', 'B7']),
 'r13-first-customer': G(t=('Первый клиент', 'First Customer'), bpm=96, m=4, key='F', mode='maj', style='bossa', feel='walk', prog={1: 24, 2: 11, 3: 32}, drums='shaker',
   A=['Fmaj7', 'Gm7', 'Am7', 'Gm7', 'Fmaj7', 'Dm7', 'Gm7', 'C7'], B=['Bbmaj7', 'C7', 'Am7', 'Dm7', 'Gm7', 'C7', 'Fmaj7', 'C7']),
}
def build2(name):
    D = SONGS2[name]; m = D['m']; bpc = 6 if m == 3 else 4; S = Song(D['bpm'], m, D.get('swing', 0), sum(map(ord, name)) % 1000)
    seed = sum(map(ord, name)); mA = make_melody(D['A'], D['key'], D['mode'], m, bpc, D['feel'], seed); mB = make_melody(D['B'], D['key'], D['mode'], m, bpc, D['feel'], seed + 7, 70, 86)
    sec = [('intro', D['A'][:4], None), ('A', D['A'], mA), ('B', D['B'], mB), ('A2', D['A'], mA), ('B', D['B'], mB), ('outro', D['A'][:2] + [D['A'][0]], None)]
    t = 0.0; st = D['style']
    for kind, prog, melo in sec:
        L = len(prog) * bpc; mid = kind not in ('intro', 'outro')
        if st == 'nylon': fingerpick(S, 1, prog, t, bpc, 60); mid and bassline(S, 3, prog, t, bpc, 64)
        if st == 'steel': fingerpick(S, 1, prog, t, bpc, 62); pad(S, 4, prog, t, bpc, 26 if mid else 18); mid and bassline(S, 3, prog, t, bpc, 62)
        if st == 'rhodes': comp(S, 1, prog, t, bpc, 56, (0, 1.5, 2.5)); bassline(S, 3, prog, t, bpc, 76)
        if st == 'piano': pianoarp(S, 1, prog, t, bpc, 52); pad(S, 4, prog, t, bpc, 24); mid and bassline(S, 3, prog, t, bpc, 56)
        if st == 'ballad': pianoarp(S, 1, prog, t, bpc, 50); pad(S, 4, prog, t, bpc, 30 if mid else 22); mid and bassline(S, 3, prog, t, bpc, 58)
        if st == 'harp': pianoarp(S, 1, prog, t, bpc, 56); pad(S, 4, prog, t, bpc, 28); mid and bassline(S, 3, prog, t, bpc, 54)
        if st == 'strum': strum(S, 1, prog, t, bpc, 64); bassline(S, 3, prog, t, bpc, 74)
        if st == 'waltz': waltz(S, 1, 3, prog, t, bpc // 3, 50)
        if st == 'pizz': comp(S, 1, prog, t, bpc, 60, (.5, 1.5, 2.5, 3.5)); bassline(S, 3, prog, t, bpc, 70)
        if st == 'jazz': comp(S, 1, prog, t, bpc, 52, tuple(sorted(S.rnd.sample([0, 1.5, 2, 2.5, 3.5], 2)))); bassline(S, 3, prog, t, bpc, 80, walk=True)
        if st == 'lounge': comp(S, 1, prog, t, bpc, 50, (0, 2.5)); pad(S, 4, prog, t, bpc, 22); bassline(S, 3, prog, t, bpc, 76, walk=True)
        if st == 'bossa': bossa(S, 1, 3, prog, t, bpc, 54)
        if D.get('drums') == 'kit' and kind != 'intro': brushes(S, t, int(L // m), m, 34, kick=st not in ('jazz', 'waltz', 'lounge'), ride=st in ('jazz', 'lounge', 'waltz'))
        if D.get('drums') == 'shaker' and kind != 'intro': shaker(S, t, int(L // m), m)
        if melo: S.melody(2, melo, t, 84 if kind != 'A2' else 78, D.get('moct', 0) if kind != 'B' else 0)
        t += L
    return S, t
if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else 'out/music'; os.makedirs(out, exist_ok=True); only = sys.argv[2:] or list(SONGS2)
    for name in only:
        D = SONGS2[name]; S, beats = build2(name); mid = f'/tmp/{name}.mid'; wav = f'/tmp/{name}.wav'
        S.midi(mid, D['prog'], drumkit=40 if D.get('drums') else None)
        subprocess.run(['fluidsynth', '-ni', '-g', '0.7', '-r', str(SR), '-F', wav, SF2, mid], check=True, capture_output=True)
        sr, x = wavfile.read(wav); y = master(x, lofi=D['style'] in ('rhodes', 'jazz', 'lounge'))
        wavfile.write(wav, SR, y); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-b:a', '112k', f'{out}/{name}.mp3'], check=True)
        os.remove(wav); print(name, round(beats * 60 / D['bpm']), 's')
