/* Small sounds for taps and swipes, off until someone turns them on. Made on the spot by the browser: no sound files, nothing sent anywhere. */
(function () {
  'use strict';
  var KEY = 'sound', on = false, audio, toggle;
  var remembered = function () { try { return localStorage.getItem(KEY) === 'on'; } catch (e) { return false; } };

  // Each sound is a few of these: a tone that can slide from one pitch to another, or a puff of air (filtered noise).
  function tone(out, t, from, to, length, volume, type) {
    var o = out.context.createOscillator(), g = out.context.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(from, t);
    if (to !== from) o.frequency.exponentialRampToValueAtTime(to, t + length * 0.7);
    fade(g.gain, t, length, volume, 0.005);
    o.connect(g).connect(out);
    o.start(t); o.stop(t + length + 0.02);
  }
  function puff(out, t, from, to, length, volume, narrow, swell) {
    var c = out.context, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    var b = c.createBuffer(1, Math.ceil(44100 * (length + 0.02)), 44100), d = b.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    s.buffer = b;
    f.type = 'bandpass'; f.Q.value = narrow || 1;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(to, t + length);
    fade(g.gain, t, length, volume, swell || 0.004);
    s.connect(f).connect(g).connect(out);
    s.start(t);
  }
  function fade(gain, t, length, volume, rise) {
    gain.setValueAtTime(0.0001, t);
    gain.exponentialRampToValueAtTime(volume, t + rise);
    gain.exponentialRampToValueAtTime(0.0001, t + length);
  }
  function bell(out, t, pitch, length, volume) {
    tone(out, t, pitch, pitch, length, volume);
    tone(out, t, pitch * 2.76, pitch * 2.76, length * 0.5, volume * 0.35);
    tone(out, t, pitch * 5.4, pitch * 5.4, length * 0.2, volume * 0.15);
  }

  var SOUNDS = {
    pop: function (o, t) { tone(o, t, 320, 720, 0.09, 0.26); },                       // any button or link
    yes: function (o, t) { puff(o, t, 500, 3000, 0.26, 0.95, 1.2, 0.09); tone(o, t + 0.05, 440, 660, 0.2, 0.07); }, // card leaves to the right
    no: function (o, t) { puff(o, t, 2400, 380, 0.26, 0.95, 1.2, 0.09); tone(o, t + 0.05, 440, 294, 0.2, 0.07); },  // card leaves to the left
    card: function (o, t) { puff(o, t, 2600, 1300, 0.07, 0.8, 1.5); tone(o, t + 0.03, 240, 180, 0.06, 0.1); },    // next card
    undo: function (o, t) { tone(o, t, 620, 300, 0.14, 0.2); },
    ding: function (o, t) { bell(o, t, 1568, 1.1, 0.16); },                           // the oven timer: something is done
    key: function (o, t) { puff(o, t, 1500, 1100, 0.035, 0.8, 1.5); tone(o, t, 200, 110, 0.06, 0.2, 'triangle'); }, // adding machine
    tick: function (o, t) { puff(o, t, 3200, 2800, 0.018, 0.6, 3); },                 // sliders
    till: function (o, t) {                                                           // cha-ching
      puff(o, t, 2200, 1500, 0.05, 0.5, 1.5); tone(o, t, 170, 100, 0.07, 0.2, 'triangle');
      puff(o, t + 0.09, 3400, 2600, 0.05, 0.4, 1.5);
      bell(o, t + 0.15, 1976, 0.7, 0.13); bell(o, t + 0.22, 2637, 0.9, 0.13);
    },
    open: function (o, t) { puff(o, t, 800, 2400, 0.13, 0.8, 1.2, 0.04); },
    close: function (o, t) { puff(o, t, 2400, 800, 0.13, 0.8, 1.2, 0.04); },
    // The map: the darker the state, the higher the note.
    note: function (o, t, step) { var f = [392, 440, 523.25, 659.25, 783.99][step || 0]; tone(o, t, f, f, 0.45, 0.18, 'triangle'); tone(o, t, f * 4, f * 4, 0.09, 0.06); }
  };

  function ready() {
    if (audio) return audio;
    var c = new (window.AudioContext || window.webkitAudioContext)();
    // On an iPhone this keeps their music playing and respects the silent switch.
    try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {}
    audio = c.createGain(); audio.gain.value = 1; audio.connect(c.destination);
    return audio;
  }
  function play(name, step) {
    if (!on || !SOUNDS[name]) return;
    try {
      var out = ready(), c = out.context, go = function () { SOUNDS[name](out, c.currentTime + 0.005, step); };
      if (c.state === 'running') return go();
      // If the browser holds the sound back, drop it instead of playing it late.
      var asked = Date.now();
      c.resume().then(function () { if (Date.now() - asked < 300) go(); }, function () {});
    } catch (e) {} // the site works the same without sound
  }

  // The switch sits beside Billie. It's added here, so there's no dead button if this file doesn't load.
  var style = document.createElement('style');
  style.textContent = '.sound{display:flex;align-items:center;gap:8px;min-height:44px;margin-right:auto;padding:0 8px;border:0;border-radius:var(--radius-field);background:none;color:inherit;font:400 18px/1.2 var(--font-text);cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.sound span{text-decoration:underline}.sound svg{width:26px;height:26px;flex:none}.sound .wave,.sound[data-on] .mute{display:none}.sound[data-on] .wave{display:inline}' +
    '@media(hover:hover){.sound:hover span{text-decoration-thickness:3px}}@media(max-width:759px){.sound{flex-direction:column;justify-content:center;gap:0;min-width:44px;margin:0 0 0 -16px;padding:0;font-size:14px}}@media(max-width:359px){.sound span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}';
  document.head.append(style);
  toggle = document.createElement('button');
  toggle.type = 'button'; toggle.className = 'sound';
  toggle.innerHTML = '<svg viewBox="0 0 26 26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10v6h4l6 5V5L7 10z" fill="currentColor"/><path class="mute" d="M17.500 10l6 6M23.500 10l-6 6"/><path class="wave" d="M17 9.500q3 3.500 0 7M20.500 6.500q5.500 6.500 0 13"/></svg><span></span>';
  function show() { toggle.toggleAttribute('data-on', on); toggle.lastChild.textContent = on ? 'Sound on' : 'Sound off'; }
  var logo = document.querySelector('.stb-logo');
  if (logo) logo.after(toggle);
  toggle.addEventListener('click', function () {
    on = !on; show();
    try { if (on) localStorage.setItem(KEY, 'on'); else localStorage.removeItem(KEY); } catch (e) {}
    var billie = document.querySelector('.stb-logo button');
    if (on && billie) billie.click(); // she says hello, so it's clear that it worked
  });
  var sync = function () { on = remembered(); show(); };
  sync();
  window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === null) sync(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) sync(); });

  // Everyday controls. data-sound="name" on a control, or on anything around it, picks another sound. "none" means the page plays its own.
  var chosen = function (el, usual) { var near = el.closest('[data-sound]'); return near ? near.dataset.sound : usual; };
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('button,a[href],summary');
    if (!el || el === toggle || el.closest('.stb-logo button')) return;
    play(chosen(el, el.matches('summary') ? (el.parentNode.open ? 'close' : 'open') : 'pop'));
  }, true);
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.type === 'range') return;
    var typed = el.matches('textarea,input:not([type=checkbox]):not([type=radio])');
    play(chosen(el, typed ? 'none' : 'pop'));
  }, true);
  var last = 0;
  document.addEventListener('input', function (e) {
    if (e.target.type !== 'range' || Date.now() - last < 45) return;
    last = Date.now(); play('tick');
  }, true);

  window.SplitTheBills.sound = { play: play, sounds: SOUNDS, get on() { return on; } };
})();
