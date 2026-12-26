// Two keyed surfaces in one oblique projection. Build the illustration once per page.
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
const rect = (x, y, width, height, r, color, extra = '') =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}" fill="${color}" ${extra}/>`;
const label = (x, y, value, color, size = 10, extra = '') =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" ${extra}>${value}</text>`;
const paint = (name, ...colors) =>
  `<linearGradient id="deck-${name}" x2="90%" y2="52%">${colors.map((c, i) =>
    `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const mint = '#a4efc3';
const ink = '#252823';
const coral = '#ff6233';
const ivory = '#f8f7f1';

function housing(dark) {
  const edge = dark ? 'graphite' : 'stone';
  const top = dark ? 'black' : 'paper';
  return `<g>
    ${rect(0, 25, 420, 220, 23, '#362c23', 'opacity=".27" filter="url(#deck-shadow)"')}
    ${rect(-6, 16, 420, 220, 23, '#352823', 'opacity=".22" filter="url(#deck-contact)"')}
    ${repeat(24, i => rect(-8 + i * .34, 13 - i * .55, 420, 220, 19, i < 3 ? ink : 'url(#deck-' + edge + ')'))}
    ${rect(0, 0, 420, 220, 19, 'url(#deck-' + top + ')', 'stroke="' + (dark ? '#646969' : '#fff') + '" stroke-width="1.7"')}
    ${rect(2, 2, 416, 216, 17, 'none', 'stroke="' + (dark ? '#16181a' : '#c2bfb7') + '" opacity=".44"')}
    ${repeat(4, i => `<g transform="translate(${i % 2 ? 404 : 16} ${i > 1 ? 204 : 16})"><circle r="3.1" fill="${dark ? '#161717' : '#a9a79d'}"/><path d="M-1.5 1l3-2" stroke="${dark ? '#525356' : '#e7e6df'}"/></g>`)}
    </g>`;
}

function key(x, y, w, h, name, fill, text) {
  return `<g transform="translate(${x} ${y})">
    ${rect(-2, -2, w + 4, h + 5, 8, '#161816')}
    ${rect(0, 0, w, h, 6, fill)}
    ${rect(0, 0, w, h, 6, '#15191a', 'opacity=".35"')}
    ${rect(2, -3, w, h, 6, fill, 'stroke="#ffffff" stroke-opacity=".25"')}
    ${label(w / 2 + 2, h / 2 + 1, name, text, 12, 'text-anchor="middle"')}
  </g>`;
}

function knob(x, y) {
  return `<g transform="translate(${x} ${y})">
    ${repeat(29, i => `<path d="M0 -50v${i % 7 ? 4 : 8}" stroke="${i === 14 ? coral : '#898a83'}" stroke-width="1.6" transform="rotate(${i * 10 - 140})"/>`)}
    <circle r="38" fill="#37332b" opacity=".46" filter="url(#deck-contact)" cx="-7" cy="10"/>
    <circle r="35" fill="#171917"/>
    ${repeat(14, i => `<circle cx="${i * .45}" cy="${-i * .77}" r="33" fill="url(#deck-dial)"/>`)}
    <g transform="translate(6 -10)">
      <circle r="32" fill="url(#deck-black)" stroke="#717273"/>
      <circle r="28" fill="none" stroke="#151618"/>
      <path d="M12 -13l10 -10" stroke="${coral}" stroke-width="4" stroke-linecap="round"/>
    </g>
  </g>`;
}

const live = `<g transform="matrix(.94 -.29 .59 .76 189 139)">
  ${housing(true)}
  ${label(31, 51, 'Lyv!', ivory, 39, 'class="console-brand"')}
  ${rect(120, 27, 70, 23, 6, '#171918')}
  <circle cx="134" cy="38" r="4" fill="${mint}" class="live-lamp"/>
  ${label(146, 42, 'LIVE', mint, 11)}
  ${repeat(15, i => rect(300 + i * 6, 25, 3, 23, 1.5, '#101414'))}
  ${rect(27, 67, 259, 126, 11, '#0b0e0e', 'stroke="#616664"')}
  ${repeat(8, i => key(37 + i % 4 * 62, 80 + Math.floor(i / 4) * 56, 53, 46,
    ['01', '02', '03', '04', '05', '06', '07', '08'][i],
    i === 1 ? mint : i === 4 ? '#f68054' : i === 6 ? '#d6dbd6' : '#484f4e', [1, 4, 6].includes(i) ? ink : ivory))}
  ${repeat(3, i => `<g transform="translate(${313 + i * 33} 70)">
    ${rect(-4, 0, 8, 119, 4, '#111415')}
    ${repeat(12, n => rect(-12, 3 + n * 10, n % 3 ? 4 : 6, 1.6, .8, '#838887'))}
    <g transform="translate(0 ${[41, 75, 28][i]})">
      ${rect(-13, -4, 26, 17, 3, '#0c0d0e')}
      ${rect(-10, -9, 26, 17, 3, 'url(#deck-paper)')}
      ${rect(-10, -2, 26, 2, .8, ink)}
    </g>
  </g>`)}
</g>`;

const voice = `<g transform="matrix(.94 -.29 .59 .76 27 351)">
  ${housing(false)}
  ${label(30, 51, 'Yap!', ink, 39, 'class="console-brand"')}
  ${repeat(23, i => rect(143 + i * 6, 27, 3, 19, 1.5, '#989993'))}
  ${label(316, 38, 'VOICE', ink, 11)}
  <circle cx="379" cy="34" r="6" fill="${coral}"/>
  ${rect(27, 65, 256, 84, 10, '#90908a')}
  ${rect(29, 67, 252, 80, 9, '#141716')}
  ${rect(33, 71, 244, 72, 7, 'url(#deck-screen)')}
  ${repeat(63, i => {
    const h = 3 + (Math.sin(i * .33) ** 2 * 35 + Math.sin(i * .17) ** 2 * 21) * (.5 + .5 * Math.cos(i * 2.24) ** 2);
    return rect(41 + i * 3.65, 107 - h / 2, 2.4, h, 1.2, i < 39 ? '#ff8251' : '#c6cac4',
      `class="signal-bar" style="--offset:-${i * 173}ms"`);
  })}
  ${key(30, 164, 55, 28, 'REC', coral, ink)}
  ${key(96, 164, 55, 28, '', ivory, ink)}
  ${key(162, 164, 55, 28, '', ivory, ink)}
  ${key(228, 164, 51, 28, '', ivory, ink)}
  <path fill="${ink}" d="M119 171v12l10-6zM185 171h3v12h-3zM191 171h3v12h-3zM248 172h10v10h-10z"/>
  ${knob(347, 119)}
  ${label(327, 189, 'GAIN', ink, 11)}
</g>`;

export const consoleArt = `<svg class="console-art" viewBox="0 0 745 560" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs>
    ${paint('graphite', '#141615', '#404343', '#171b1c', '#262928')}
    ${paint('black', '#494e4f', '#363b3b', '#262a2b')}
    ${paint('stone', '#bbb9b3', '#8d8b83', '#d9d6ce', '#aca9a1')}
    ${paint('paper', '#f7f6ef', '#efeee8', '#d9d8d0')}
    ${paint('screen', '#1e2221', '#262b28', '#141716')}
    ${paint('dial', '#141518', '#4a4c4b', '#17181b', '#303332')}
    <filter id="deck-shadow" x="-50%" y="-80%" width="200%" height="280%"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="deck-contact" x="-50%" y="-80%" width="200%" height="280%"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>
  ${live}${voice}
</svg>`;
