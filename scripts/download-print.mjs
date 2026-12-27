import { ink, paper, spot as flame, print, repeat } from './ink-marks.mjs';

// Same courier in the cockpit and at the mixing desk.
const pilot = `<path d="M-49 7Q-58 -18 -59 -57Q-60 -65 -52 -62L-14 -43Q0 -47 14 -43L53 -62Q61 -65 58 -52L55 -4C66 60 -53 64 -49 7Z"/>
  <path fill="${flame}" d="M-49 -51L-45 -25L-26 -38ZM49 -50L45 -26L29 -39Z"/>
  <path fill="${paper}" d="M-20 12Q-5 7 2 -12Q10 8 25 11Q47 19 25 32C14 39 -9 40 -24 32Q-45 19 -20 12Z"/>
  <path d="M-7 12Q2 9 11 12Q6 20 2 20Q-1 19 -7 12M-12 22Q-7 28 1 20H4Q10 28 17 22Q11 34 2 24Q-9 33 -12 22"/>
  ${[-1,1].map(sign => `<g transform="scale(${sign} 1)">
    <path fill="${paper}" d="M31 8L50 5V7ZM31 12L48 14L47 16Z"/>
    <path d="M48 5L73 0L75 4L48 7ZM46 13L72 18L70 22L46 15ZM44 20L61 29L60 32Z"/>
    <circle cx="26" cy="-10" r="21" fill="${flame}"/>
    <circle cx="26" cy="-10" r="17"/>
    <circle cx="26" cy="-10" r="14" fill="${paper}"/>
    <path d="M17 -8Q17 -26 32 -18Q37 -11 33 -5Q25 7 17 -8Z"/>
    <circle cx="21" cy="-14" r="3" fill="${paper}"/>
    <path fill="${flame}" d="M14 -39Q18 -44 26 -40L23 -38Q20 -42 14 -36Z"/>
  </g>`).join('')}
  <path fill="${flame}" d="M-7 -15Q0 -24 7 -16V-10Q0 -17 -7 -10Z"/>`;

const flight = print('download-flight', '0 0 616 280', `
  <g class="parcel">
    <path d="M23 105C21 -2 189 -13 198 100Q175 88 158 104Q136 92 111 107Q85 92 65 107Q41 92 23 105"/>
    <path fill="${flame}" d="M28 97Q32 47 86 30Q65 51 64 100Q45 89 28 97M69 100Q73 45 99 29Q111 41 109 100Q87 90 69 100M114 99Q115 45 104 28Q142 35 154 100Q137 90 114 99M160 98Q149 51 125 30Q182 39 193 92Q173 85 160 98"/>
    <path fill="${paper}" d="M43 66Q58 39 81 34Q57 45 43 66M78 75Q83 37 99 35Q86 44 78 75M114 37Q137 42 147 80Q132 46 114 37"/>
    <path d="${repeat(6,i => `M${30+5*i} 94q-2 -11 ${3+i} -${14+2*i}q-3 8 0 ${13+2*i}Z`)}
      M24 100L67 194L70 193L27 99ZM64 103L81 190L84 189L68 102ZM109 103L106 186H109L113 103ZM156 100L139 191L143 193L160 99ZM195 97L144 190L148 191L198 97Z"/>
    <g transform="rotate(5 110 201)">
      <path d="M65 182L125 172L154 188L150 235L90 247L61 231Z"/>
      <path fill="${paper}" d="M70 184L124 177L143 187L92 195ZM67 189L88 199L87 239L66 228ZM93 200L149 191L145 230L92 241Z"/>
      <path fill="${flame}" d="M77 183L88 181L108 192L99 195ZM98 199L110 197L109 236L97 240Z"/>
      <path d="M128 199L135 198L134 214L141 213L131 225L122 216L128 215Z ${repeat(6,i=>`M69 ${196+5*i}l16 10v2l-16 -9Z`)}"/>
    </g>
  </g>
  <path d="M188 151L245 150L246 153ZM225 170L308 168L310 171ZM275 181L323 180L324 182Z M189 203L282 200L282 204Z"/>
  <g class="plane">
    <path d="M343 121L281 33L344 31L457 123ZM426 173L463 216L484 216L460 161Z"/>
    <path fill="${flame}" d="M345 114L291 38L341 35L420 112ZM438 179L462 209L477 210L457 175Z"/>
    <path fill="${paper}" d="M303 55L355 49L362 56L310 63Z"/>
    <path d="M321 79L370 70L374 74L326 86Z"/>
    <g transform="translate(470 213) rotate(-8)">
      <ellipse rx="15" ry="19"/><ellipse cx="3" rx="9" ry="13" fill="${paper}"/><ellipse cx="4" rx="5" ry="7"/>
    </g>
    <path fill="${flame}" d="M401 104C329 79 312 123 242 94L264 91L251 75C303 101 334 58 406 95Z"/>
    <path d="M395 96Q351 74 301 94Q342 70 392 88Z"/>
    <g transform="translate(404 87) rotate(6) scale(.66)">
      ${pilot}
      <path fill="${flame}" d="M-57 31Q-1 47 46 30L50 52L-57 65Z"/>
    </g>
    <path d="M434 114Q440 61 461 83Q473 95 475 119Z"/>
    <path fill="${paper}" d="M440 110Q444 69 458 87Q467 101 468 114Z"/>
    <path d="M226 117L201 51Q201 45 211 46L235 45Q248 44 256 54L297 107Q328 106 370 103C390 116 427 114 450 106L483 106Q534 108 531 155C529 198 488 201 415 195Q317 183 249 153Q226 143 226 117Z"/>
    <path fill="${flame}" d="M234 119L208 52L238 50Q246 49 253 60L294 113Q312 111 367 109Q405 129 452 112H478Q507 152 472 182C383 181 300 151 243 136Z"/>
    <path fill="${paper}" d="M217 73L259 67L266 75L221 83ZM240 126Q366 113 478 122L481 128Q341 120 240 126Z"/>
    <path d="M238 104L269 99L255 88L222 94ZM242 110L185 120Q176 121 179 128L205 136L273 127Z"/>
    <path fill="${paper}" d="M190 125L243 119L213 128Z"/>
    <path d="M461 134L461 146L468 145L456 159L444 146L453 146L453 134ZM390 188L351 233L362 239L398 194L461 216L466 211L406 187Z"/>
    <path fill="${paper}" d="${repeat(10,i=>`M${267+7*i} ${154+i*2}l-5 -${5+Math.floor(i*.55)}l8 ${5+Math.floor(i*.55)}Z`)}"/>
    <g transform="translate(355 234) rotate(10)">
      <ellipse rx="24" ry="29"/><ellipse cx="4" rx="16" ry="23" fill="${paper}"/><ellipse cx="4" rx="12" ry="18"/><ellipse cx="5" rx="6" ry="10" fill="${flame}"/>
    </g>
    <path fill="${paper}" d="M484 114Q507 145 482 188L476 188Q502 148 479 114ZM500 118Q525 144 501 182Q518 144 500 118Z"/>
    <path fill="${flame}" d="${repeat(8,i=>`M${492+Math.floor(6*Math.sin(i*.44))} ${122+8*i}h10l1 3h-10Z`)}"/>
    <path d="M385 146L284 224Q277 231 292 232L359 228L436 158Q449 139 385 146Z"/>
    <path fill="${flame}" d="M388 151L296 226L355 222L427 155Z"/>
    <path fill="${paper}" d="M315 211L375 205L387 194L333 196ZM361 178L388 155L415 157L390 158Z"/>
    <path d="${repeat(7,i=>`M${3*i+303} ${226-i*2}l35 -3l-3 2Z`)}"/>
    <g transform="translate(529 153) skewX(10) scale(.31 1) translate(-529 -153)">
      <g class="prop">
        <path d="M529 153C548 123 567 40 529 44C499 47 515 118 529 153C511 190 489 261 525 262C558 262 542 191 529 153Z"/>
        <path fill="${flame}" d="M512 62L547 65L548 75L512 72ZM507 229L544 235L543 244L506 239Z"/>
      </g>
    </g>
    <path d="M521 135Q544 127 562 150Q547 178 521 166Z"/>
    <path fill="${flame}" d="M527 139Q544 136 555 151Q541 166 527 161Z"/>
    <path d="M532 48Q575 69 567 113Q570 75 532 48M574 101Q587 119 578 140ZM498 181Q491 221 525 250Q484 222 498 181"/>
  </g>`);

// The transmission hops between two hilltops as the connection steps pass.
function mast(x,y,size) {
  return `<g transform="translate(${x} ${y}) scale(${size})">
    <path d="M-31 112L-2 3H2L32 112H23L0 25L-22 112ZM-18 62H18V66H-18ZM-26 88H26V93H-26Z"/>
    <path d="M-25 107L17 65L-10 40L-8 36L24 65L-19 110ZM-13 62L9 39L12 43L-9 65L28 107L24 110L-17 65Z"/>
    <circle r="11"/><circle r="6.5" fill="${flame}"/>
    ${[-1,1].map(sign=>`<g transform="scale(${sign} 1)"><path d="M13 -15Q31 0 12 16Q23 0 13 -15" />
      <path d="M20 -22Q47 0 19 23Q38 0 20 -22" fill="${flame}"/>
      <path d="M28 -29Q60 0 27 30Q51 0 28 -29"/></g>`).join('')}
  </g>`;
}
const relay = print('download-relay','0 0 496 192',`
  <path fill="${flame}" d="M72 161Q156 107 243 154Q284 180 341 155L371 180H45Z"/>
  <path d="M14 174Q80 110 167 143Q265 185 343 141Q409 112 487 178Q216 195 14 174Z"/>
  <path fill="${paper}" d="M75 144Q115 131 173 151Q104 137 75 144ZM302 171Q405 116 444 155Q402 124 302 171Z"/>
  ${mast(103,49,.91)}${mast(389,49,.91)}
  <path d="${repeat(17,i=>`M${160+i*10.5} 48h6v2h-6Z`)}"/>
  <g class="message">
    <rect x="224" y="33" width="48" height="33" rx="4" fill="${paper}"/>
    <path d="M226 35H270V64H226Z"/>
    <path fill="${flame}" d="M229 38H267L248 51ZM229 43L239 51L229 59ZM267 43L256 51L267 59ZM232 61L242 53L248 56L253 53L264 61Z"/>
  </g>
  ${[43,64,138,167,316,338,431,455].map((x,i)=>`<path transform="translate(${x} ${[161,151,145,148,154,148,148,167][i]}) scale(${(0.6+0.3*Math.sin(i*2)).toFixed(2)})" d="M-2 0V-11H-16L-7 -23H-12L0 -48L12 -23H7L16 -11H3V0Z"/>`).join('')}
  <path fill="${paper}" d="${repeat(15,i=>`M${46+i*9} 170l14 -${Math.round(7+10*Math.sin(Math.PI*i/14))}l-10 ${Math.round(8+10*Math.sin(Math.PI*i/14))}Z`)}
    ${repeat(9,i=>`M${364+i*9} 172l-10 -${Math.round(8+8*Math.sin(Math.PI*i/8))}l14 ${Math.round(8+8*Math.sin(Math.PI*i/8))}Z`)}"/>
`);

const mix = print('download-mix','0 0 496 334',`
  <path d="M8 302Q129 291 453 302Q287 310 8 302Z"/>
  <path d="M95 185L83 128L295 124L302 189Z"/>
  <path fill="${flame}" d="M99 162L91 134L289 130L295 159Z"/>
  <path d="M370 264Q382 206 436 213C509 225 464 311 426 293C382 271 454 225 438 274Q431 301 365 304Q305 304 293 261L306 260Q330 332 431 278C449 235 391 270 431 285C460 301 499 227 437 221Q390 213 381 267Z"/>
  <g class="listening">
    <path d="M114 169C113 20 272 -3 282 170Z"/>
    <g transform="translate(196 99) scale(1.15)">${pilot}</g>
    <path d="M109 92C101 -4 280 -14 283 94L268 98C271 6 117 9 123 97Z"/>
    <path fill="${flame}" d="M115 76C117 5 269 0 278 81L274 84C260 10 122 16 119 77Z"/>
    ${[-1,1].map(dir=>`<g transform="translate(196 102) scale(${dir} 1)">
      <rect x="57" y="-21" width="35" height="53" rx="13"/>
      <rect x="62" y="-17" width="25" height="43" rx="10" fill="${flame}"/>
      <path d="M70 -17H74V30H70ZM80 -4H82V16H80"/>
    </g>`).join('')}
  </g>
  <path d="M69 161L105 138L310 145L374 169L341 286L173 302L70 271Z"/>
  <path fill="${paper}" d="M77 174L164 198L167 291L78 266ZM174 193L360 166L333 279L178 291Z"/>
  <path d="M82 163L26 195L125 230L172 189L339 171L312 143L170 146Z"/>
  <path fill="${flame}" d="M80 169L41 194L124 223L163 192ZM149 150L302 150L320 166L177 184Z"/>
  <path d="M95 224L115 230L115 279L95 273ZM190 210L207 209L208 247L218 246L199 265L180 245L192 244Z"/>
  <path d="${repeat(7,i=>`M${119+6*i} ${269+i*2}l3 -16l-1 16Z`)}"/>
  <g transform="rotate(-7 330 224)">
    <rect x="219" y="151" width="179" height="135" rx="8"/>
    <rect x="226" y="157" width="166" height="117" rx="5" fill="${paper}"/>
    ${repeat(6,i=>{
      const level = [20,24,42,28,37,19][i];
      return `<g transform="translate(${242+i*26} 191)">
      <circle cy="-17" r="9"/><circle cy="-17" r="5" fill="${i%2?paper:flame}"/>
      <path d="M-2 0h4v73h-4Z${repeat(8,j=>`M-8 ${j*10}h4v1.7h-4Z`)}"/>
      <g class="fader" style="--throw:${[34,-40,31,-46,24,-34][i]}px">
        <rect x="-10" y="${level}" width="20" height="13" rx="3"/>
        <rect x="-7" y="${level+4}" width="14" height="4" fill="${flame}"/>
      </g>
    </g>`;})}
  </g>
  <g transform="translate(257 149) rotate(-9)">
    <path d="M-26 0C-28 -33 24 -33 25 -5C28 25 -28 27 -26 0Z"/>
    <path fill="${paper}" d="M-21 0C-20 -27 20 -24 19 -3Q20 10 10 10L7 -5L4 12H-6L-8 -5L-11 11Q-22 8 -21 0Z"/>
  </g>
  <path fill="${flame}" d="M327 52L406 28L413 89C416 106 381 111 380 95C380 85 394 82 404 84L400 49L337 67L341 109C341 125 308 130 307 114Q306 101 332 104Z"/>
  <path d="M439 146L457 84L480 107L476 118L460 101L450 146C445 166 408 158 413 143Q417 130 439 146Z"/>
`);

export function downloadPrint(content) {
  return content
    .replace('<!-- airmail -->', flight)
    .replace('<!-- relay -->', relay)
    .replace('<!-- unbox -->', mix);
}
