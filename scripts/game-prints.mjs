// Miniature arcade prints for the game manual. Coordinates are in print units.
// Tapering cuts leave the page colour showing through each block of ink.
const ink = '#181813';
const paper = '#f8f6ef';
const flame = '#fb501b';
const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');
const cut = (d, fill = ink) => `<path d="${d}" fill="${fill}"/>`;
const oval = (x, y, rx, ry, fill = ink) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;

function print(name, width, height, marks) {
  return `<svg class="arcade-art scroll-print ${name}" viewBox="0 0 ${width} ${height}" aria-hidden="true" focusable="false" fill="${ink}">${marks}</svg>`;
}

function hatch(x, y, count, step, dx, dy, fill = paper) {
  return cut(repeat(count, i => `M${x + i * step} ${y}l${dx} ${dy + i % 3}l${2-dx} ${-dy - i % 3}z`), fill);
}

function earth(x, y, width) {
  return `<g transform="translate(${x} ${y}) scale(${width / 420} 1)">
    <path d="M0 0Q64-5 192-3L414 0Q337 3 208 4L41 2L20 5L35 1Z"/>
    ${cut(repeat(51, i => `M${14 + i * 8} 1l-10 ${2 + Math.round(Math.sin(i / 16) * (12 - i % 4))}l15 -13z`))}
    <path d="M8 8L77 7L58 10ZM180 15L292 11L285 15ZM365 7H420L383 10Z"/>
  </g>`;
}

function arcadeKey(x, y, size) {
  return `<g transform="translate(${x} ${y}) scale(${size})">
    ${oval(0, 10, 32, 15)}
    ${oval(0, 9, 28, 12, paper)}
    <path d="M-25 9V-1H25V9C26 23-26 23-25 9Z"/>
    <g class="arcade-button">
      ${oval(0, 0, 26, 12)}
      ${oval(0, -1, 22, 8, flame)}
      ${cut('M-17 0Q-14-7 7-6Q-10-4-15 1Z', paper)}
    </g>
  </g>`;
}

// A foreshortened deck. The shaft pivots inside the three rubber bellows.
export const arcadeStick = print('arcade-deck', 510, 266, `
  ${earth(52, 238, 360)}
  <path d="M326 137C376 137 361 61 411 64C462 66 442 147 418 120C398 91 449 45 494 90L490 95C447 55 407 95 423 116C439 132 449 72 410 71C367 70 388 146 328 145Z"/>
  <g transform="translate(489 89) rotate(52)">
    <path d="M-9 -9H9V11H6V31H-6V11H-9Z"/>
    ${cut('M-5-6H5V-3H-5ZM-5 0H5V3H-5ZM-3 14H3V25H-3Z',flame)}
  </g>
  <path d="M74 194L79 237L107 237L116 198Z"/>
  <path d="M71 188L64 145L155 90L395 123Q407 125 407 134L411 172L323 240L78 199Q72 198 71 188Z"/>
  ${cut('M69 147L156 95L401 128L318 189Z',flame)}
  ${cut('M80 144L157 100L386 130L316 181Z')}
  ${cut('M86 144L158 105L374 132L314 176Z',paper)}
  ${cut('M72 153L316 194L318 230L78 192Z',flame)}
  ${cut('M79 160L310 199L311 204L79 165Z')}
  ${cut('M322 194L402 135L405 169L325 231Z',paper)}
  <g transform="translate(333 196) skewY(-36)">
    ${repeat(9, i => cut(`M${i * 8} 0h5v20l-5 2Z`))}
  </g>
  <g transform="translate(106 172) rotate(9.5)">
    ${hatch(0, 18, 17, 6, 8, -16,ink)}
    <path d="M133 1H191V17H133Z"/>
    ${cut('M139 6H149V12H139ZM154 6H163V12H154ZM169 6H187V12H169Z',paper)}
  </g>
  ${arcadeKey(303,123,.86)}
  ${arcadeKey(271,144,1)}
  ${oval(173,134,56,17)}
  ${oval(173,131,52,14,flame)}
  ${oval(173,129,44,14)}
  ${oval(173,126,38,12,paper)}
  ${oval(173,123,34,12)}
  ${oval(173,120,28,10,paper)}
  ${oval(173,118,25,11)}
  <g class="arcade-stick">
    <path d="M148 61L173 58L184 119Q176 126 164 121Z"/>
    ${cut('M154 65L161 66L172 119L168 118Z',paper)}
    ${oval(150,53,41,41)}
    ${oval(149,51,36,34,flame)}
    ${cut('M120 53Q115 29 145 22Q123 33 125 46ZM132 45Q134 32 150 31Q141 33 137 44Z',paper)}
    <path d="M130 77Q169 82 179 46Q186 83 142 85Z"/>
    ${hatch(146,82,6,4,10,-15,ink)}
  </g>
  ${cut('M48 24L96 54L39 35ZM22 68L94 70L32 82ZM70 111L100 85L61 101ZM202 88L252 70L250 84ZM207 35L255 10L246 4Z',flame)}
  <path d="M49 52L86 60L55 58ZM100 94L81 123L74 120ZM223 54L285 25L279 37ZM224 61L287 57L276 64Z"/>
`);

const emblems = {
  dungeon: 'M-18-11L-7-5L0-17L7-5L18-11L12 10H-12ZM-10 13H10V17H-10Z',
  climber: 'M-20 12L-1-16L8-1L12-6L21 12ZM-8 2L-1-4L4 0L-1-11Z',
  farm: 'M-2 17V5Q-17 6-19-11Q-4-12 1 1Q0-15 19-16Q18 1 4 5V17Z',
  village: 'M-16 9L-3-4H-11L0-19L11-4H4L17 9H3V17H-3V9Z',
  rift: 'M-16-11L0-17L16-11L14 4Q10 13 0 18Q-11 12-14 4ZM0-11V12Q10 6 11-8Z',
  estate: 'M-20 0L0-17L20 0H14V14H3V3H-4V14H-15V0Z',
  tower: 'M-4-5A4 4 0 1 0 4-5A4 4 0 1 0 -4-5M-2 0L-8 16H8L2 0ZM0 5L3 12H-3ZM-8-13Q-20-5-8 3L-6 0Q-13-5-6-10ZM8-13Q20-5 8 3L6 0Q13-5 6-10Z',
  lastshop: 'M-14-13H12V-8H18Q16 0 6 1Q3 5 11 9V13H-12V9Q-4 5-8 0L-14-1ZM-12-9V-6H9V-9Z',
  seal: 'M-13-5A13 13 0 1 0 13-5A13 13 0 1 0-13-5ZM-8-9L-3-6L0-12L3-6L8-9L6 0H-6ZM-10 6L-15 16L-8 14L-4 19L-1 10ZM10 6L15 16L8 14L4 19L1 10Z',
  cork: 'M-7-17H7V-12H5V-6C22 1 15 17 0 17C-15 17-22 1-5-6V-12H-7ZM-2-12V-4Q-9-1-10 4Q-6 0 0 3T10 3Q9-1 2-4V-12Z',
  aisle: 'M-19-5H19L14 13H-14ZM-11-1L-9 9H-6L-7-1ZM-2-1V9H2V-1ZM7-1L6 9H9L11-1ZM-14-7L-5-18L-2-16L-9-7ZM14-7L5-18L2-16L9-7Z',
  wagons: 'M-18 5V-1Q-18-14-6-14H7Q18-14 18-1V5ZM-13 1H-4V-3Q-4-10-9-10Q-13-10-13-3ZM-14 12A5 5 0 1 0-4 12A5 5 0 1 0-14 12ZM4 12A5 5 0 1 0 14 12A5 5 0 1 0 4 12Z',
  boss: 'M-17 10V7Q-12 5-12-2Q-12-12-3-14V-18H3V-14Q12-12 12-2Q12 5 17 7V10ZM-5 12H5A5 5 0 0 1-5 12ZM-9 2L-6 1Q-6-6-3-10Q-9-8-9 2Z',
  'empty-saddle': 'M-12 14C-23-8-11-17 0-17S23-8 12 14H5V10C14-10-1-16-7-5Q-10 0-5 10V14ZM-11-4L-13-3L-12 0L-10-1ZM11-4L13-3L12 0L10-1ZM-2-13V-10H2V-13Z',
  'ferry-hungry': 'M-17-2H17Q15 9 5 11V14H-5V11Q-15 9-17-2ZM-7-5C-15-9-4-11-8-15C0-11-11-9-7-5ZM1-5C-7-10 5-13 0-18C9-13-3-9 1-5ZM9-5C1-9 12-11 8-15C16-11 5-9 9-5Z',
  millwater: 'M-15 6V-9Q-15-15-9-15H-3V-18H3V-15H9Q15-15 15-9V6Q15 10 10 10H9L15 17H9L7 14H-7L-9 17H-15L-9 10H-10Q-15 10-15 6ZM-11-10V-2H-2V-10ZM2-10V-2H11V-10ZM-10 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0ZM6 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0Z',
};

function token(id) {
  return `<g class="arcade-token">
    ${oval(-3,4,30,30)}
    ${oval(0,0,30,30)}
    ${oval(0,0,26,26,flame)}
    ${oval(0,0,22,22)}
    ${oval(0,0,20,20,paper)}
    <path fill-rule="evenodd" d="${emblems[id]}"/>
    ${cut('M-23 2Q-24-19-3-24Q-22-17-23 2Z',paper)}
  </g>`;
}

export function gameToken(id) {
  return print('arcade-toss',186,92,`
    <path d="M16 78Q42 7 96 35Q45 15 21 81ZM30 76Q52 30 76 42Q53 36 35 76Z"/>
    ${cut('M151 19L170 4L174 11ZM159 33L185 30L185 37ZM155 53L178 62L175 68ZM58 19L53 9L61 8Z',flame)}
    <g transform="translate(120 42)">${token(id)}</g>
  `);
}

// The dragon guards the glowing seal. Its breath expands from the mouth.
const dungeon = `
  ${earth(42,275,408)}
  <path d="M301 140Q391 103 424 30Q406 98 375 117Q450 88 466 56Q454 127 410 135L458 138L388 166L434 185L363 191L389 219Q379 242 411 272H225Q327 221 277 166Z"/>
  ${cut('M294 146Q398 101 408 72Q377 134 294 158ZM355 146L444 94Q406 148 355 146ZM346 164L419 155L375 172Z',flame)}
  ${cut('M283 144Q382 156 366 218Q358 247 391 272H245Q305 222 283 144Z',flame)}
  ${cut('M286 168Q350 203 282 271H249Q305 223 286 168Z',paper)}
  ${repeat(5,i=>cut(`M${282+Math.round(14*Math.sin(i*.95))} ${200+i*14}q44 11 52 4q-9 13-54 1Z`))}
  ${repeat(3,i=>repeat(3,k=>cut(`M${319 + i*13 - k*4} ${204 + k*18 + i*2}q6 14 14 -3q-5 24-14 3Z`)))}
  <path d="M269 91L275 27L297 72L325 24L322 77L381 54L335 118L345 149L315 196L271 219L211 209L203 184L245 181L271 153L157 165L147 128L161 110L194 121L233 90Z"/>
  ${cut('M274 99L261 124L327 105L334 149L302 191L264 211L215 203L211 191L250 186L287 146L164 157L154 128L164 119L196 129L242 94Z',flame)}
  ${cut('M225 118L276 96Q274 134 225 118Z')}
  <path d="M170 160L187 189L215 184L233 194L262 172L271 148Z"/>
  ${cut('M238 117L267 106Q261 125 238 117ZM280 85L281 56L294 81ZM305 78L317 55L312 83ZM317 94L361 69L330 103ZM175 163L187 182L194 161ZM201 160L214 174L217 159ZM232 156L241 169L246 156ZM224 185L230 174L237 185Z',paper)}
  ${oval(256,114,4,7)}
  ${oval(167,136,5,8)}
  ${hatch(264,139,9,6,11,-14,ink)}
  <path d="M263 206Q308 181 312 157Q309 193 263 206ZM178 147L239 134L190 149Z"/>
  <g class="arcade-flame">
    ${cut('M236 175C171 166 120 203 43 129Q43 165 78 177Q34 170 14 186Q76 188 98 208Q75 203 58 216Q143 249 178 200Q125 247 123 261Q210 238 192 203Q190 186 236 175Z',flame)}
    ${cut('M200 180Q179 183 160 198Q136 221 94 195Q129 204 138 193Q109 189 95 174Q129 190 154 182Z',paper)}
    <path d="M104 166Q85 156 69 111Q92 139 104 166ZM81 230L36 255L64 235ZM69 200L34 203L45 211Z"/>
  </g>
  ${cut('M71 108L42 77L45 91ZM98 124Q86 95 95 75Q103 93 98 124ZM27 135L4 121L14 134Z',flame)}
`;

// A weather flag at ledge 28 and a loop of rope following the route to the summit.
const climber = `
  ${earth(37,278,416)}
  ${oval(207,135,91,91,flame)}
  ${repeat(6,i=>cut(`M92 ${126+i*12}H${229+i*11}L91 ${128+i*13}Z`,paper))}
  <path d="M16 277L56 226L81 219L131 136L187 210L259 53L302 126L323 130L351 197L374 160L459 277Z"/>
  ${cut('M35 269L62 232L89 224L130 148L108 209L138 183L99 259L145 211L149 218L114 269Z M157 269L217 173L211 183L259 65L278 107L264 96L238 153L271 125L221 215L240 194L192 269Z M286 112L309 158L319 144L356 239L315 177L318 194L297 149Z M370 180L350 214L372 190L414 244L382 190L404 219Z',paper)}
  <path d="M259 73L251 4L256 3L264 69Z"/>
  <g class="arcade-flag">
    ${cut('M255 8Q294-3 326 14T404 12L385 32L402 51Q371 73 327 54T260 48Z',flame)}
    <path d="M257 8Q297-6 326 11Q355 24 402 11Q368 32 323 15Q294 1 257 12Z"/>
    ${hatch(265,44,7,6,-4,-18,ink)}
  </g>
  ${hatch(141,261,8,7,23,-36)}
  ${hatch(309,268,9,8,-23,-33)}
  ${cut('M205 274Q252 214 295 230C350 242 314 280 305 250C293 207 266 208 253 187S291 147 276 126L261 85L280 124C301 160 244 163 261 187S309 216 310 248C315 265 335 239 294 236Q251 226 211 274Z',flame)}
  <path d="M53 64Q70 55 89 64Q96 43 116 52Q93 54 90 73Q77 60 53 64ZM50 95Q63 91 68 98Q75 85 88 90Q73 92 70 105Z"/>
  ${cut('M340 93L382 75L377 86ZM362 116L452 102L441 110ZM403 145L448 134L434 145Z',flame)}
`;

const farm = `
  ${earth(33,273,414)}
  <path d="M266 251Q179 257 121 154Q107 119 70 137Q97 98 140 120Q111 66 47 114Q58 65 117 60Q75 43 42 78C89-17 219 54 217 140Z"/>
  ${cut('M79 43C170 15 178 88 211 142Q168 58 79 43ZM64 86Q135 26 183 147Q133 62 64 86ZM87 123Q151 103 164 176Q123 121 87 123Z',flame)}
  ${cut('M126 43Q199 57 189 132Q171 59 126 43ZM95 71Q144 76 155 121Q120 76 95 71Z',paper)}
  <path d="M219 222L232 258L205 268L238 266L262 272L245 257L237 219ZM286 215L307 258L272 264L306 265L335 272L317 258L307 210Z"/>
  <path d="M147 126L224 151Q260 156 273 98L340 83Q370 159 347 201Q290 290 174 213L129 208L160 189L123 177L153 172L115 145Z"/>
  ${cut('M151 144L199 166Q269 169 279 105L334 95Q369 157 342 191Q285 280 179 204L155 201L193 193L153 177L189 180Z',flame)}
  ${cut('M271 104Q253 172 180 156Q230 192 287 168L275 186L303 167L307 194L325 159L346 169L333 106Z',paper)}
  <path d="M217 151Q250 154 270 114Q257 151 217 151ZM243 146L277 99Q267 125 266 135ZM271 148L286 123L280 147ZM285 149L300 130L295 147ZM301 145L312 131L310 146ZM252 189Q211 207 179 199Q270 255 297 194Q284 161 252 189Z"/>
  ${repeat(6,i=>cut(`M${197+i*12} ${203-i}q24 17 32 15q-21 2-32-15Z`,paper))}
  <g class="arcade-rooster">
    <path d="M270 123Q271 71 289 61C238 21 294 32 303 42C294 7 322 3 330 40C346 4 389 19 353 52L369 69L398 82L362 94Q380 151 345 122Q342 147 322 122Z"/>
    ${cut('M292 57C255 30 293 40 312 53C291 23 313 2 328 49C345 20 371 15 348 52L334 67Z M344 94Q376 132 346 109Q341 132 329 113Z',flame)}
    ${cut('M276 122Q271 54 327 58Q368 59 354 90Q333 123 318 98L318 122L308 101L303 125L290 110Z',paper)}
    ${oval(338,77,9,9)}
    ${oval(341,74,3,3,paper)}
    ${cut('M360 72L388 82L357 87Z',flame)}
    <path d="M404 54L454 23L448 37ZM415 77L471 72L465 84ZM410 101L456 122L444 124Z"/>
  </g>
  ${repeat(2,i=>`<g transform="translate(${96+i*307} 273) rotate(${i ? 11:-18})">
    <path d="M0 0L-4-112L5-114L3 0ZM2 -45L-31 -81L-28 -63L3 -32ZM4 -23L27 -62L21 -38L2 -12Z"/>
    ${repeat(4,j=>cut(`M1 ${-59-j*13}q-22 -7 -18 -21q13 3 18 21q17 -7 15 -22q-13 4-15 22Z`,flame))}
  </g>`)}
`;

function spruce(x, y, scale) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M-6 0V-34L-55-24L-28-76L-44-68L-16-126L-30-118L0-191L29-121L15-127L46-69L27-77L57-27L6-34V0Z"/>
    ${cut('M0-178L-21-127L-10-138L-13-125L7-144ZM-9-117L-36-79L-11-93L-20-81L1-97L16-91L6-110ZM-15-72L-43-33L-16-47L-22-36L2-51L19-42L7-62Z',paper)}
  </g>`;
}

const village = `
  ${earth(20,274,440)}
  ${oval(179,136,88,89,flame)}
  ${spruce(109,240,.92)}${spruce(61,262,.63)}${spruce(386,257,1.17)}${spruce(431,270,.58)}
  <path d="M145 155L147 260L320 272L363 250V144L251 102Z"/>
  ${cut('M151 172L227 105L306 166L312 263L155 254Z',flame)}
  ${hatch(173,244,11,11,-8,-29,ink)}
  <path d="M264 131V70H307V135ZM258 78V64H316V81Z"/>
  ${cut('M269 81H285V114H269ZM262 67H313V71H262Z',paper)}
  <g class="arcade-smoke">
    <path d="M277 61C249 33 350 33 308 9Q370 31 302 44Q260 52 277 61ZM295 59Q287 50 328 43Q297 54 295 59Z"/>
    ${cut('M264 50Q223 27 308 16Q259 28 264 50Z',flame)}
  </g>
  <path d="M111 173L216 74L323 100L390 175L305 187L226 116L141 181Z"/>
  ${cut('M119 169L218 82L319 107L368 160L306 166L222 96L141 173Z',paper)}
  <path d="M218 81L306 169L350 164L309 160ZM270 120L313 122L278 126ZM288 139L350 147L294 144ZM135 181L166 143L152 168Z"/>
  ${cut('M188 157L225 125L257 157Z')}
  ${cut('M213 162H259V257H214Z')}
  ${cut('M220 172H249V248H220ZM162 181H199V220H162ZM271 182H300V221H271Z',paper)}
  <path d="M177 176H183V226H177ZM156 197H204V202H156ZM281 179H287V224H281ZM268 198H305V203H268ZM239 206H246V213H239Z"/>
  ${cut('M321 191L338 185V221L321 228ZM345 187L355 182V211L345 219Z',flame)}
  ${cut('M22 259Q110 222 223 255Q301 278 377 249L409 271L24 273Z',paper)}
  <path d="M14 261Q95 211 251 261Q83 225 14 261ZM250 272Q384 220 447 269Q378 235 250 272Z"/>
  ${repeat(8, i=>oval(35 + i*54,35 + i*31 % 75,3,3,i%2?ink:flame))}
`;

const rift = `
  ${earth(50,276,373)}
  ${cut('M134 249L59 180L74 210L14 188L68 232L36 241ZM315 246L379 183L374 205L464 164L408 216L456 215L420 244Z',flame)}
  ${[1,-1].map(sign=>`<g transform="translate(240 134) scale(${sign} 1) rotate(-49)">
    <g class="arcade-sword">
      <path d="M0-195L24-151L20 75H54L64 64L69 72L61 95H13V161L25 173L0 193L-25 173L-11 160V95H-59L-66 72L-59 65L-50 75H-19L-24-170Z"/>
      ${cut('M0-181L16-147L13 75H-11L-17-166Z',paper)}
      ${cut('M0-165L9-143L8 66L-4 67Z')}
      ${cut('M-53 80H55V89H-53ZM0 162L14 173L-1 185L-15 173Z',flame)}
      ${repeat(7,i=>cut(`M-7 ${101+i*8}l15 -4v3l-15 3Z`,paper))}
    </g>
  </g>`).join('')}
  <path d="M111 79L238 29L369 79L361 144Q346 234 241 272Q136 231 118 151Z"/>
  ${cut('M120 84L238 40L360 83L351 150Q329 232 241 261Q144 223 126 151Z',flame)}
  <path d="M136 93L238 54L344 92L337 145Q322 210 241 245Q158 212 143 147Z"/>
  ${cut('M242 63L336 96L330 145Q310 208 242 233Z',paper)}
  ${cut('M235 89L193 135L235 211ZM247 89L290 135L247 211Z',flame)}
  ${cut('M231 106L202 136L231 132Z',paper)}
  <path d="M254 133L282 138L254 185Z"/>
  ${repeat(6,i=>cut(`M${154+i*5} ${109+i*12}l37 -10l-35 16Z`,paper))}
  ${repeat(6,i=>cut(`M${325-i*5} ${109+i*12}l-34 -11l32 17Z`))}
  ${cut('M228 21L217 1H229ZM251 21L256 1L267 3ZM166 37L146 18L164 17ZM309 40L326 8L337 18Z',flame)}
`;

function die(x, y, size) {
  return `<g transform="translate(${x} ${y}) scale(${size})">
    <g class="arcade-die">
      <path d="M-47-30L12-48L52-22L46 36L-11 56L-55 26Z"/>
      ${cut('M-42-27L11-42L43-23L-6-5ZM-41-20L-11 2L-14 45L-49 23Z',paper)}
      ${cut('M-4 0L45-16L39 31L-8 47Z',flame)}
      ${oval(3,-24,8,5)}
      ${oval(-34,-2,5,6)}${oval(-30,12,5,6)}${oval(-24,27,5,6)}
      ${oval(7,8,5,5)}${oval(30,0,5,5)}${oval(6,31,5,5)}${oval(29,23,5,5)}
    </g>
  </g>`;
}

const estate = `
  ${earth(38,276,403)}
  <path d="M118 262L101 130L245 108L263 228L319 225L322 273Z"/>
  ${cut('M125 264L108 139L235 118L256 266Z',paper)}
  <g transform="translate(178 148) rotate(-7)">
    <path d="M-113-57L-68-96H65L108-56Z"/>
    ${cut('M-100-60L-65-90H62L98-60Z',flame)}
    ${hatch(-62,-64,10,11,10,-21,ink)}
    <path d="M-113-58H108V-22Q89-1 72-18Q53 1 35-18Q17 1 -1-18Q-18 1 -37-18Q-53 0-73-18Q-93 2-113-18Z"/>
    ${repeat(6,i=>cut(`M${-107+i*36} -53h29v32q-13 18 -29 0Z`,i%2?paper:flame))}
    <path d="M-60 5H-3V107H-60ZM4 5H56V83H4Z"/>
    ${cut('M-54 11H-10V57H-54ZM9 11H51V75H9Z',flame)}
    ${cut('M-50 15H-38L-50 42ZM-24 26L-28 48L-41 47ZM14 36L34 16H14Z',paper)}
    ${oval(-19,69,5,5,paper)}
  </g>
  ${die(299,203,1.22)}
  ${die(387,112,.93)}
  ${cut('M361 177L408 254L386 243ZM416 177L440 205L433 213ZM270 52L335 75L291 42ZM312 30L342 60L327 20Z',flame)}
  <g transform="translate(76 223) rotate(-14)">
    ${repeat(4,i=>`<g transform="translate(0 ${i*12})">${oval(0,6,40,12)}${oval(0,2,40,12)}${oval(0,1,35,8,flame)}${hatch(-26,15,9,6,2,-4,paper)}</g>`)}
  </g>
  <g transform="translate(46 203) rotate(-15)">${token('estate')}</g>
`;

// The roof beacon over a block of flats. Three windows have turned red.
const tower = `
  ${earth(30,276,420)}
  ${oval(248,146,108,108,flame)}
  ${hatch(108,192,14,16,61,-43)}
  <path d="M33 274V208H71V169H93V198H132V228H360V184H380V136H406V158H420V231H447V274Z"/>
  ${hatch(39,268,13,7,0,-43)}
  ${hatch(361,271,12,7,0,-29)}
  <path d="M128 275V124L244 98L337 119V275ZM175 113V93L217 85V112ZM305 117V71H310V117Z"/>
  ${cut('M135 133L241 109V271H135Z',paper)}
  ${cut('M248 109L330 126V269H248Z',flame)}
  ${repeat(4, row => repeat(3, col => `<g transform="translate(${144 + col * 33} ${139 + row * 32 - col * 4}) skewY(-7)">
    <path d="M0 0H22V25H0Z"/>
    ${cut('M4 4H17V17H4Z', [2, 4, 9].includes(row * 3 + col) ? flame : paper)}
    <path d="M9 2H12V18H9ZM2 8H20V10H2Z"/>
  </g>`))}
  ${repeat(4, row => repeat(3, col => cut(`M${256+col*24} ${127+row*33+col*5}l16 3v23l-16-2z`)))}
  <path d="M219 105L241 35H247L269 111L261 108L244 53L227 103ZM227 77L256 95L257 88L231 71ZM233 69L253 63L258 69L228 76ZM200 97L185 47L188 46L204 96Z"/>
  ${oval(244,34,11,11)}${oval(244,34,6,6,paper)}
  <g class="arcade-signal">
    ${[-1, 1].map(dir => `<g transform="translate(244 34) scale(${dir} 1)">
      ${cut('M18-21Q41 0 18 21Q31 0 18-21ZM34-31Q69-2 34 33Q58-1 34-31ZM55-33Q98 1 54 43Q86 1 55-33Z',flame)}
    </g>`).join('')}
  </g>
  <g transform="translate(381 231) rotate(8)">${token('tower')}</g>
`;

// A smith’s hammer, an anvil and a potion waiting for the party.
const lastshop = `
  ${earth(34,276,405)}
  <path d="M82 152H309V177H356Q342 218 267 221Q258 246 294 254V275H120V254Q171 235 134 207L82 201Z"/>
  ${cut('M88 159H301V173H88ZM282 195L342 183Q322 202 282 205ZM130 260H286V267H130Z',flame)}
  ${hatch(98,192,13,7,9,-14)}
  ${cut('M156 201Q207 234 151 255Q186 230 156 201ZM257 218Q232 246 267 250Q245 237 257 218Z',paper)}
  <g class="arcade-hammer">
    <path d="M162 103L351 14L366 36L176 116Z"/>
    ${cut('M176 101L348 20L352 26L182 108Z',flame)}
    <g transform="translate(169 91) rotate(-24)">
      <path d="M-39-57H39V-25H31V23H39V52H-39V23H-31V-25H-39Z"/>
      ${cut('M-32-50H31V-34H-32ZM-31 30H31V45H-31Z',flame)}
      ${hatch(-22,17,7,6,6,-36)}
    </g>
  </g>
  ${cut('M106 141L43 122L56 109ZM107 125L79 69L67 80ZM217 141L254 83L267 97ZM240 141L299 118L300 135Z',flame)}
  <g transform="translate(388 224) rotate(12)">
    <path d="M-20-79H20V-63H14V-42C75-20 61 48 0 48C-61 48-75-20-14-42V-63H-20Z"/>
    ${cut('M-8-64H8V-37C63-20 51 41 0 41C-51 41-63-20-8-37Z',paper)}
    ${cut('M-41-6Q-21-12 1-4T41-5C44 44-43 54-41-6Z',flame)}
    ${oval(-23,9,6,6,paper)}${oval(-8,21,3,3,paper)}
  </g>
  <g transform="translate(86 243) rotate(-9)">${token('lastshop')}</g>
`;

// Twin watchtowers flank the open gates. The fourth seal hangs from the arch.
const seal = `
  ${earth(27,276,431)}
  ${oval(238,133,98,98,flame)}
  ${repeat(6,i=>cut(`M104 ${81+i*15}h122l-117 5Z`,paper))}
  <path d="M249 141V15H254V141Z"/>
  ${cut('M254 23C301 46 319 7 367 27L338 42L365 63C323 47 296 83 254 58Z',flame)}
  <path d="M251 44Q304 50 326 34Q302 56 251 50ZM30 275V218H61V190H414V225H455V275Z"/>
  ${[75,321].map(x=>`<g transform="translate(${x} 0)">
    <path d="M0 277V106L-10 95V48H10V65H28V47H47V65H64V48H84V95L74 106V277Z"/>
    ${cut('M-3 75H77V87H-3ZM8 108H43V268H8Z',paper)}
    ${cut('M52 108H66V268H52Z',flame)}
    <path d="M19 137Q24 117 30 137V161H19ZM19 203Q24 183 30 203V227H19ZM5 177L44 172V180H5Z"/>
    ${hatch(7,95,10,7,3,-6)}
  </g>`).join('')}
  <path d="M134 276V128H171V144H195V121H225V143H249V121H279V144H303V128H337V276H280V232Q279 198 235 179Q191 198 190 232V276Z"/>
  ${cut('M144 154H326V162H144ZM146 172H202Q167 195 172 264H149ZM323 172H268Q303 195 298 264H321Z',paper)}
  ${hatch(151,258,3,7,2,-34,ink)}${hatch(303,258,3,7,2,-34,ink)}
  ${cut('M202 232Q204 205 235 192Q266 205 268 232L256 220V271L235 255L213 271V220Z',flame)}
  <g transform="translate(235 214) scale(1.18)">${token('seal')}</g>
`;

// A cork pops free from a flask of swirling tonic.
const cork = `
  ${earth(37,275,408)}
  <path d="M165 66H256V92H242V128C358 179 332 277 211 277C90 277 64 179 179 128V92H165Z"/>
  ${cut('M172 73H249V84H172ZM188 93H233V134C341 183 318 268 211 268C103 268 80 183 188 134Z',paper)}
  ${cut('M118 196C174 156 226 233 302 191C324 286 93 288 118 196Z',flame)}
  ${cut('M196 103H227V130Q200 120 196 103ZM128 191Q139 167 181 151Q145 174 128 191ZM149 238Q236 265 286 218Q250 273 149 238Z')}
  ${oval(154,208,10,10,paper)}${oval(180,224,5,5,paper)}
  ${oval(249,171,11,11,flame)}${oval(222,146,5,5,flame)}
  <g transform="translate(185 29) rotate(-17)">
    <path d="M-30-16H30L21 19H-21Z"/>
    ${cut('M-22-10H22L16 12H-16Z',flame)}
    ${hatch(-15,12,6,5,6,-12,ink)}
  </g>
  ${cut('M133 86L62 69L74 53ZM150 53L105 11L132 18ZM260 52L294 6L310 14ZM270 68L341 36L334 55ZM270 83L322 95L318 106Z',flame)}
  <path d="M105 262Q13 260 20 180Q102 184 105 262ZM318 243Q308 129 389 122Q398 185 318 243ZM315 255Q364 186 452 212Q419 275 315 255Z"/>
  ${cut('M40 202L95 249Q54 226 40 202ZM331 215L377 139Q368 176 331 215ZM338 244L433 219Q398 239 338 244Z',paper)}
  <g transform="translate(353 242) rotate(14)">${token('cork')}</g>
`;

// A baguette, apple and milk carton lean into a fast corner at checkout.
const aisle = `
  ${earth(38,274,410)}
  ${cut('M27 144L124 131L128 146ZM49 172L133 165L137 172ZM21 207L148 189L156 203ZM75 236L132 221L136 230Z',flame)}
  <g transform="translate(175 90) rotate(-25)">
    <rect x="-32" y="-82" width="64" height="174" rx="32"/>
    <rect x="-25" y="-75" width="50" height="156" rx="25" fill="${flame}"/>
    ${repeat(4,i=>cut(`M-22 ${-40+i*24}q12-16 38-18q-10 14-38 18Z`,paper))}
  </g>
  <g transform="translate(322 89) rotate(15)">
    <path d="M-44 82V-31L-21-55V-70H45V-55L56-31V82Z"/>
    ${cut('M-37-23H19V77H-37ZM-32-31L-16-49H32L20-31Z',paper)}
    ${cut('M27-23H49V77H27ZM-15-63H38V-56H-15Z',flame)}
  </g>
  <path d="M207 54Q243 37 258 66Q264 35 292 29Q287 63 259 72L260 91H253L252 72Q223 84 207 54Z"/>
  ${oval(235,115,44,43)}${oval(273,115,43,43)}
  ${oval(235,115,37,36,flame)}${oval(273,115,36,36,flame)}
  ${cut('M209 107Q216 83 236 86Q218 94 209 107Z',paper)}
  <path d="M35 60H98L114 104L404 93L368 193L155 210L162 228H355V239H151L88 72H35Z"/>
  ${cut('M121 114L389 104L360 184L152 199Z',flame)}
  ${repeat(10,i=>cut(`M${134+i*25} ${122-i}l17-1l${17-i*5} 62l-14 1Z`,paper))}
  <path d="M137 151L373 140V147L137 159Z"/>
  ${[177,329].map(x=>oval(x,253,22,22)+oval(x,253,12,12,paper)+oval(x,253,6,6)).join('')}
  <g transform="translate(395 230) rotate(8)">${token('aisle')}</g>
`;

// A striped caravan rolls down to the landing. Both wheels have carved spokes.
const wagons = `
  ${earth(23,274,430)}
  ${oval(369,104,76,76,flame)}
  ${repeat(5,i=>cut(`M${327+i*7} ${97+i*14}h152l-145 5Z`,paper))}
  <path d="M353 210L345 158L375 121L353 134L375 109L357 117L383 66L408 117L391 109L416 140L395 129L424 165L391 151L391 217ZM28 207L53 160L36 169L67 110L93 160L79 155L108 205Z"/>
  <path d="M80 177V127Q78 44 151 44H280Q359 43 359 126V202L434 237L429 248L341 208H81Z"/>
  ${cut('M151 52H277Q350 51 350 124V158H227V125Q227 72 190 52ZM90 162V129Q90 55 151 55Q217 55 217 129V162Z',paper)}
  ${repeat(3,i=>cut(`M${196+i*41} 53h22q44 18 44 76v29h-22v-33q0-47-44-72Z`,flame))}
  <path d="M110 171V128Q110 75 151 75Q194 75 194 128V171ZM89 151L219 149V165H89Z"/>
  ${cut('M119 143V125Q119 86 150 86L138 141ZM184 143V125Q184 86 154 86L166 141ZM90 171H348V198H90Z',flame)}
  ${hatch(103,192,29,8,6,-15,ink)}
  ${[136,300].map(x=>`<g transform="translate(${x} 226)">
    ${oval(0,0,48,48)}${oval(0,0,39,39,paper)}
    ${repeat(8,i=>`<path transform="rotate(${i*45})" d="M-4-39H3L6 0H-6Z"/>`)}
    ${oval(0,0,17,17)}${oval(0,0,9,9,flame)}
  </g>`).join('')}
  <path d="M32 63Q41 58 50 68Q55 50 82 54Q62 55 53 77Q44 65 32 63ZM70 31Q88 30 98 39Q109 17 133 21Q113 24 100 48Q88 35 70 31Z"/>
  <g transform="translate(225 241) rotate(-8)">${token('wagons')}</g>
`;

// Keep this list in the same order as the three-by-three Lyv! portrait sheet.
const roster = [
  ['jinra', 'Jinra', 'Hollow Bell', 'Bell Palm', 'Thunder Heel'],
  ['vey', 'Vey', 'Jade Abyss', 'Ghost Step', 'Dusk Reversal'],
  ['brann', 'Brann', 'The Red Quarry', 'Quarry Break', 'Chain Haul'],
  ['sova', 'Soryn', 'The White Exile', 'Frost Veil', 'Rime Spear'],
  ['raze', 'Razek', 'Furnace of Ash', 'Cinder Wheel', 'Slag Trail'],
  ['varro', 'Varro', 'Crimson Reliquary', 'Blood Pact', 'Crimson Orbit'],
  ['silt', 'Silt', 'The Drowned Sun', 'Riptide Rend', 'Sun Snare'],
  ['morrow', 'Morrow', 'Wolfpine Pass', 'Moon Hunt', 'Pack Howl'],
  ['orrin', 'Orrin', 'The Iron Verdict', 'Execution Arc', 'Last Appeal'],
];

const fighterList = `<section class="fighter-roster" id="fighters" aria-labelledby="fighters-title">
  <h3 id="fighters-title">Choose a fighter</h3>
  <p>Open any arena in your browser. Use <kbd>E</kbd> at 40 meter or <kbd>R</kbd> at 60. Open the move list to see which heights each attack covers.</p>
  <nav aria-label="Fighters and arenas">${roster.map(([id, name, arena, skill, alternate], i) => `
    <a href="./assets/games/boss/play.html?champion=${id}">
      <span style="background-position:${i % 3 * 50}% ${Math.floor(i / 3) * 50}%" aria-hidden="true"></span>
      <strong>${name}</strong><small>${arena}</small><small>E · ${skill}</small><small>R · ${alternate}</small>
    </a>`).join('')}
  </nav>
</section>`;

// A mill wheel dips beneath the arches carrying the first night tram.
const millwater = `
  ${earth(24,264,432)}
  <path d="M34 237V108L102 51L181 112V237ZM45 91V49H65V76Z"/>
  ${cut('M41 117L102 66L174 121V229H41Z',paper)}
  ${cut('M18 118L102 42L197 119L185 128L102 61L28 130Z',flame)}
  ${cut('M96 81H108V96H96ZM53 131H75V164H53ZM53 180H75V230H53Z')}
  ${hatch(49,231,13,9,10,-8)}
  ${oval(153,191,72,72)}${oval(153,191,64,64,paper)}
  ${repeat(12,i=>`<g transform="translate(153 191) rotate(${i*30})">
    <path d="M-6 1L-3-59H-12V-72H14V-59H3L6 1Z"/></g>`)}
  ${oval(153,191,21,21)}${oval(153,191,13,13,flame)}
  ${cut('M214 173H460V253H446C445 183 354 176 351 255H326C324 181 237 185 236 253H215Z')}
  ${hatch(230,188,25,9,7,-8)}
  ${cut('M241 255L306 249L288 256ZM354 240L398 236L380 241ZM368 255L441 249L410 256Z',flame)}
  <path d="M256 162V104Q256 84 276 84H409Q431 84 431 105V162ZM310 78L341 54L371 78H361L341 64L320 78Z"/>
  ${cut('M263 153V105Q263 92 276 92H409Q424 92 424 105V153Z',flame)}
  ${repeat(5,i=>`<g transform="translate(${271+30*i} 100)"><path d="M0 0H24V32H0Z"/>${cut('M4 4H20V28H4Z',paper)}</g>`)}
  ${cut('M267 142H420V146H267Z',paper)}
  ${repeat(2,i=>oval(284+119*i,163,12,12)+oval(284+119*i,163,5,5,paper))}
  ${cut('M208 45L457 55L455 60L211 49Z')}
  <g transform="translate(222 78) rotate(8)">${token('millwater')}</g>
`;

// A riderless horse returns to the abbey. The vacant saddle still bears the duke’s seal.
const emptySaddle = `
  ${earth(18,259,445)}
  ${oval(206,131,107,107,flame)}
  ${cut('M29 180L52 167V105L73 38L90 105V149L109 122L145 169V206L72 186L31 217ZM391 180V110H403V120H414V110H426V120H437V110H448V172L465 185V226Z')}
  ${cut('M65 122V108Q71 90 77 108V122ZM67 152V133H76V152ZM403 139H410V160H403ZM430 139H437V160H430Z',paper)}
  ${cut('M18 224Q103 155 208 211Q343 136 463 215L453 247Q352 191 202 240Q110 192 20 247Z')}
  ${hatch(30,241,11,8,25,-34)}
  ${hatch(345,220,12,8,11,-36)}
  <g stroke="${paper}" stroke-width="7" stroke-linejoin="round" paint-order="stroke fill">
    <path d="M228 149L233 191L214 250L232 255L257 180L263 157ZM307 159L330 198L374 205L383 189L371 181L358 190L344 183L342 139Z"/>
    <path d="M158 130C133 109 117 122 103 151L79 200L105 184L99 211C128 199 129 149 158 147C142 175 172 191 154 215L128 247L145 256L192 202L209 176Q242 187 277 176L305 201L302 246L319 255L328 189L306 167Q333 148 325 112L344 98L370 120L389 116L392 102L361 64L360 34L347 51L334 30L331 53Q296 55 270 89L258 112C212 124 182 101 158 130Z"/>
  </g>
  ${cut('M322 64L294 104L302 79L278 108Q286 78 322 64ZM362 79L383 101L359 86ZM326 132Q321 156 298 163L284 185L278 179ZM162 144Q173 118 201 122L176 135ZM307 204L311 227L315 191ZM142 233L175 202L161 224Z',paper)}
  ${oval(350,74,3,2,paper)}
  ${cut('M321 56L326 54L350 95L373 85L376 89L355 99Q285 145 239 116L240 112Q286 137 340 95Z',flame)}
  ${cut('M188 109Q199 115 258 109L257 153L224 171L194 155Z',paper)}
  ${cut('M194 117Q215 123 252 115L252 150L225 165L199 153Z',flame)}
  ${cut('M182 97Q190 88 199 104Q222 112 249 99L256 87L265 89L255 117Q222 128 190 114Z')}
  ${cut('M227 121L232 120L226 157H231L235 173H211L216 157H220ZM218 161L216 169H230L227 161Z')}
  ${hatch(262,159,4,7,7,-25)}
  ${cut('M19 70L27 56L48 52L27 65ZM386 42L408 47L445 31L409 55Z')}
  <g transform="translate(422 75) rotate(10)">${token('empty-saddle')}</g>
`;

// A breakfast ferry steaming past a bowl of egg noodles.
const ferryHungry = `
  ${oval(348,114,80,80,flame)}
  ${cut('M201 177H462L423 221H233ZM222 174V132H416V174ZM264 130V92H365V130ZM256 88H379V96H256Z')}
  ${cut('M232 80H252V130H232ZM230 75H254V83H230ZM387 80V132H383V80Z')}
  ${cut('M387 80L441 93L387 105Z',flame)}
  ${cut('M237 70C258 42 194 61 216 23C210 46 264 35 237 70ZM245 60Q257 46 241 41Q263 44 245 60Z')}
  ${repeat(4,i=>cut(`M${274+i*22} 101h15v18h-15Z`,paper))}
  ${repeat(8,i=>cut(`M${234+i*22} 141h15v22h-15Z`,paper))}
  ${cut('M225 184H445L439 191L230 188Z',paper)}
  ${repeat(6,i=>oval(280+i*24,203,5,5,paper))}
  ${cut('M190 209Q270 235 455 211L430 228H198Z',paper)}
  ${repeat(3,i=>cut(`M168 ${219+i*16}q36-12 71 0t74 0t74 0t80-1q-31 17-79 7t-74-2t-74 1t-72-5Z`))}
  ${cut('M19 172H274Q260 247 181 263V278H110V263Q31 245 19 172Z',paper)}
  ${cut('M24 175H269Q249 243 175 260V274H116V260Q42 240 24 175Z')}
  ${cut('M40 191H252Q229 239 168 252H122Q61 232 40 191Z',flame)}
  ${hatch(89,234,8,9,18,-37)}
  ${oval(146,174,123,33)}
  ${oval(146,174,114,26,paper)}
  ${oval(146,176,104,19)}
  ${cut('M71 69L194 13L198 21L73 73ZM72 82L202 33L205 41L73 86Z')}
  ${repeat(5,i=>cut(`M${83+i*10} ${66-i*4}c26 42-18 72 5 ${115+i*4}l-5 2c-27-47 15-78-5-113Z`))}
  ${oval(184,169,37,23,paper)}
  ${oval(184,169,33,20)}
  ${oval(184,168,29,17,paper)}
  ${oval(184,168,16,11,flame)}
  <g transform="translate(46 106) rotate(9)">${token('ferry-hungry')}</g>
`;

const scenes = {dungeon, climber, farm, village, rift, estate, tower, lastshop, seal, cork, aisle, wagons, millwater, 'empty-saddle': emptySaddle, 'ferry-hungry': ferryHungry};

export function gameScene(id) {
  if (id === 'boss') return fighterList;
  return print('arcade-scene', 480, 305, scenes[id]);
}
