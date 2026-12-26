import { lake } from './lake.mjs';

// Static geometry is compiled once, including the curved glass and the two metal grilles.
const repeat = (n, draw) => Array.from({length: n}, (_, i) => draw(i)).join('');
const paint = (id, stops, vertical = false) =>
  `<linearGradient id="radio-${id}" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${
    stops.map(([at, color]) => `<stop offset="${at}" stop-color="#${color}"/>`).join('')
  }</linearGradient>`;
const silver = [[0,'655e51'], [.06,'cac6ba'], [.15,'fffef4'], [.28,'ece8d9'], [.52,'ccc5b2'], [.74,'a59f8e'], [.86,'797368'], [.98,'e5dece'], [1,'908c7f']];
const graphite = [[0,'1b1916'], [.06,'494741'], [.18,'5d5c54'], [.34,'373731'], [.68,'1b1b18'], [.9,'100f0d'], [1,'413e36']];
const glass = 'M43 17 Q201 3 359 17 Q391 20 396 52 Q405 126 396 200 Q391 235 358 237 Q201 250 44 237 Q11 234 7 201 Q-2 125 7 50 Q12 20 43 17Z';

const materials = `
  ${paint('case', [[0,'ff9651'], [.024,'ff742e'], [.13,'ff6623'], [.67,'ff5313'], [.96,'f0450c'], [1,'ab2804']],true)}
  ${paint('side', [[0,'f85b18'], [.25,'c13206'], [.9,'9a2706'], [1,'672109']],true)}
  ${paint('rim', [[0,'ffd194'], [.06,'f98138'], [.74,'ef4003'], [1,'982308']],true)}
  ${paint('top', [[0,'ff8d46'], [.6,'ffad68'], [1,'ff7b2a']])}
  ${paint('frame', [[0,'6b5141'], [.07,'2d2720'], [.5,'191b19'], [.92,'393834'], [1,'645e53']],true)}
  ${paint('silver', silver)}
  ${paint('dark', graphite)}
  ${paint('knob', [[0,'f7f3e9'], [.42,'cbc6b9'], [.95,'a19888']],true)}
  ${paint('body', [[0,'706557'], [.08,'f7efe1'], [.28,'fffef4'], [.59,'ded6c4'], [.84,'b5ab9a'], [.95,'887d70'], [1,'ded6c5']])}
  ${paint('base', [[0,'292823'], [.17,'646159'], [.4,'403f39'], [.9,'1c1917'], [1,'484642']])}
  <radialGradient id="radio-vignette">
    <stop offset=".63" stop-color="#1b1715" stop-opacity="0"/>
    <stop offset=".95" stop-color="#1b1715" stop-opacity=".18"/>
    <stop offset="1" stop-color="#171311" stop-opacity=".49"/>
  </radialGradient>
  <radialGradient id="radio-shadow">
    <stop stop-color="#462308" stop-opacity=".43"/>
    <stop offset="1" stop-color="#462308" stop-opacity="0"/>
  </radialGradient>
  <pattern id="radio-mesh" width="5" height="4.4" patternUnits="userSpaceOnUse">
    <rect width="5" height="4.4" fill="#161511"/>
    <path d="M0 1h2M2.5 3.3h2" stroke="#58544b" stroke-width="1.1"/>
  </pattern>
  <pattern id="radio-lines" width="4" height="4" patternUnits="userSpaceOnUse">
    <path stroke="#0b1531" stroke-opacity=".14" d="M0 3.5h4"/>
  </pattern>
  <clipPath id="radio-tube"><path d="${glass}"/></clipPath>
  <clipPath id="radio-mic"><rect x="-59" y="-106" width="118" height="212" rx="56"/></clipPath>
`;

function dial(x, angle) {
  return `<g transform="translate(${x} 351)">
    <ellipse cx="6" cy="6" rx="27" ry="26" fill="#8d2407" opacity=".65"/>
    <circle r="26" stroke="#ff9358" stroke-width="2" fill="#57220e"/>
    <rect x="-26" y="-23" width="49" height="46" rx="23" fill="url(#radio-dark)"/>
    <g transform="translate(-5 -3)">
      <circle r="22" stroke="#1a1815" stroke-width="3" fill="url(#radio-knob)"/>
      <circle r="17" fill="none" stroke="#f3eee2" stroke-width="1.1"/>
      <path d="M0 -19v8" stroke="#171813" stroke-width="3.2" ${angle == null ? 'class="radio-needle"' : `transform="rotate(${angle})"`}/>
    </g>
  </g>`;
}

const cabinet = `
  <g transform="matrix(1 .059 0 1 156 55)">
    <rect x="39" y="372" width="86" height="42" rx="10" fill="#2b2720"/>
    <path d="M372 376h75l59 -35v41l-61 32h-65q-8 0-8-8z" fill="#171714"/>
    <rect x="373" y="385" width="73" height="28" rx="7" fill="url(#radio-base)"/>
    <path d="M19 4 116 -39 Q128 -44 145 -44H544Q585 -44 585 -2V297Q585 332 560 344L468 390 26 383Z" fill="url(#radio-side)"/>
    <path d="M19 4 116 -39 Q128 -44 145 -44H544 Q568 -44 579 -28 L472 21 43 33Z" fill="url(#radio-top)"/>
    <path d="M446 0 543 -44Q584 -44 585 -3L485 46Z" fill="#f86c23"/>
    <g transform="matrix(1 -.47 0 1 496 61)">
      ${repeat(11,i=>`<rect y="${i * 10}" x="9" width="65" height="5" rx="2.5" fill="#67230d" stroke="#ee641f" stroke-width=".65"/>`)}
      <path d="M32 -30v344M34 -30v344" stroke="#7e2407" stroke-width="1.1" opacity=".5"/>
      <circle cx="63" cy="289" r="4" fill="#75220a"/><circle cx="16" cy="289" r="4" fill="#75220a"/>
    </g>
    <rect width="488" height="394" rx="43" fill="url(#radio-rim)"/>
    <rect x="3" y="3" width="481" height="386" rx="40" fill="url(#radio-case)"/>
    <rect x="11" y="12" width="465" height="369" rx="35" fill="none" stroke="#93300b" stroke-opacity=".47"/>
    <rect x="21" y="21" width="446" height="291" rx="38" fill="url(#radio-frame)" stroke="#ff914d" stroke-width="2.5"/>
    <rect x="25" y="25" width="438" height="282" rx="35" fill="none" stroke="#181614" stroke-width="3"/>
    <g transform="translate(42 39)">
      <path d="${glass}" stroke="#0b0d0e" fill="#15202a" stroke-width="16"/>
      <g clip-path="url(#radio-tube)">
        ${lake}
        <rect width="404" height="254" fill="url(#radio-lines)"/>
        <path d="${glass}" fill="url(#radio-vignette)"/>
        <path d="M6 99 Q35 35 142 19 L20 13Z" fill="#fff" opacity=".19"/>
      </g>
    </g>
    <g fill="#351d11">
      ${repeat(19, i=>`<rect x="${45+i*6}" y="334" width="3" height="32" rx="1.5" stroke="#ff8946" stroke-width=".55"/>`)}
      <text x="242" y="359" font-size="31" font-weight="805" letter-spacing="-2.3" text-anchor="middle">mymio</text>
      <circle cx="320" cy="349" r="7.8"/>
      <circle cx="319.4" cy="348.7" r="4.5" fill="#ffd288"/>
    </g>
    ${dial(367, 34)}${dial(433)}
  </g>`;

const microphone = `
  <g transform="translate(125 354)">
    <ellipse cx="5" cy="181" rx="120" ry="27" fill="url(#radio-shadow)"/>
    <path d="M-86 153q0-20 86-20t86 20v13q-1 22-86 22t-86-22Z" fill="url(#radio-base)"/>
    <ellipse cy="155" rx="86" ry="23" fill="#1e1d1a" stroke="#12130e"/>
    <ellipse cy="152" rx="81" ry="21" fill="url(#radio-base)" stroke="#6a665c"/>
    <ellipse cy="152" rx="36" ry="10" fill="#111"/>
    <rect x="-18" y="60" width="36" height="94" rx="7" fill="url(#radio-dark)"/>
    <path d="M-12 127v25" stroke="#a9a399" stroke-width="1.5"/>
    <path d="M-77 -10v54q0 44 55 44h44q55 0 55-44v-54" fill="none" stroke="#514b41" stroke-width="17"/>
    <path d="M-77 -10v54q0 44 55 44h44q55 0 55-44v-54" fill="none" stroke="url(#radio-silver)" stroke-width="13"/>
    <g transform="rotate(-12)">
      <g clip-path="url(#radio-mic)">
        <rect x="-59" y="-106" width="118" height="212" rx="56" fill="url(#radio-body)"/>
        <rect x="-59" y="-106" width="118" height="145" rx="55" fill="url(#radio-dark)"/>
        <rect x="-59" y="-106" width="118" height="149" fill="url(#radio-mesh)" opacity=".82"/>
        ${repeat(10, i=>`<path d="M-62 ${-98+i*14}q59 8 124 0" stroke="url(#radio-body)" stroke-width="7" fill="none"/>`)}
        <path d="M-60 37Q0 45 60 37v18Q0 62-60 55Z" fill="url(#radio-silver)"/>
        <path d="M-60 55Q0 62 60 55" fill="none" stroke="#655c4e"/>
        <rect x="-10" y="-110" width="23" height="156" rx="7" fill="url(#radio-body)"/>
        <rect x="-58" y="-105" width="116" height="210" rx="55" stroke="#443a2b" stroke-width="2.3" fill="none"/>
        <g transform="translate(-20 9)">
          <rect width="43" height="35" rx="9" fill="#26241f" stroke="#ddd4c1" stroke-width="2"/>
          <path d="M8 18v6m5-12v14m5-18v15m5-11v13m5-16v15m5-9v6" fill="none" stroke="#ff6424" stroke-width="3.3" stroke-linecap="round" transform="translate(4 0) skewX(-11)"/>
        </g>
        ${repeat(5, i=>`<rect x="${-19+i*9}" y="70" width="4.5" height="18" fill="#392f25" rx="2.25"/>`)}
      </g>
    </g>
    ${[-1,1].map(side=>`<g transform="scale(${side} 1)">
      <rect x="59" y="-12" width="31" height="26" rx="4" fill="url(#radio-dark)"/>
      <rect x="75" y="-16" width="16" height="34" rx="5" fill="url(#radio-silver)"/>
      <ellipse cx="90" cy="1" rx="5" ry="15" fill="#69645b"/>
    </g>`).join('')}
  </g>`;

export const broadcast = `<svg data-broadcast data-index="0" viewBox="0 0 800 600" role="img"
  aria-label="A vintage television and microphone showing a fishing game, a chat message and a voice alert">
  <defs>${materials}</defs>
  <ellipse cx="435" cy="463" rx="365" ry="62" fill="url(#radio-shadow)"/>
  <defs><path id="radio-cord" d="M611 449c98 4 87 76-76 70-148-6-151-58-251-24C197 524 306 589 402 545c67-31-104-48-218-38" fill="none"/></defs>
  <use href="#radio-cord" stroke="#252421" stroke-width="9"/>
  <use href="#radio-cord" stroke-width="1.5" stroke="#57534c" transform="translate(0 -2)"/>
  ${cabinet}
  ${microphone}
</svg>`;
