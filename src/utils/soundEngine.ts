class SoundEngine {
  ctx: AudioContext | null = null;
  sumber = new Set<AudioScheduledSourceNode>();
  enabled = true;

  setEnabled(val: boolean) {
    this.enabled = val;
    if (!val) {
      this.diam();
    }
  }

  ambil(): AudioContext | null {
    if (!this.enabled) return null;
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return null;
    if (!this.ctx) this.ctx = new AC();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  catat<T extends AudioScheduledSourceNode>(s: T): T {
    this.sumber.add(s);
    s.onended = () => this.sumber.delete(s);
    return s;
  }

  putar(data: Float32Array, kuat = 1, tunda = 0, tujuan?: AudioNode) {
    const a = this.ambil();
    if (!a) return;
    const buf = a.createBuffer(1, data.length, a.sampleRate);
    buf.getChannelData(0).set(data);
    const s = a.createBufferSource();
    const g = a.createGain();
    s.buffer = buf;
    g.gain.value = kuat;
    s.connect(g);
    g.connect(tujuan || a.destination);
    this.catat(s).start(a.currentTime + tunda);
  }

  gelombang(lama: number, f: (t: number) => number): Float32Array {
    const a = this.ambil();
    if (!a) return new Float32Array(1);
    const sr = a.sampleRate;
    const d = new Float32Array(Math.ceil(lama * sr));
    for (let i = 0; i < d.length; i++) {
      d[i] = f(i / sr);
    }
    return d;
  }

  lonceng(): Float32Array {
    const bagian: Array<[number, number, number]> = [
      [620, 1, 1.4],
      [1240 * 1.02, 0.55, 1],
      [1680, 0.4, 0.7],
      [2540, 0.25, 0.45],
    ];
    return this.gelombang(
      2,
      (t) =>
        bagian.reduce(
          (s, [f, a, tau]) =>
            s + a * Math.sin(2 * Math.PI * f * t) * Math.exp((-t / tau) * 2),
          0
        ) *
        0.4 *
        Math.min(1, t / 0.004)
    );
  }

  diam() {
    this.sumber.forEach((s) => {
      try {
        s.stop();
      } catch {
        // already stopped
      }
    });
    this.sumber.clear();
  }

  playTone(freq: number, duration = 0.14, type: OscillatorType = 'sine', volume = 0.12, delay = 0) {
    const a = this.ambil();
    if (!a) return;
    const osc = a.createOscillator();
    const gain = a.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    const start = a.currentTime + delay;
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(a.destination);
    this.catat(osc);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  playFeedback(kind: 'correct' | 'wrong' | 'coin' | 'win' | 'dead') {
    if (!this.enabled) return;
    if (kind === 'correct') {
      this.playTone(523.25, 0.12, 'triangle', 0.12, 0);
      this.playTone(659.25, 0.18, 'triangle', 0.14, 0.09);
    } else if (kind === 'coin') {
      this.playTone(987.77, 0.09, 'sine', 0.11, 0);
      this.playTone(1318.51, 0.2, 'sine', 0.12, 0.08);
    } else if (kind === 'wrong') {
      this.playTone(220, 0.16, 'sawtooth', 0.08, 0);
      this.playTone(175, 0.22, 'sawtooth', 0.08, 0.12);
    } else if (kind === 'win') {
      this.playTone(523.25, 0.12, 'triangle', 0.12, 0);
      this.playTone(659.25, 0.12, 'triangle', 0.12, 0.1);
      this.playTone(783.99, 0.14, 'triangle', 0.13, 0.2);
      this.playTone(1046.5, 0.28, 'triangle', 0.14, 0.3);
    } else if (kind === 'dead') {
      this.playTone(300, 0.18, 'sawtooth', 0.09, 0);
      this.playTone(230, 0.2, 'sawtooth', 0.09, 0.16);
      this.playTone(150, 0.38, 'sawtooth', 0.1, 0.34);
    }
  }
}

export const Suara = new SoundEngine();
