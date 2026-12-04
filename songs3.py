# PhoneLogy soundtrack v15: 24 more songs, same live-instrument pipeline as songs2.py (FluidR3 GM soundfont through FluidSynth),
# new instrument colours: cello, accordion, flute, sax, muted trumpet, clarinet, vibraphone, marimba, oboe, harmonica, banjo, celesta, kalimba, steel drums, koto.
# usage: python3 songs3.py out/music [name ...]
import sys, os, subprocess
from scipy.io import wavfile
import songs2
from songs import master, SF2, SR
G = dict
SONGS3 = {
 'r15-plug-and-play': G(t=('Подключи и играй', 'Plug and Play'), g='fun', bpm=112, m=4, key='C', mode='maj', style='pizz', feel='dance', prog={1: 45, 2: 12, 3: 32}, drums='kit',
   A=['C', 'Am', 'F', 'G', 'C', 'Am', 'Dm7', 'G7'], B=['F', 'G', 'Em', 'Am', 'F', 'G', 'C', 'C']),
 'r15-monitor-glow': G(t=('Свет монитора', 'Monitor Glow'), g='lounge', bpm=80, m=4, swing=.12, key='F', mode='maj', style='lounge', feel='swing', prog={1: 4, 2: 11, 3: 32, 4: 89}, drums='kit',
   A=['Fmaj7', 'Dm7', 'Gm7', 'C7', 'Fmaj7', 'Dm7', 'Gm7', 'C7'], B=['Bbmaj7', 'Am7', 'Gm7', 'C7', 'Bbmaj7', 'Am7', 'Gm7', 'Fmaj7']),
 'r15-cello-in-the-attic': G(t=('Виолончель на чердаке', 'Cello in the Attic'), g='strings', bpm=66, m=4, key='D', mode='min', style='ballad', feel='calm', prog={1: 0, 2: 42, 3: 32, 4: 48},
   A=['Dm', 'Bb', 'F', 'C', 'Dm', 'Gm', 'A7', 'Dm'], B=['Bb', 'C', 'Am', 'Dm', 'Gm', 'C', 'F', 'A7']),
 'r15-paris-workshop': G(t=('Мастерская в Париже', 'Paris Workshop'), g='waltz', bpm=156, m=3, key='A', mode='min', style='waltz', feel='dance', prog={1: 21, 2: 21, 3: 32}, drums='kit',
   A=['Am', 'Dm', 'E7', 'Am', 'F', 'Dm', 'E7', 'Am'], B=['C', 'G', 'Am', 'E7', 'F', 'Dm', 'E7', 'Am']),
 'r15-flute-and-rain': G(t=('Флейта и дождь', 'Flute and Rain'), g='calm', bpm=72, m=4, key='G', mode='maj', style='harp', feel='calm', prog={1: 46, 2: 73, 3: 32, 4: 49},
   A=['Gmaj7', 'Em7', 'Cmaj7', 'D', 'Gmaj7', 'Bm7', 'Cmaj7', 'D'], B=['Cmaj7', 'D', 'Bm7', 'Em7', 'Am7', 'D', 'Gmaj7', 'D']),
 'r15-midnight-sax': G(t=('Полуночный саксофон', 'Midnight Sax'), g='jazz', bpm=78, m=4, swing=.17, key='Bb', mode='dor', style='jazz', feel='swing', prog={1: 0, 2: 66, 3: 32}, drums='kit',
   A=['Bbm7', 'Eb7', 'Abmaj7', 'Dbmaj7', 'Gbmaj7', 'Cm7', 'F7', 'Bbm7'], B=['Ebm7', 'Ab7', 'Dbmaj7', 'Gbmaj7', 'Cm7', 'F7', 'Bbm7', 'F7']),
 'r15-muted-trumpet': G(t=('Труба с сурдиной', 'Muted Trumpet'), g='jazz', bpm=96, m=4, swing=.15, key='F', mode='maj', style='jazz', feel='swing', prog={1: 0, 2: 59, 3: 32}, drums='kit',
   A=['Fmaj7', 'D7', 'Gm7', 'C7', 'Am7', 'D7', 'Gm7', 'C7'], B=['Bbmaj7', 'Bbm7', 'Am7', 'D7', 'Gm7', 'C7', 'Fmaj7', 'C7']),
 'r15-clarinet-window': G(t=('Кларнет и чай', 'Clarinet and Tea'), g='calm', bpm=84, m=4, key='Eb', mode='maj', style='piano', feel='walk', prog={1: 0, 2: 71, 3: 32, 4: 48},
   A=['Eb', 'Cm', 'Ab', 'Bb', 'Eb', 'Gm', 'Ab', 'Bb'], B=['Ab', 'Bb', 'Gm', 'Cm', 'Fm', 'Bb', 'Eb', 'Bb']),
 'r15-vibraphone-dots': G(t=('Точки вибрафона', 'Vibraphone Dots'), g='lounge', bpm=100, m=4, key='D', mode='dor', style='rhodes', feel='dance', prog={1: 11, 2: 11, 3: 33}, drums='kit',
   A=['Dm7', 'G7', 'Dm7', 'G7', 'Bbmaj7', 'A7', 'Dm7', 'A7'], B=['Gm7', 'C7', 'Fmaj7', 'Bbmaj7', 'Em7', 'A7', 'Dm7', 'A7']),
 'r15-marimba-market': G(t=('Рынок маримбы', 'Marimba Market'), g='world', bpm=118, m=4, key='G', mode='maj', style='strum', feel='dance', prog={1: 25, 2: 12, 3: 33}, drums='shaker',
   A=['G', 'C', 'D', 'G', 'Em', 'C', 'D', 'G'], B=['C', 'D', 'Bm', 'Em', 'C', 'D', 'G', 'G']),
 'r15-oboe-morning': G(t=('Утро гобоя', 'Oboe Morning'), g='strings', bpm=70, m=4, key='F', mode='maj', style='ballad', feel='calm', prog={1: 0, 2: 68, 3: 32, 4: 48},
   A=['F', 'C', 'Dm', 'Bb', 'F', 'Am', 'Bb', 'C'], B=['Bb', 'C', 'Am', 'Dm', 'Gm', 'C', 'F', 'C']),
 'r15-harmonica-road': G(t=('Губная гармошка в дороге', 'Harmonica Road'), g='folk', bpm=104, m=4, key='A', mode='maj', style='strum', feel='walk', prog={1: 25, 2: 22, 3: 33}, drums='kit',
   A=['A', 'D', 'A', 'E', 'A', 'D', 'E', 'A'], B=['D', 'A', 'F#m', 'E', 'D', 'A', 'E', 'E']),
 'r15-banjo-porch': G(t=('Банджо на крыльце', 'Banjo Porch'), g='folk', bpm=124, m=4, key='G', mode='maj', style='nylon', feel='dance', prog={1: 105, 2: 105, 3: 32}, drums='kit',
   A=['G', 'G', 'C', 'G', 'G', 'Em', 'D', 'G'], B=['C', 'G', 'D', 'G', 'C', 'G', 'D', 'G']),
 'r15-celesta-lullaby': G(t=('Колыбельная челесты', 'Celesta Lullaby'), g='calm', bpm=60, m=3, key='C', mode='maj', style='waltz', feel='calm', prog={1: 8, 2: 8, 3: 32},
   A=['C', 'Am', 'F', 'G', 'C', 'Em', 'F', 'G'], B=['F', 'G', 'Em', 'Am', 'Dm', 'G', 'C', 'G']),
 'r15-kalimba-garden': G(t=('Сад калимбы', 'Kalimba Garden'), g='world', bpm=88, m=4, key='E', mode='maj', style='harp', feel='walk', prog={1: 108, 2: 108, 3: 32, 4: 49},
   A=['E', 'C#m', 'A', 'B', 'E', 'G#m', 'A', 'B'], B=['A', 'B', 'G#m', 'C#m', 'F#m', 'B', 'E', 'B']),
 'r15-steel-pan-sunset': G(t=('Закат на стил-пэне', 'Steel Pan Sunset'), g='world', bpm=106, m=4, key='F', mode='maj', style='bossa', feel='dance', prog={1: 24, 2: 114, 3: 32}, drums='shaker',
   A=['Fmaj7', 'Gm7', 'C7', 'Fmaj7', 'Dm7', 'Gm7', 'C7', 'Fmaj7'], B=['Bbmaj7', 'C7', 'Am7', 'Dm7', 'Gm7', 'C7', 'Fmaj7', 'C7']),
 'r15-koto-snow': G(t=('Кото и снег', 'Koto and Snow'), g='world', bpm=68, m=4, key='A', mode='min', style='harp', feel='calm', prog={1: 107, 2: 73, 3: 32, 4: 49},
   A=['Am', 'F', 'G', 'Em', 'Am', 'Dm', 'Em', 'Am'], B=['F', 'G', 'Em', 'Am', 'Dm', 'Em', 'F', 'E7']),
 'r15-skill-tree': G(t=('Древо мастера', 'Master Tree'), g='strings', bpm=90, m=4, key='D', mode='maj', style='piano', feel='walk', prog={1: 0, 2: 48, 3: 32, 4: 49},
   A=['D', 'A', 'Bm', 'G', 'D', 'F#m', 'G', 'A'], B=['G', 'A', 'F#m', 'Bm', 'Em', 'A', 'D', 'A']),
 'r15-browser-tabs': G(t=('Вкладки браузера', 'Browser Tabs'), g='fun', bpm=110, m=4, key='Bb', mode='maj', style='rhodes', feel='dance', prog={1: 4, 2: 12, 3: 33}, drums='kit',
   A=['Bbmaj7', 'Gm7', 'Cm7', 'F7', 'Bbmaj7', 'Gm7', 'Cm7', 'F7'], B=['Ebmaj7', 'F7', 'Dm7', 'Gm7', 'Cm7', 'F7', 'Bbmaj7', 'F7']),
 'r15-headphones-on': G(t=('Наушники надеты', 'Headphones On'), g='guitar', bpm=86, m=4, key='E', mode='min', style='nylon', feel='walk', prog={1: 24, 2: 26, 3: 32},
   A=['Em', 'C', 'G', 'D', 'Em', 'Am', 'B7', 'Em'], B=['C', 'D', 'G', 'Em', 'Am', 'D', 'G', 'B7']),
 'r15-robot-dog-walk': G(t=('Прогулка с робопсом', 'Robot Dog Walk'), g='fun', bpm=120, m=4, key='C', mode='maj', style='pizz', feel='dance', prog={1: 45, 2: 71, 3: 32}, drums='kit',
   A=['C', 'G', 'Am', 'F', 'C', 'G', 'F', 'G'], B=['F', 'C', 'Dm', 'G', 'F', 'C', 'G', 'C']),
 'r15-hologram-waltz': G(t=('Вальс голограммы', 'Hologram Waltz'), g='waltz', bpm=138, m=3, key='G', mode='maj', style='waltz', feel='walk', prog={1: 11, 2: 40, 3: 32}, drums='kit',
   A=['G', 'Em', 'C', 'D', 'G', 'Bm', 'C', 'D'], B=['C', 'D', 'Em', 'G', 'C', 'D', 'G', 'G']),
 'r15-studio-mic': G(t=('Студийный микрофон', 'Studio Mic'), g='bossa', bpm=94, m=4, key='A', mode='maj', style='bossa', feel='walk', prog={1: 24, 2: 65, 3: 32}, drums='shaker',
   A=['Amaj7', 'F#m7', 'Bm7', 'E7', 'Amaj7', 'F#m7', 'Bm7', 'E7'], B=['Dmaj7', 'C#m7', 'Bm7', 'E7', 'Dmaj7', 'C#m7', 'Bm7', 'Amaj7']),
 'r15-last-light': G(t=('Последний свет', 'Last Light'), g='guitar', bpm=74, m=4, key='D', mode='maj', style='steel', feel='calm', prog={1: 25, 2: 42, 3: 32, 4: 48},
   A=['D', 'Bm', 'G', 'A', 'D', 'F#m', 'G', 'A'], B=['G', 'A', 'Bm', 'D', 'G', 'A', 'D', 'D']),
}
if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else 'out/music'; os.makedirs(out, exist_ok=True); only = sys.argv[2:] or list(SONGS3)
    songs2.SONGS2.update(SONGS3)
    for name in only:
        D = SONGS3[name]; S, beats = songs2.build2(name); mid = f'/tmp/{name}.mid'; wav = f'/tmp/{name}.wav'
        S.midi(mid, D['prog'], drumkit=40 if D.get('drums') else None)
        subprocess.run(['fluidsynth', '-ni', '-g', '0.7', '-r', str(SR), '-F', wav, SF2, mid], check=True, capture_output=True)
        sr, x = wavfile.read(wav); y = master(x, lofi=D['style'] in ('rhodes', 'jazz', 'lounge'))
        wavfile.write(wav, SR, y); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-b:a', '96k', f'{out}/{name}.mp3'], check=True)
        os.remove(wav); print(name, round(beats * 60 / D['bpm']), 's', flush=True)
