(() => {
  'use strict';

  const mount = document.getElementById('scope');
  if (!mount) return;
  mount.classList.add('output-stage');
  mount.setAttribute('role', 'img');

  const colour = {
    ink: '#242421',
    bench: '#1d1d1b',
    panel: '#2b2b28',
    divider: '#53534d',
    paper: '#f8f6f0',
    silver: '#c8c7be',
    muted: '#62625c',
    rule: '#c8c6bc',
    accent: '#ac4027',
    signal: '#e58b6b',
  };

  // Peak envelopes from local synthetic readings of the two displayed sentences.
  // Samples are normalized for drawing and omit the trailing silence.
  const phrases = {
    alert: [
      0, 0, 0, 1, 7, 51, 62, 76, 89, 93, 96, 93, 32, 6, 4, 2, 1, 26, 59, 59, 55, 45, 43, 45, 57, 73, 86,
      85, 86, 90, 81, 71, 70, 59, 53, 52, 38, 19, 19, 13, 15, 12, 10, 96, 93, 83, 65, 21, 4, 23, 23, 13,
      29, 78, 100, 84, 85, 52, 39, 12, 6, 1, 1, 1, 6, 9, 3, 1, 1, 1, 1, 1, 1, 0,
    ],
    opening: [
      0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 13, 23, 90, 100, 88, 53, 20, 2, 1, 1, 48, 21, 12, 51, 58, 55, 30,
      27, 19, 17, 12, 20, 15, 16, 70, 77, 74, 60, 63, 58, 66, 59, 39, 56, 75, 77, 86, 94, 58, 41, 21, 11,
      6, 33, 66, 92, 85, 61, 60, 46, 35, 22, 7, 3, 1, 1, 1, 0,
    ],
  };

  function text(x, y, value, type, fill = colour.ink, align = 'start') {
    return `<text x="${x}" y="${y}" class="op-${type}" fill="${fill}" text-anchor="${align}">${value}</text>`;
  }

  function rect(x, y, w, h, fill, stroke = 'none') {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}"/>`;
  }

  function path(d, stroke, weight = 1, extra = '') {
    return `<path d="${d}" stroke="${stroke}" stroke-width="${weight}" fill="none" ${extra}/>`;
  }

  function wave(x, y, w, height, samples, stroke, thickness) {
    const spacing = w / (samples.length - 1);
    const bars = samples.map((sample, i) => {
      const amplitude = Math.max(0.55, ((sample / 100) * height) / 2);
      return `M${(x + spacing * i).toFixed(1)} ${(y - amplitude).toFixed(1)}v${(amplitude * 2).toFixed(1)}`;
    });
    return path(bars.join(''), stroke, thickness);
  }

  const routeIcons = {
    message: 'M2 3h15v10H8l-4 3v-3H2z',
    voice: 'M2 7v4m4-8v12m4-14v16m4-12v8m4-6v4',
    output: 'M2 3h15v10H2zM5 16h9m-5-3v3',
    cues: 'M2 3h15v4H2zm0 9h6v4H2zm9 0h6v4h-6z',
    file: 'M4 1h7l4 4v12H4zM11 1v5h5M7 9h5m-5 4h5',
    mixer: 'M2 5h3m5 0h7M2 13h9m4 0h2M6 2v6m7 2v6',
  };

  function route(stations) {
    const origins = [20, 226, 438];
    const connectors = [174, 383];
    return (
      rect(0, 299, 640, 51, colour.paper) +
      path('M0 299h640', colour.rule) +
      stations
        .map(([icon, label], i) => {
          const x = origins[i],
            color = i === 2 ? colour.accent : colour.ink;
          return (
            `<g transform="translate(${x} 317)">${path(routeIcons[icon], color, 1.45)}</g>` +
            text(x + 26, 331, label, 'route', color)
          );
        })
        .join('') +
      connectors.map((x) => path(`M${x} 325h29m-4-3 4 3-4 3`, '#908f85', 1.1)).join('')
    );
  }

  function meterChannel(x, active, peak) {
    let result = '';
    const top = 92;
    for (let i = 0; i < 26; i++) {
      const y = top + (25 - i) * 5.5;
      const color = i === peak ? colour.signal : i < active ? colour.silver : '#42423c';
      result += rect(x, y, 18, 3.5, color);
    }
    return result;
  }

  function broadcast() {
    return `
      ${rect(0, 0, 640, 299, colour.bench)}
      ${rect(18, 17, 7, 7, colour.signal)}
      ${text(34, 24, 'OBS PROGRAM', 'meta', colour.paper)}
      ${text(621, 24, 'BROWSER SOURCE', 'meta', colour.silver, 'end')}
      ${path('M0 40h640', colour.divider)}
      ${path('M487 40v259', colour.divider)}
      ${text(23, 71, 'DONATION ALERT', 'meta', colour.silver)}
      ${text(23, 111, 'Ari tipped $5', 'donor', colour.signal)}
      ${text(22, 153, 'Love the new setup!', 'headline', colour.paper)}
      ${path('M23 175h441', colour.divider)}
      ${text(23, 197, 'EVERYDAY VOICE', 'meta', colour.silver)}
      ${path('M23 233h441', '#585850')}
      ${wave(24, 233, 438, 60, phrases.alert, colour.paper, 2.15)}
      ${path('M23 271h441', colour.divider)}
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => path(`M${23 + i * 55} 271v${i % 2 ? 3 : 6}`, '#88887e')).join('')}
      ${text(23, 290, 'Speech waveform', 'small', colour.silver)}
      ${text(508, 72, 'OUTPUT', 'meta', colour.silver)}
      ${meterChannel(512, 18, 20)}${meterChannel(538, 18, 20)}
      ${[0, 6, 12, 18, 24].map((db, i) => text(600, 96 + i * 29, db ? '−' + db : '0', 'scale', colour.silver, 'end')).join('')}
      ${text(571, 234, 'dBFS', 'scale', colour.silver)}
      ${text(521, 254, 'L', 'scale', colour.paper, 'middle')}${text(547, 254, 'R', 'scale', colour.paper, 'middle')}
      ${path('M508 271h110', colour.divider)}
      ${text(508, 290, 'Stereo out', 'small', colour.silver)}
      <g class="op-meter-gate">${rect(512, 136, 44, 17, colour.bench)}
        ${[0, 1, 2].map((i) => rect(512, 136 + i * 5.5, 18, 3.5, '#42423c') + rect(538, 136 + i * 5.5, 18, 3.5, '#42423c')).join('')}
      </g>
      ${route([
        ['message', 'Incoming tip'],
        ['voice', 'Voice profile'],
        ['output', 'OBS overlay'],
      ])}`;
  }

  function timeline() {
    const start = 127,
      split = 340,
      end = 614;
    return `
      ${rect(0, 0, 640, 299, colour.paper)}
      ${text(20, 30, 'Voiceover timeline', 'title')}${text(617, 27, 'MYMIO STUDIO', 'meta', colour.muted, 'end')}
      ${path('M0 46h640', colour.rule)}
      ${text(20, 79, 'TRACK', 'meta', colour.muted)}
      ${[0, 1, 2, 3].map((n) => text(start + n * 162, 74, '00:0' + n * 2, 'time', colour.muted, n === 3 ? 'end' : 'start')).join('')}
      ${Array.from({ length: 25 }, (_, i) => path(`M${start + 20 * i} 82v${i % 4 === 0 ? 8 : 4}`, colour.rule)).join('')}
      ${[96, 153, 220, 278].map((y) => path(`M18 ${y}h603`, colour.rule)).join('')}
      ${text(20, 130, 'Video', 'field')}${text(20, 193, 'Voiceover', 'field')}${text(20, 254, 'Captions', 'field')}
      ${rect(start, 105, split - start - 4, 39, '#deddd6')}${rect(split, 105, end - split, 39, '#d6d5ce')}
      ${text(start + 10, 130, 'Opening shot', 'body')}${text(split + 10, 130, 'Desk tour', 'body')}
      ${rect(start, 162, split - start - 4, 48, '#e9e8e1', colour.rule)}${rect(split, 162, end - split, 48, '#f5e7df', '#bf8674')}
      ${wave(start + 6, 186, split - start - 16, 36, phrases.opening, '#77776f', 1.6)}
      ${wave(split + 7, 186, end - split - 15, 36, phrases.alert, colour.accent, 1.8)}
      ${rect(start, 229, split - start - 4, 40, '#eeede8', colour.rule)}${rect(split, 229, end - split, 40, '#f5e7df', '#bf8674')}
      ${text(start + 10, 254, 'Good to see you here.', 'body')}${text(split + 10, 254, 'Love the new setup!', 'body')}
      ${text(start, 293, 'Original cue', 'small', colour.muted)}${text(split, 293, 'Revised cue', 'small', colour.accent)}
      <g class="op-cue-cursor">${path('M346 88v186', colour.accent, 1.4)}<path d="M341 81h10v5l-5 5-5-5z" fill="${colour.accent}"/></g>
      ${route([
        ['file', 'Script'],
        ['cues', 'Timed cues'],
        ['output', 'Video export'],
      ])}`;
  }

  function mixer() {
    const line = 'M130 194H215L248 236H422L467 194H615';
    return `
      ${rect(0, 0, 640, 299, colour.bench)}
      ${text(21, 31, 'Music ducking', 'title', colour.paper)}${text(618, 27, 'LARYNX-SC / OBS', 'meta', colour.silver, 'end')}
      ${path('M0 46h640', colour.divider)}
      ${rect(215, 62, 208, 200, colour.panel)}
      ${text(223, 82, 'Alert speaking', 'small', colour.signal)}
      ${path('M130 120h485', colour.divider)}
      ${text(21, 125, 'Speech', 'field', colour.paper)}
      ${wave(217, 120, 203, 60, phrases.alert, colour.signal, 1.65)}
      ${path('M21 159h595', colour.divider)}
      ${text(21, 221, 'Music', 'field', colour.paper)}
      ${path('M130 194h485', colour.divider, 1, 'stroke-dasharray="3 5"')}
      ${path(line, colour.paper, 2.7)}
      ${text(269, 225, 'Music lowered', 'body', colour.paper)}
      ${text(472, 184, 'Level restored', 'body', colour.silver)}
      ${path('M130 261h485', colour.divider)}
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => path(`M${130 + i * 60} 261v${i % 2 ? 3 : 7}`, '#87877c')).join('')}
      ${text(130, 288, 'Before speech', 'small', colour.silver)}${text(615, 288, 'After speech', 'small', colour.silver, 'end')}
      <g class="op-mix-cursor">${path('M251 90v158', '#c2c0b6', 0.95, 'stroke-dasharray="3 4"')}
      ${rect(248.5, 233.5, 5, 5, colour.signal)}</g>
      ${route([
        ['voice', 'Spoken alert'],
        ['mixer', 'Larynx-SC'],
        ['output', 'OBS mix'],
      ])}`;
  }

  const scenes = {
    voice: {
      render: broadcast,
      caption: 'Donation to spoken overlay',
      description:
        'Ari tips $5 with the message “Love the new setup!” The output monitor shows the Everyday voice waveform and stereo levels beside the alert.',
    },
    filter: {
      render: timeline,
      caption: 'Script to timed voiceover',
      description:
        'Two caption cues align to the video and voiceover tracks. The second cue has been edited and has a replacement waveform. The first cue keeps its audio.',
    },
    mix: {
      render: mixer,
      caption: 'Spoken alert to ducked music',
      description:
        'In OBS, Larynx-SC lowers the music while the Everyday voice speaks and restores it when the phrase ends.',
    },
  };
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 640 350');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  mount.replaceChildren(svg);
  const controls = [...document.querySelectorAll('[data-scope]')];
  const caption = document.getElementById('scope-desc');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let selected;

  function syncMotion() {
    mount.toggleAttribute(
      'data-output-moving',
      visible &&
        !reduced.matches &&
        document.documentElement.dataset.motion === 'on' &&
        !document.hidden &&
        !document.body.classList.contains('modal-open'),
    );
  }

  function select(key) {
    const scene = scenes[key];
    if (!scene || selected === key) return;
    selected = key;
    svg.innerHTML = scene.render();
    mount.setAttribute('aria-label', scene.description);
    if (caption) {
      caption.setAttribute('aria-live', 'polite');
      caption.textContent = scene.caption;
    }
    controls.forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.scope === key)),
    );
  }

  controls.forEach((button) => button.addEventListener('click', () => select(button.dataset.scope)));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    }).observe(mount);
  }
  reduced.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  window.addEventListener('mymio-motion', syncMotion);
  window.addEventListener('mymio-guide-visibility', syncMotion);
  select('voice');
})();
