// Sound. iPhones mute web sounds when the phone is on silent, unless the page asks to be treated like
// a music player. They also only allow sound that starts from a real tap, so every tap switches it on.
let audioCtx;
function sound() {
  if (!audioCtx) {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const louder = audioCtx.createGain(), limit = audioCtx.createDynamicsCompressor();
    louder.gain.value = 2.6; louder.connect(limit).connect(audioCtx.destination); audioCtx.out = louder;
    const blip = audioCtx.createBufferSource(); blip.buffer = audioCtx.createBuffer(1, 1, 22050); blip.connect(louder); blip.start();
    const n = audioCtx.noise = audioCtx.createBuffer(1, 4410, 44100), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (audioCtx.state !== 'running') audioCtx.resume().catch(() => {});
  return audioCtx;
}
for (const type of ['touchend', 'click', 'keydown']) document.addEventListener(type, e => { if (e.isTrusted) sound(); }, true);

// A small tick when a button is tapped.
// iPhone Safari has no vibration support, but its built-in switch ticks when a finger taps it,
// so on iPhone an invisible switch is laid over each button. Android uses normal vibration.
const TICK = 'switch' in HTMLInputElement.prototype && matchMedia('(pointer: coarse)').matches;
function haptic(btn) {
  if (!TICK) { btn.addEventListener('click', () => navigator.vibrate?.(12)); return btn; }
  const wrap = document.createElement('span'), lab = document.createElement('label'), sw = document.createElement('input');
  wrap.className = 'hapwrap'; lab.className = 'hap'; lab.setAttribute('aria-hidden', 'true'); sw.type = 'checkbox'; sw.setAttribute('switch', ''); sw.tabIndex = -1;
  lab.append(sw); btn.replaceWith(wrap); wrap.append(btn, lab);
  lab.addEventListener('click', e => { if (e.target !== sw) setTimeout(() => btn.click()); });
  return btn;
}
document.head.append(Object.assign(document.createElement('style'), { textContent:
  '.hapwrap{position:relative;display:grid}.hap{position:absolute;inset:0;z-index:2;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;touch-action:manipulation}.hap input{position:absolute;inset:0;margin:auto;opacity:0;pointer-events:none}button:disabled+.hap,button[hidden]+.hap{display:none}' }));
