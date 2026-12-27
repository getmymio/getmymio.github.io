// The microphone lead doubles as the bird's perch. The wing pivots at the shoulder.
const ink = '#181813';
const orange = '#fa511a';
const paper = '#f8f6ef';
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');

function grille() {
  return `<g transform="translate(87 149) rotate(7)">
    <rect x="-11" y="57" width="22" height="86" rx="10"/>
    <path fill="${paper}" d="M-6 87h3v43h-3z"/>
    <rect x="-17" y="56" width="34" height="31" rx="7"/>
    <rect x="-12" y="63" width="24" height="18" rx="3" fill="${orange}"/>
    <rect x="-47" y="-79" width="97" height="149" rx="36"/>
    <rect x="-42" y="-74" width="83" height="135" rx="32" fill="${paper}"/>
    <rect x="-38" y="-70" width="75" height="128" rx="29"/>
    <rect x="-33" y="-65" width="65" height="119" rx="25" fill="${paper}"/>
    ${repeat(5, i => {
      const inset = Math.abs(i - 2) * 3;
      return `<rect x="${i * 10 - 23}" y="${-68 + inset}" width="6" height="${18 - inset}" rx="3"/>
        <rect x="${i * 10 - 23}" y="40" width="6" height="${17 - inset}" rx="3"/>`;
    })}
    <rect x="-38" y="-46" width="76" height="86" rx="7"/>
    ${repeat(7, i => `<rect x="-40" y="${i * 12 - 43}" width="78" height="6" rx="3" fill="${paper}"/>`)}
    <rect x="-10" y="-53" width="18" height="106" rx="8"/>
    <rect x="-7" y="-51" width="12" height="100" rx="6" fill="${paper}"/>
    <rect x="-3" y="-46" width="4" height="90" rx="2"/>
    <circle cx="-1" r="15"/>
    <circle cx="-1" r="11" fill="${orange}"/>
    <circle cx="-1" r="4"/>
    <rect x="44" y="-37" width="13" height="70" rx="6"/>
    <path stroke="${paper}" stroke-width="1.3" d="${repeat(13, i => `M48 ${5 * i - 32}l7 -3`)}"/>
  </g>`;
}

function toes(x, y, angle) {
  return `<g transform="translate(${x} ${y}) rotate(${angle})">
    <path d="M-5 -6L29 -58L34 -54L2 -2Z"/>
    <path stroke="${paper}" stroke-width="1.2" d="M2 -11L23 -44"/>
    ${repeat(3, i => `<path d="M${i * 7 - 14} 11q-12 -19 5 -20l11 1" fill="none" stroke="${ink}" stroke-width="6"/>
      <path d="M${i * 7 - 14} 11q-10 -17 2 -20" fill="none" stroke="${paper}" stroke-width="1.3"/>`)}
  </g>`;
}

function feather(angle, size, bright) {
  const cut = bright ? ink : paper;
  return `<g transform="rotate(${angle}) scale(${size})">
    <path fill="${bright ? orange : ink}" stroke="${paper}" stroke-width="2" d="M-5 -3Q96 -52 202 22Q114 46 -5 10Z"/>
    <path fill="${cut}" d="M20 -3Q104 -21 194 21Q104 -16 20 1Z
      M65 -7l21 -10l-14 10 M79 -6l20 -9l-13 9 M93 -5l19 -8l-11 9 M107 -3l19 -7l-11 9
      M122 0l17 -5l-9 7 M136 3l16 -3l-9 5 M150 7l14 -2l-7 4 M164 11l13 1l-7 2"/>
    <path fill="${bright ? paper : orange}" d="M99 3Q134 4 184 22Q145 32 99 3"/>
    <path fill="${cut}" d="M61 -2L88 13L69 0M73 -2L101 16L81 0M89 0L114 17L96 2"/>
  </g>`;
}

export const yapSongbird = `<svg class="chapter-spot songbird-spot" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 360" aria-hidden="true" fill="${ink}" stroke-linejoin="round" stroke-linecap="round">
  <g fill="none">
    <path d="M0 290C53 290 57 338 113 337C153 336 165 289 136 289C101 289 117 332 160 311C267 259 316 265 390 313Q446 350 486 326" stroke="${ink}" stroke-width="9" stroke-linecap="butt"/>
    <path d="M6 288C53 288 58 336 110 335M159 309Q210 283 247 279" stroke="${paper}" stroke-width="1.2"/>
    <path d="M70 283Q68 321 108 336" stroke="${ink}" stroke-width="7"/>
  </g>
  <g transform="translate(485 326) rotate(-25)">
    <rect x="-3" y="-7" width="17" height="14" rx="3"/>
    <path d="M13 -3h14v6H13Z"/>
    <path d="M0 -6h4V6H0Z" fill="${orange}"/>
    <path d="M22 -3v6" fill="none" stroke="${paper}" stroke-width="1.5"/>
  </g>
  ${grille()}
  ${toes(246,282,-7)}${toes(292,276,5)}
  <path d="M333 203Q432 252 506 262Q469 273 427 263L490 290Q447 297 410 278L455 310Q365 285 308 232Z"/>
  <path fill="${paper}" d="M398 247Q451 260 483 262Q449 269 398 247M351 238L438 300Q405 290 351 238"/>
  <path fill="${orange}" d="M387 249L472 287Q435 287 387 249"/>
  <path fill="${orange}" d="M222 105C228 69 260 66 286 30L279 53Q307 44 333 16Q327 40 302 55Q336 53 354 38Q347 58 318 68C351 90 349 136 381 189L400 234Q317 248 298 249C230 258 209 223 221 176Q237 139 222 105Z"/>
  <path d="M222 108C239 80 273 105 306 67Q300 89 268 104L292 104Q278 121 251 121Q281 137 254 177L224 122Z"/>
  <path d="M227 103Q211 79 170 78L230 117L176 124Q195 134 232 128Z"/>
  <path fill="${paper}" d="M177 80Q205 85 220 103Q206 97 177 80M233 121Q234 138 249 155Q233 145 233 121
    M235 87Q246 69 274 62Q260 68 235 87M250 82Q286 70 310 44Q295 75 250 82
    M257 126Q296 113 318 81Q308 113 257 126M264 134Q294 127 328 98Q306 126 264 134"/>
  <circle cx="248" cy="96" r="14" fill="${paper}"/><circle cx="248" cy="96" r="11"/>
  <circle cx="245" cy="93" r="3.5" fill="${paper}"/>
  <path d="M222 207Q244 237 299 230L274 239L317 241Q252 272 222 207"/>
  <path d="M303 83Q314 70 324 71Q317 72 303 83M310 84Q316 77 328 77L310 84"/>
  ${repeat(4, j => `<path fill="${j ? ink : paper}" d="${repeat(5, i => `M${225 + i * 9 + j * j + (j % 2) * 3} ${171 + i * 3 + j * 11}q0 7 6 9l-1 -9l-2 4z`)}"/>`)}
  <g transform="translate(300 160)">
    <g class="bird-wing">
      ${feather(-8,1,false)}${feather(0,1,false)}${feather(9,.94,true)}
      ${feather(18,.86,false)}${feather(26,.78,false)}${feather(36,.69,true)}${feather(45,.58,false)}
      <path d="M-27 -6Q-4 -56 99 43Q54 44 32 40C-7 48 -45 32 -27 -6"/>
      <path fill="${orange}" d="M-23 -4Q-8 -44 74 29L32 10L58 34L32 29L41 36Q-31 47 -23 -4"/>
      <path d="M-10 -7Q-18 9 -6 23Q-13 8 -10 -7M-3 -7Q-11 12 4 27Q-5 11 -3 -7M4 -4Q0 14 14 27Q6 14 4 -4M12 1Q12 17 26 28Q17 16 12 1"/>
    </g>
  </g>
  <g class="trill">
    <path fill="${orange}" d="M159 83Q140 105 160 126Q132 108 159 83M177 96Q170 103 178 113Q163 107 177 96"/>
    <path d="M169 88Q155 104 169 120Q149 107 169 88M167 66L155 61L157 58Z M184 57L177 43L181 42Z M201 54L202 40L206 41Z"/>
    <path fill="${orange}" d="M176 61L152 41L155 38ZM193 55L184 26L189 25Z"/>
    <circle cx="149" cy="35" r="3" fill="${orange}"/><circle cx="185" cy="19" r="3.5" fill="${orange}"/>
  </g>
</svg>`;
