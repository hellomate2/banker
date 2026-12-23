/** All sound is synthesised: low wind over the city, crackle, a far-off siren. Off until the visitor turns it on. */
import type { Sound } from './core'

let ac: AudioContext | null = null, out: GainNode, noise: AudioBuffer, on = false
function boot() {
  ac = new AudioContext(); out = ac.createGain(); out.gain.value = 0; out.connect(ac.destination)
  noise = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  for (const [f, g, pan] of [[180, 0.16, -0.4], [420, 0.035, 0.5]]) {
    const s = ac.createBufferSource(), lp = ac.createBiquadFilter(), v = ac.createGain(), p = ac.createStereoPanner(), lfo = ac.createOscillator(), a = ac.createGain()
    s.buffer = noise; s.loop = true; lp.type = 'lowpass'; lp.frequency.value = f; v.gain.value = g; p.pan.value = pan; lfo.frequency.value = 0.05 + pan * 0.02; a.gain.value = g * 0.5
    lfo.connect(a).connect(v.gain); s.connect(lp).connect(v).connect(p).connect(out); s.start(); lfo.start()
  }
}
export function toggleSound() { if (!ac) boot(); on = !on; ac!.resume(); out.gain.setTargetAtTime(on ? 0.9 : 0, ac!.currentTime, 0.3); return on }
const tone = (f0: number, f1: number, t: number, g: number, type: OscillatorType = 'sine', delay = 0) => {
  if (!on || !ac) return
  const o = ac.createOscillator(), v = ac.createGain(), n = ac.currentTime + delay
  o.type = type; o.frequency.setValueAtTime(f0, n); o.frequency.exponentialRampToValueAtTime(f1, n + t); v.gain.setValueAtTime(0, n); v.gain.linearRampToValueAtTime(g, n + 0.012); v.gain.exponentialRampToValueAtTime(0.0001, n + t)
  o.connect(v).connect(out); o.start(n); o.stop(n + t + 0.05)
}
const hiss = (f0: number, f1: number, t: number, g: number, q = 1, delay = 0) => {
  if (!on || !ac) return
  const s = ac.createBufferSource(), b = ac.createBiquadFilter(), v = ac.createGain(), n = ac.currentTime + delay
  s.buffer = noise; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f0, n); b.frequency.exponentialRampToValueAtTime(f1, n + t); v.gain.setValueAtTime(0, n); v.gain.linearRampToValueAtTime(g, n + t * 0.15); v.gain.exponentialRampToValueAtTime(0.0001, n + t)
  s.connect(b).connect(v).connect(out); s.start(n, Math.random() * 3); s.stop(n + t + 0.05)
}
let last = 0
export const sound: Sound = {
  fire() { const n = performance.now(); if (n - last < 120) return; last = n; tone(90, 34, 0.9, 0.5); hiss(700, 180, 1.6, 0.35, 0.6); for (let i = 0; i < 12; i++) hiss(2500 + Math.random() * 3000, 1800, 0.05, 0.12, 3, 0.15 + Math.random() * 1.6) },
  tick() { tone(1500, 900, 0.03, 0.05, 'triangle') },
  good() { tone(392, 392, 0.5, 0.12, 'triangle'); tone(587, 587, 0.8, 0.12, 'triangle', 0.11) },
  bad() { tone(196, 185, 0.6, 0.14, 'triangle'); tone(146, 138, 0.9, 0.14, 'triangle', 0.13) },
  whoosh() { hiss(200, 900, 0.9, 0.16, 0.8) },
}
