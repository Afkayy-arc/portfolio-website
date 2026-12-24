// Small synthesised blips. Off until the visitor turns them on.
const tones = {
  open: [[520, 0.05], [700, 0.07]],
  close: [[500, 0.05], [360, 0.07]],
  note: [[660, 0.08], [880, 0.14]],
  ring: [[784, 0.12], [988, 0.12], [784, 0.12], [988, 0.2]],
};
let ctx: AudioContext | undefined;

export function play(name: keyof typeof tones) {
  ctx ??= new AudioContext();
  void ctx.resume();
  let t = ctx.currentTime + 0.01;
  for (const [freq, len] of tones[name]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    osc.connect(gain).connect(ctx.destination);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.06, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0008, t + len + 0.09);
    osc.start(t);
    osc.stop(t + len + 0.1);
    t += len;
  }
}
