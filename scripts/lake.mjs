// An illustrated stream in the 402 × 254 picture tube. All three cues share the same set.
function shoreline(side) {
  return Array.from({length: 17}, (_, i) => {
    const x = i * 7;
    const height = Math.round((104 - x * .8) * (.54 + .45 * Math.cos(i * i)));
    return `<use href="#lake-pine" transform="translate(${side ? 400-x : x} 161) scale(${height/100})"/>`;
  }).join('');
}

const vista = `
  <defs>
    <linearGradient id="lake-sky" x2="0" y2="1">
      <stop stop-color="#ee6952"/><stop offset="1" stop-color="#ffda8b"/>
    </linearGradient>
    <linearGradient id="lake-water" x2="0" y2="1">
      <stop stop-color="#ffb450"/><stop offset=".32" stop-color="#d4794d"/><stop offset="1" stop-color="#153443"/>
    </linearGradient>
    <path id="lake-pine" d="M0 -100L-8 -72L-4 -74L-13 -49L-8 -51L-17 -28L-12 -29L-22 -4H-3V0H3V-4H22L12 -29L17 -28L8 -51L13 -49L4 -74L8 -72Z"/>
  </defs>
  <path fill="url(#lake-sky)" d="M0 0H402V164H0Z"/>
  <circle cx="222" cy="94" r="58" fill="#ffefae"/>
  <g class="lake-mist" fill="#fff6c5" opacity=".58">
    <path d="M232 64h110l-25 -5h-19l-7 -5h-21l-15 7Z M270 74h51l-12 -3h-29Z M46 98h150l-25 -4h-32l-19 -6h-12l-23 5Z"/>
  </g>
  <path fill="#db7051" d="M0 131L74 83 117 109 155 77 224 134 248 115 262 116 331 67 400 124V175H0Z"/>
  <path fill="#ffc387" d="M155 77L165 96 172 98 189 123 224 134ZM331 67L316 92 308 89 284 114 262 116Z"/>
  <path fill="#8b4952" d="M0 76L80 128 111 99 174 137 193 134 228 156 293 107 343 119 402 86V166H0Z"/>
  <path fill="#4a3845" d="M0 102L74 116 124 143 137 139 184 157 233 162 297 135 322 140 402 78V173H0Z"/>
  <path fill="url(#lake-water)" d="M0 158H402V254H0Z"/>
  <g fill="#172933">${shoreline(0)}${shoreline(1)}
    <path d="M0 135L75 153 121 160 161 164 52 168 0 190Z M402 131L343 153 268 163 339 166 402 179Z"/>
  </g>
  <g class="lake-glints" fill="none" stroke-linecap="round">
    <path stroke="#ffe7a2" stroke-width="3" d="M197 160h54m-72 5h45m-16 5h59m-101 6h84m-35 7h27m-73 6h46m-24 8h76m-47 8h29m-57 7h41m-26 8h40"/>
    <path stroke="#ffc876" stroke-width="2" d="M96 178h31m144 0h27m-35 6h39m14 7h63m-48 9h24m-212 0h35m92 16h24"/>
  </g>
  <g class="lake-birds" fill="none" stroke="#3b2430" stroke-width="3" stroke-linecap="round">
    <path d="M149 43q9 -2 13 5q2 -8 11 -9m-39 -8q7 -1 10 4q2 -7 9 -7m15 30q6 -1 9 4q3 -7 9 -6"/>
  </g>`;

const catchArt = `
  <g transform="translate(242 109)">
    <g class="lake-fish">
      <g transform="rotate(-24)" stroke="#322428" stroke-linejoin="round" stroke-width="4">
        <path fill="#fc641e" d="M-34 1Q-30 -27 -3 -35L10 -22M-7 16L-29 30L-27 12M-39 0Q-53 -17 -73 -18L-67 0L-73 18Q-54 16 -39 0Z"/>
        <path fill="#ff8a28" d="M-48 0Q-17 -36 24 -23Q41 -17 49 -4L43 -1L50 4Q40 22 13 24Q-19 26 -48 0Z"/>
        <path fill="#ffdd86" stroke="none" d="M-37 3Q-4 16 45 6Q19 41 -37 3Z"/>
        <path d="M11 -17Q1 -1 14 18M36 5q5 5 10 -1" fill="none" stroke-width="3"/>
        <path d="M0 0L-20 -2Q-19 16 -5 12" fill="#fc641e" stroke-width="3"/>
        <circle cx="27" cy="-7" r="8" fill="#fff9d1" stroke-width="2"/>
        <circle cx="30" cy="-7" r="4" fill="#211d1b" stroke="none"/>
      </g>
    </g>
  </g>
  <g transform="translate(63 5)">
    <path class="lake-splash" fill="#fff5c8" d="M189 166q-13 -19 -22 -16q5 -12 22 16M202 160q-8 -33 -15 -23q-7 4 15 23M215 161q4 -24 13 -20q3 5 -13 20M224 168q24 -20 24 -10q2 5 -24 10"/>
    <ellipse class="lake-ring" cx="207" cy="172" rx="38" ry="5" fill="none" stroke="#fff5c8" stroke-width="3"/>
  </g>`;

const meter = [8,14,24,37,55,24,15,28,48,28,13,21,46,63,43,16,24,36,17,9,18,35,50,25,12].map((height,i) =>
  `<rect class="lake-meter" x="${83+9.5*i}" y="${169-height/2}" width="6" height="${height}" rx="3" style="animation-delay:-${(i*319)%850}ms"/>`).join('');

export const lake = `
  ${vista}
  <path d="M0 170H140V178H0ZM111 178H121V225H111ZM30 178H40V219H30Z" fill="#201f2a"/>
  <g class="lake-rod">
    <path d="M130 157Q178 53 253 119" stroke="#24182b" stroke-width="4" fill="none"/>
    <path d="M253 119L278 180" stroke="#24182b" stroke-width="1.8" fill="none"/>
  </g>
  <g transform="translate(101 143)" stroke="#281e29" stroke-width="3" stroke-linejoin="round">
    <path d="M-8 19Q-33 27 -28 3" fill="none" stroke="#ff9a41" stroke-width="8" stroke-linecap="round"/>
    <path d="M-13 27Q-18 16 -8 3Q-17 0 -13 -25L-3 -18Q4 -20 12 -18L22 -25Q24 0 15 2L21 27Z" fill="#ffad4d"/>
    <path d="M-2 -18l1 10m7 -9v7M-12 18l8 1" stroke="#ab4120"/>
    <path d="M1 4Q13 -4 22 -7Q22 0 14 1L20 25H3Z" fill="#ffefc3" stroke="none"/>
    <path d="M-8 1H16L18 7H-10Z" fill="#e34024"/>
    <path d="M11 12L27 8Q35 8 32 16L14 20" fill="#ffad4d"/>
    <path d="M12 -12v3" stroke-width="4" stroke-linecap="round"/>
  </g>
  <g data-scenes font-weight="750" letter-spacing="-1">
    <g data-scene="0">
      <g class="lake-float">
        <ellipse cx="278" cy="185" rx="22" ry="3" fill="none" stroke="#fff1c5" stroke-width="2"/>
        <circle cx="278" cy="179" r="8" fill="#fff5ca"/>
        <path d="M270 179a8 8 0 0 1 16 0Z" fill="#e33822"/>
      </g>
      <g transform="translate(37 32)">
        <rect width="85" height="40" rx="10" fill="#172431"/><text x="42" y="30" font-size="30" fill="#fff7df" text-anchor="middle">Lyv!</text>
      </g>
      <g class="lake-chat">
        <rect x="46" y="181" width="153" height="46" rx="13" fill="#fff7e2"/>
        <text x="63" y="214" font-size="32" fill="#b72f07">Ari<tspan dx="14" fill="#152731">!fish</tspan></text>
      </g>
    </g>
    <g data-scene="1">
      ${catchArt}
      <rect x="57" y="180" width="288" height="47" rx="12" fill="#14232e"/>
      <text x="201" y="213" fill="#fff6dc" text-anchor="middle" font-size="30">Ari caught a bass!</text>
    </g>
    <g data-scene="2" text-anchor="middle">
      <rect width="402" height="254" fill="#102028" opacity=".92"/>
      <text x="201" y="69" fill="#ff9959" font-size="28">Yap! · Voice alert</text>
      <text x="201" y="116" fill="#fffae7" font-size="39">Ari tipped $5</text>
      <g fill="#ff9d4d">${meter}</g>
    </g>
  </g>`;
