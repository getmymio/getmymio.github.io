(() => {
  'use strict';

  const ink = '#262524';
  const mute = '#5d5952';
  const edge = '#d9d3c8';
  const paper = '#fcfaf6';
  const accent = '#a84127';
  const accentLight = '#e58b6b';
  const observations = new WeakMap();
  let instance = 0;

  function label(x, y, value, type = '', anchor = 'start') {
    return `<text x="${x}" y="${y}" class="${type}" text-anchor="${anchor}">${value}</text>`;
  }

  function panel(x, y, width, height, fill, stroke = edge, radius = 3) {
    return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${stroke}"/>`;
  }

  function route(d, color = accent) {
    return `<path d="${d}" fill="none" stroke="${color}" stroke-opacity=".24" stroke-width="1.8"/>
      <path class="fb-route" d="${d}" pathLength="100" fill="none" stroke="${color}" stroke-width="1.8"/>`;
  }

  function waveform(x, y, width, height, color, count) {
    const syllables = [
      [0.09, 0.044, 0.68],
      [0.26, 0.06, 0.91],
      [0.46, 0.042, 0.58],
      [0.65, 0.075, 1],
      [0.84, 0.048, 0.73],
    ];
    let bars = '';
    for (let i = 0; i < count; i++) {
      const at = i / (count - 1);
      const envelope = syllables.reduce(
        (sum, [center, spread, size]) => sum + size * Math.exp(-(((at - center) / spread) ** 2)),
        0,
      );
      const texture = 0.19 + 0.81 * Math.abs(Math.cos(i * 0.94) * Math.sin(i * 2.52 + 0.8));
      const amplitude = Math.max(0.8, height * envelope * texture);
      const pos = (x + at * width).toFixed(2);
      bars += `M${pos} ${(y - amplitude).toFixed(2)}v${(amplitude * 2).toFixed(2)}`;
    }
    return `<path d="${bars}" fill="none" stroke="${color}" stroke-width="${Math.min(2.6, (width / count) * 0.71)}" stroke-linecap="round"/>`;
  }

  function voiceMark(x, y, scale = 1, color = accent) {
    return `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round">
      <path d="M2 14v6m4-11v15m4-18v21m4-25v29m4-22v17m4-16v11m4-9v7"/>
    </g>`;
  }

  function check(x, y, color) {
    return `<path d="m${x - 5} ${y} 3.6 3.4 7-7.5" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  function recording() {
    const ticks = Array.from({ length: 35 }, (_, i) => {
      const x = 42 + i * (556 / 34);
      return `<path d="M${x} 134v${i % 10 ? 3 : 6}" stroke="#aca59b"/>`;
    }).join('');
    return `
      ${panel(21, 19, 598, 154, paper)}
      <path d="M21 56h598" stroke="${edge}"/>
      <g transform="translate(40 28)" fill="none" stroke="${mute}" stroke-width="1.5"><rect x="3.5" y="1" width="7" height="11" rx="3.5"/><path d="M1 8v1a6 6 0 0 0 12 0V8m-6 7v3m-3 0h6"/></g>
      ${label(66, 43, 'Microphone take', 'fb-strong')}
      ${label(598, 42, '3.4 s', 'fb-meta', 'end')}
      <path d="M42 98h556" stroke="#ded9cf"/>
      ${waveform(43, 98, 553, 39, accent, 153)}
      <g fill="none" stroke="${edge}" stroke-dasharray="2 4"><path d="M204 67v63 M368 67v63 M532 67v63"/></g>
      ${ticks}
      ${label(42, 157, '0 s', 'fb-meta')}${label(204, 157, '1 s', 'fb-meta', 'middle')}${label(368, 157, '2 s', 'fb-meta', 'middle')}${label(532, 157, '3 s', 'fb-meta', 'middle')}
      <g class="fb-scan" style="--fb-travel:545px"><path d="M44 60v71" stroke="#2e2c29"/><path d="M40 59h8l-4 6z" fill="#2e2c29"/></g>
      ${route('M84 173v19q0 7 7 7h9')}
      ${label(41, 224, 'MATCHING TRANSCRIPT', 'fb-meta')}
      ${label(41, 252, '“Good to see you here.”', 'fb-quote')}
      ${route('M304 242h48q8 0 8-8v-4q0-7 8-7h25')}
      <circle cx="393" cy="223" r="3" fill="${accent}"/>
      ${panel(397, 191, 220, 94, '#f9f0e9', '#d0a99a')}
      ${panel(410, 210, 47, 47, 'white', '#d7d1c7', 6)}
      ${voiceMark(418, 216, 1.05)}
      ${label(470, 219, 'SAVED PROFILE', 'fb-meta fb-accent')}
      ${label(470, 247, 'Everyday', 'fb-title')}
      ${check(595, 212, accent)}
    `;
  }

  function donation() {
    return `
      ${panel(23, 47, 239, 215, ink, '#2e2c29', 9)}
      ${label(41, 75, 'Sandbox donation', 'fb-strong fb-white')}
      <path d="M23 91h239" stroke="#54504a"/>
      <circle cx="59" cy="128" r="17" fill="#f1e2d7"/>
      ${label(59, 134, 'A', 'fb-initial', 'middle')}
      ${label(87, 123, 'Ari', 'fb-strong fb-white')}
      ${label(87, 142, 'Test viewer', 'fb-small fb-silver')}
      ${label(41, 178, 'Love the new setup!', 'fb-message fb-white')}
      <path d="M41 198h201" stroke="#54504a"/>
      ${voiceMark(41, 210, 0.65, accentLight)}
      ${label(69, 226, 'Everyday', 'fb-strong fb-white')}
      ${route('M262 155h35')}
      <circle cx="313" cy="155" r="15" fill="#f4e4dc" stroke="#be846c"/>
      ${check(313, 155, accent)}
      ${label(313, 187, 'Approved', 'fb-small', 'middle')}
      ${route('M329 155h12q9 0 9-10v-39q0-9 10-9h17')}
      ${route('M329 155h12q9 0 9 10v41q0 9 10 9h17')}
      ${panel(377, 40, 240, 111, paper)}
      ${label(393, 66, 'Spoken alert', 'fb-strong')}
      ${label(599, 66, 'Everyday', 'fb-meta', 'end')}
      <path d="M393 107h206" stroke="#d7d1c7"/>
      ${waveform(395, 107, 202, 29, accent, 67)}
      <g class="fb-scan" style="--fb-travel:191px"><path d="M398 86v44" stroke="#79746a" stroke-width="1"/></g>
      ${panel(377, 170, 240, 98, '#f6efe8')}
      ${label(393, 195, 'Overlay preview', 'fb-strong')}
      ${panel(393, 209, 208, 42, 'white', '#d7d1c7', 4)}
      <path d="M394 211v37" stroke="${accent}" stroke-width="2"/>
      ${label(406, 226, 'Ari', 'fb-small fb-accent')}
      ${label(406, 242, 'Love the new setup!', 'fb-small')}
    `;
  }

  function program() {
    return `
      ${panel(22, 18, 596, 170, ink, '#2e2c29', 8)}
      <path d="M22 52h596" stroke="#54504a"/>
      <rect x="40" y="30" width="16" height="10" rx="1.5" fill="none" stroke="#d7d1c7"/>
      <path d="M48 41v3m-4 0h8" stroke="#d7d1c7"/>
      ${label(67, 40, 'OBS program', 'fb-strong fb-white')}
      ${label(600, 40, 'Browser Source', 'fb-meta fb-silver', 'end')}
      <path d="M373.5 52v136" stroke="#58544d"/>
      ${label(394, 76, 'Sources', 'fb-small fb-white')}
      <path d="M391 86h205" stroke="#504c45"/>
      <g fill="none" stroke="#d0c9bd" stroke-width="1.5" stroke-linejoin="round">
        <rect x="394" y="102" width="15" height="11" rx="1.5"/><path d="M394 105.5h15"/>
        <rect x="394" y="143" width="15" height="11" rx="1.5"/><path d="M399 157h5m-2.5-3v3"/>
      </g>
      <path d="M391 127h205" stroke="#46433e"/>
      ${label(422, 113, 'Alert overlay', 'fb-small fb-white')}
      ${label(422, 153, 'Stream capture', 'fb-small fb-silver')}
      <rect x="391" y="94" width="2" height="26" fill="${accentLight}"/>
      <g class="fb-overlay">
        ${panel(43, 72, 285, 94, '#fcfaf6', '#ded9cf', 5)}
        <rect x="43" y="72" width="4" height="94" rx="1" fill="${accent}"/>
        <circle cx="72" cy="104" r="14" fill="#f7e7de"/>
        ${label(72, 109, 'A', 'fb-initial', 'middle')}
        ${label(96, 108, 'Ari donated', 'fb-strong')}
        ${label(63, 143, 'Love the new setup!', 'fb-quote')}
      </g>
      ${route('M319 188v29m-4-4 4 4 4-4')}
      ${label(39, 231, 'Stream mix', 'fb-strong')}
      ${label(593, 231, 'With Larynx-SC', 'fb-meta', 'end')}
      <path d="M39 241h557" stroke="${edge}"/>
      ${label(39, 267, 'Everyday voice', 'fb-small')}
      ${label(39, 294, 'Music', 'fb-small')}
      <rect x="274" y="246" width="160" height="58" fill="#f6eee7"/>
      <path d="M146 261h445 M146 289h445" stroke="${edge}" stroke-dasharray="2 4"/>
      <path d="M146 261h130 M432 261h159" stroke="#938e84" stroke-width="1.6"/>
      ${waveform(278, 261, 150, 13, accent, 51)}
      ${route('M146 280h115c11 0 15 18 26 18h139c15 0 20-18 36-18h129', '#655e53')}
      <g class="fb-scan" style="--fb-travel:441px"><path d="M147 247v55" stroke="#8b857b" stroke-width="1"/></g>
    `;
  }

  const descriptions = [
    'A 3.4-second microphone take and its transcript, “Good to see you here.”, become the Everyday voice profile.',
    'Ari sends “Love the new setup!” in a private test. Once approved, Everyday supplies the spoken alert and the message appears in the overlay preview.',
    'An OBS Browser Source displays Ari’s message. In the mix diagram, optional Larynx-SC lowers music only while the alert speaks.',
  ];
  const scenes = [recording, donation, program];

  const styles = `
    .first-broadcast-graphic { display:block; width:100%; height:auto; }
    .first-broadcast-graphic text { font:15px 'DM Sans',Arial,sans-serif; fill:${ink}; }
    .first-broadcast-graphic .fb-strong { font-size:16px; font-weight:620; }
    .first-broadcast-graphic .fb-title { font-size:23px; font-weight:600; letter-spacing:-.045em; }
    .first-broadcast-graphic .fb-quote { font-size:24px; font-weight:550; letter-spacing:-.04em; }
    .first-broadcast-graphic .fb-message { font-size:20px; font-weight:540; letter-spacing:-.035em; }
    .first-broadcast-graphic .fb-small { font-size:13px; fill:${mute}; }
    .first-broadcast-graphic .fb-meta { font:11px 'Plex Mono',ui-monospace,monospace; fill:${mute}; }
    .first-broadcast-graphic .fb-accent,.first-broadcast-graphic .fb-initial {fill:${accent};}
    .first-broadcast-graphic .fb-initial {font-weight:650;}
    .first-broadcast-graphic .fb-white { fill:#fff; }
    .first-broadcast-graphic .fb-silver { fill:#d0c9bd; }
    @keyframes fb-traverse {from{transform:translateX(0)}to{transform:translateX(var(--fb-travel))}}
    @keyframes fb-develop {from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
    @keyframes fb-appear {from{opacity:.6}to{opacity:1}}
    @media(prefers-reduced-motion:no-preference) {
      html[data-motion="on"]:not([data-page-asleep]) body:not(.modal-open) .first-broadcast-graphic[data-in-view] .fb-scan { animation:fb-traverse var(--fb-duration,3.4s) linear both; }
      html[data-motion="on"]:not([data-page-asleep]) body:not(.modal-open) .first-broadcast-graphic[data-in-view] .fb-route {stroke-dasharray:100;animation:fb-develop .24s linear both;}
      html[data-motion="on"]:not([data-page-asleep]) body:not(.modal-open) .first-broadcast-graphic[data-in-view] .fb-overlay {animation:fb-appear .14s linear both;}
    }
  `;

  window.renderFirstBroadcast = (container, index) => {
    const scene = scenes[index];
    if (!container || !scene) return;
    observations.get(container)?.disconnect();
    const id = 'first-broadcast-' + ++instance;
    container.innerHTML = `<svg class="first-broadcast-graphic" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 322" role="img" aria-labelledby="${id}-description"><title id="${id}-description">${descriptions[index]}</title><style>${styles}</style>${scene(id)}</svg>`;
    if (!('IntersectionObserver' in window)) return;
    const svg = container.firstElementChild;
    const observer = new IntersectionObserver(([entry]) => {
      svg.toggleAttribute('data-in-view', entry.isIntersecting);
    });
    observer.observe(svg);
    observations.set(container, observer);
  };
})();
