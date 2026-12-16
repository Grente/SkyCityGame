"""Render the instrumental theme used on the island. No sample library required.

Optional authoring step, requires numpy, scipy and ffmpeg with libmp3lame.
The game and the production build use the pre-rendered audio in public/music.
"""
from pathlib import Path
import subprocess

import numpy as np
from scipy import signal


RATE = 32000
BEAT = 60 / 84
BARS = 32
LENGTH = round(BARS * 4 * BEAT * RATE)
rng = np.random.default_rng(879)
mix = np.zeros((LENGTH, 2), dtype=np.float32)
root = Path(__file__).resolve().parents[1]
out = root / 'public/music/sky-theme.mp3'


def pitch(note):
    return 12 * (int(note[-1]) + 1) + 'C D EF G A B'.index(note[0]) + ('#' in note)


def frequency(midi):
    return 440 * 2 ** ((midi - 69) / 12)


def time(beat):
    # Small tempo changes at phrase endings. Beat zero follows the pickup.
    return (beat + 1.6 + .058 * np.sin(beat * np.pi / 8)
            + .032 * np.sin(beat * np.pi / 2)) * BEAT


def place(wave, start, pan, gain):
    stereo = np.sqrt([1 - pan, 1 + pan]) * gain
    ix = round((start + rng.normal(0, .007)) * RATE) % LENGTH
    n = min(len(wave), LENGTH - ix)
    mix[ix:ix + n] += wave[:n, None] * stereo
    mix[:len(wave) - n] += wave[n:, None] * stereo


def piano(note, beat, length, level):
    """Felt hammer, two slightly detuned strings and a damped release."""
    key = pitch(note)
    f = frequency(key)
    hold = time(beat + length) - time(beat)
    t = np.arange(round((hold + 1.05) * RATE)) / RATE
    y = np.zeros_like(t)
    stretch = .00018 + max(0, key - 66) * .000028
    for i, power in enumerate((1, .47, .24, .09, .082, .029, .036, .019, .012), 1):
        harmonic = i * f * np.sqrt(1 + stretch * (i*i - 1))
        if harmonic > 10500:
            break
        phase = 2 * np.pi * harmonic * t + rng.uniform(-.35, .35)
        damping = (.52 + f / 660) * (1 + .29 * (i - 1))
        tone = .60 * np.sin(phase) + .4 * np.sin(phase * 1.00115)
        y += power * tone * np.exp(-damping * t) * (.79 + .21 * np.exp(-12*t))
    knock = signal.sosfilt(signal.butter(2, 1650, fs=RATE, output='sos'),
                           rng.normal(0, .065, len(t)))
    y += knock * np.exp(-t * 35)
    y *= (1 - np.exp(-t / .004)) * np.exp(-np.maximum(0, t - hold) * 8)
    place(y, time(beat), np.clip((key - 65) / 55, -.52, .42), level * rng.uniform(.95, 1.04))


def strings(note, beat, length, level):
    """Ribbon of bowed notes with independent tuning, bow and vibrato."""
    f = frequency(pitch(note))
    hold = time(beat + length) - time(beat)
    t = np.arange(round((hold + .65) * RATE)) / RATE
    bow = np.sin(np.minimum(1, t / min(.57, .4 * hold)) * np.pi / 2)**2
    bow *= np.cos(np.maximum(0, t - hold) / .65 * np.pi / 2)**2
    for pan in (-.58, -.21, .24, .61):
        vib = rng.uniform(4.5, 5.55)
        tremolo = .85 + .14 * np.sin(3.1 * t + rng.uniform(0, 6.28))
        phase = 2 * np.pi * f * (1 + rng.uniform(-.0031, .0031)) * t
        phase += .00047 * f * np.sin(2 * np.pi * vib * t + rng.uniform(0, 6.28))
        phase += rng.uniform(0, 6.28)
        wave = (np.sin(phase) + .36 * np.sin(2*phase) + .22 * np.sin(3*phase)
                + .10 * np.sin(4*phase) + .052 * np.sin(5*phase))
        place(wave * bow * tremolo, time(beat) - .17, pan, level / 2)


# A minor. The theme from Carrying You (Joe Hisaishi), in a quiet piano
# arrangement. Durations are in eighth notes. Leave the final beat for the
# next phrase, including the pickup that wraps around the loop point.
melody = [
    'C5:3 B4 C5:2 E5:2', 'B4:6 E4 E4',
    'A4:3 G4 A4:2 C5:2', 'G4:6 E4 E4',
    'F4:3 E4 F4:2 C5:2', 'E4:6 C5 C5',
    'B4:3 F#4 F#4:2 B4:2', 'B4:6 A4 B4',
    'C5:3 B4 C5:2 E5:2', 'B4:6 E4 E4',
    'A4:3 G4 A4:2 C5:2', 'G4:6 D4 E4',
    'F4:3 C5 B4:2 C5:2', 'D5:3 E5 C5:2 C5:2',
    'B4:3 A4 B4:2 G#4:2', 'A4:6'
]
# Open left-hand voicings, with contrary motion in the low strings.
harmony = [
    'A2 E3 C4 B3', 'G2 E3 B3 G3', 'F2 C3 A3 E4', 'E2 G3 C4 E4',
    'D2 A2 F3 A3', 'C3 G3 E4 A3', 'B2 F#3 D4 A3', 'E2 B2 E3 G#3',
    'A2 E3 A3 C4', 'G2 D3 G3 B3', 'F2 C3 A3 C4', 'E2 G3 C4 G3',
    'D2 A2 D3 F3', 'F2 C3 A3 D4', 'E2 B2 E3 G#3', 'A2 E3 C4 B3'
]


def arrange():
    for repeat in range(2):
        offset = repeat * 64
        for beat, note in [(-1, 'A4'), (-.5, 'B4')]:
            piano(note, offset + beat, .75, .61)
        for bar, (phrase, chord) in enumerate(zip(melody, harmony)):
            start = offset + 4 * bar
            tick = 0
            for token in phrase.split():
                key, _, n = token.partition(':')
                span = int(n or 1)
                level = (.82 if tick == 0 else .66 if span > 1 else .52)
                piano(key, start + tick/2, span/2 + .22, level)
                if repeat and span >= 2:
                    lower = key[:-1] + str(int(key[-1]) - 1)
                    strings(lower, start + tick/2, span/2, .115)
                tick += span
            assert tick == (6 if bar == 15 else 8)
            notes = chord.split()
            piano(notes[0], start, 3.7, .43)
            if repeat:
                pattern = [(1, .5), (2, 1), (3, 1.5), (1, 2.5), (2, 3)]
            else:
                pattern = [(1, .54), (2, 1.03), (1, 2.46)]
            if bar in (7, 15):
                pattern = [(1, .57), (2, 1.09)]
            for i, t in pattern:
                piano(notes[i], start + t, min(1.82, 4 - t), .23 if i == 1 else .20)
            if repeat or bar >= 4:
                strings(notes[0], start, 3.92, .113)
                strings(notes[2], start, 3.66, .084 if repeat else .064)
            if repeat and bar in (1, 3, 5, 9, 11, 15):
                for i, t in enumerate([1.52, 2.02, 2.53]):
                    key = notes[[2, 1, 3][i]]
                    piano(key[:-1] + str(int(key[-1]) + 1), start + t, .96, .12)


def render():
    arrange()
    # Stereo early reflections and a diffusing tail. Convolve cyclically so
    # the last chord decays across the seam instead of being cut short.
    mono = mix.mean(axis=1)
    t = np.arange(RATE * 3) / RATE
    for channel in range(2):
        ir = rng.standard_normal(len(t)) * np.exp(-t * 2.7) * (1 - np.exp(-18 * t))
        ir[:round(.024 * RATE)] = 0
        ir = signal.sosfilt(signal.butter(2, 3500, fs=RATE, output='sos'), ir)
        ir *= .34 / np.linalg.norm(ir)
        for delay, gain in [(.029, .13), (.044, .09), (.071, .076)]:
            ir[round(RATE * delay * (1 + .16 * channel))] += gain
        wet = signal.oaconvolve(mono, ir.astype(np.float32))
        mix[:, channel] += wet[:LENGTH]
        mix[:len(wet)-LENGTH, channel] += wet[LENGTH:]
    audio = mix * (.26 / np.abs(mix).max())
    print('Duration %.2fs, peak %.3f, RMS %.4f' %
          (len(audio)/RATE, np.abs(audio).max(), np.mean(audio**2)**.5))
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(RATE),
                    '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-q:a', '4',
                    '-metadata', 'title=天空之城 · 伴随着你（钢琴与弦乐）',
                    '-metadata', 'composer=久石让', str(out)],
                   input=audio.astype('<f4').tobytes(), check=True)


if __name__ == '__main__':
    render()
