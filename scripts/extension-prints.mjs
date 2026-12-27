// Two-colour plates for the guides. Keep each print local to the extension
// it describes so a guide never ships the other five drawings.
import { ink, paper, spot as orange, repeat, print } from './ink-marks.mjs';

const plates = {};

export function extensionPrints(name, content) {
  const render = plates[name];
  if (!render) return content;
  const [portrait, stamp] = render();
  const finish = 'stroke-linecap="round" stroke-linejoin="round"';
  return content
    .replace(/<header class="addon-doc-intro">[\s\S]*?(?=<\/header>)/, intro => intro + print('extension-portrait', '0 0 480 290', portrait, finish))
    .replace(/<aside\b[\s\S]*?<\/aside>/, aside =>
      `<div class="extension-column"><div class="extension-rail">${aside}</div>${print('extension-stamp', '0 0 240 140', stamp, finish)}</div>`);
}


// Short cuts into an ink plate. The alternating tips keep the hatch irregular.
function cuts(count, x, y, step, height, color=paper) {
  return `<path fill="${color}" d="${repeat(count, i =>
    `M${x+i*step} ${y}l${step*.39} 0 -3 ${height-i%3}Z`)}"/>`;
}

function sparks(x, y, angle=0) {
  return `<path transform="translate(${x} ${y}) rotate(${angle})" fill="${orange}" d="M0 0L23 -20L29 -10L3 4ZM6 12L48 8L46 20L6 16ZM5 24L30 32L26 40L2 27Z"/>`;
}

const note = `<path d="M0 0v-36q16 12 12 21q1 -14 -16 -21v27C-21 -12 -28 8 -10 7Q-1 6 0 0Z"/>`;

// The record is spinning, the gramophone horn scatters notes.
plates['addons/akustia'] = () => [`
  <path d="M90 266Q260 260 400 268Q372 273 94 269Z"/>
  <g transform="translate(0 1)">
    <path d="M140 245h41l-8 22h-25Zm162 0h42l-6 22h-28Z"/>
    <path d="M133 203L367 202L354 221V242L368 254L118 254L134 238V221L119 204Z"/>
    <path fill="${orange}" d="M137 218H349V238H137Z"/>
    <path fill="${paper}" d="M143 220H343V235H143Z"/>
    ${cuts(12,149,221,5,12,ink)}${cuts(12,281,221,5,12,ink)}
    <path d="M212 222H274V233H212Z"/>
    <path fill="${orange}" d="M216 225H270V227H216Z"/>
    <path fill="${paper}" d="M126 249L138 241H348L356 249L344 246H138ZM126 209H357L350 213H131Z"/>
    <path d="M113 205L145 183L336 183L374 203V211H113Z"/>
    <ellipse cx="234" cy="195" rx="90" ry="14" fill="${paper}"/>
    <ellipse cx="234" cy="192" rx="92" ry="14"/>
    <ellipse cx="234" cy="191" rx="78" ry="10" fill="none" stroke="${paper}" stroke-width="1.3"/>
    <ellipse cx="234" cy="191" rx="29" ry="5" fill="${orange}"/>
    <path d="M231 192V182H236V192Z"/>
    <path d="M368 215Q411 201 395 245L420 240L426 248L391 260L382 252Q405 212 368 221Z"/>
    <path d="M414 231L447 226L454 241L425 254Z"/>
    <path fill="${paper}" d="M419 234L446 230L424 237Z"/>
  </g>
  <path d="M324 73C409 68 388 139 361 149L352 152V195Q344 200 331 195L333 161L289 180L283 168L333 138C389 114 358 86 326 91Z"/>
  <path fill="${paper}" d="M343 80C397 79 381 136 343 145L298 169L346 140C378 131 390 82 343 80M337 185L339 152L341 185Z"/>
  <path d="M325 165H358L362 199H322Z"/>
  ${cuts(6,329,170,4,24)}
  <circle cx="283" cy="176" r="15"/>
  <circle cx="281" cy="175" r="9" fill="${paper}"/>
  <path d="M282 172L272 192L278 192L287 174Z"/>
  <g class="ak-horn">
    <path d="M160 13C215 41 250 68 333 65L337 100C287 99 248 136 212 186Z"/>
    <path fill="${orange}" d="M169 21C209 43 252 71 326 70L330 94C286 98 249 130 216 174Z"/>
    <path d="M210 55Q271 82 323 75L321 79Q269 88 218 73ZM220 115Q270 93 321 85L321 88Q251 112 216 145Z"/>
    <path fill="${paper}" d="M219 59Q264 75 311 72Q252 79 219 59ZM242 101L305 86L234 94Z"/>
    <path d="M314 62L338 61L344 100L320 104Z"/>
    <path fill="${paper}" d="M319 65L325 65L325 94Z"/>
    <ellipse cx="187" cy="99" rx="63" ry="95" transform="rotate(-28 187 99)"/>
    <ellipse cx="187" cy="99" rx="57" ry="88" fill="${orange}" transform="rotate(-28 187 99)"/>
    <ellipse cx="187" cy="99" rx="49" ry="81" transform="rotate(-28 187 99)"/>
    <path fill="${paper}" d="M141 60Q157 22 232 85Q189 18 161 27Q137 32 141 60M209 171Q247 176 239 139Q237 162 209 171"/>
    <path fill="${orange}" d="${repeat(13,i=>`M${145+i*3+.2*i*i} ${69+i*7}l${39-i*2} ${20-i*2.6}l-4 2Z`)}"/>
    <ellipse cx="216" cy="95" rx="16" ry="29" transform="rotate(-29 216 95)"/>
    <ellipse cx="216" cy="95" rx="12" ry="22" transform="rotate(-29 216 95)" fill="none" stroke="${orange}" stroke-width="2"/>
  </g>
  <g class="ak-notes">
    <g transform="translate(70 135) rotate(-18) scale(1.45)">${note}</g>
    <path fill="${orange}" d="M93 131L87 172C62 167 64 197 90 179L96 149L125 145L120 170C99 166 96 190 124 179L131 126Z"/>
    <path d="M79 75L37 55L42 48L80 71ZM84 60L65 33L73 29Z"/>
  </g>`,
  `<g transform="rotate(-11 113 77)">
    <g class="ak-lp">
      <circle cx="155" cy="73" r="58"/>
      ${repeat(5,i=>`<circle cx="155" cy="73" r="${27+i*6}" stroke="${paper}" fill="none" stroke-width="1.6" stroke-dasharray="39 29 9 34"/>`)}
      <circle cx="155" cy="73" r="20" fill="${orange}"/>
      <circle cx="155" cy="73" r="4" fill="${paper}"/>
    </g>
    <path d="M29 13H147Q124 68 147 133H29Z"/>
    <path fill="${orange}" d="M33 17H141Q120 71 141 129H33Z"/>
    <path d="M41 26H114L40 67ZM39 73L40 120L115 79L115 33Z"/>
    <path fill="${paper}" d="M41 39L67 26H55L41 33Z"/>
    ${cuts(6,103,100,5,18)}
  </g>`];


const stripes = repeat(5, i => `M${112+i*46} 92 h22l-19 28h-22Z`);

// A curling strip of negative slides behind the hinged slate.
plates['addons/studio'] = () => [`
  <path d="M57 272Q245 268 430 276Q292 279 57 276Z"/>
  <path d="M282 237C413 249 422 211 403 167C384 124 367 85 455 63L461 127C423 130 450 156 451 211Q451 272 269 269Z"/>
  <path fill="${paper}" d="M391 126Q382 92 445 75L448 111L403 136ZM406 148L439 127L446 161L419 181ZM424 193L448 176Q456 211 436 227L422 217ZM416 224L428 236L400 252L382 243Z"/>
  <path stroke="${paper}" stroke-width="3" fill="none" stroke-dasharray="4 5" d="M394 258Q480 229 435 156Q415 120 456 120M393 236C477 173 319 118 451 70"/>
  <g transform="rotate(5 218 213)">
    <rect x="85" y="106" width="263" height="153" rx="12" fill="${orange}"/>
    <rect x="91" y="106" width="264" height="156" rx="9"/>
    <rect x="97" y="146" width="252" height="109" rx="5" fill="${paper}"/>
    <path d="M100 183H347V187H100ZM100 217H347V221H100ZM241 218H246V255H241ZM195 184H201V218H195ZM301 184H305V218H301ZM164 218H169V255H164Z"/>
    <path d="M113 171L205 160L167 169L217 166L153 178L171 171ZM212 203L260 194L236 201L284 197L224 210Z"/>
    ${cuts(11,174,231,6,15,ink)}
    <rect x="80" y="102" width="281" height="39" rx="4"/>
    <path transform="translate(0 16)" d="${stripes}" fill="${orange}"/>
    <g class="st-clap">
      <rect x="80" y="69" width="281" height="36" rx="4"/>
      <path transform="translate(0 193) scale(1 -1)" d="${stripes}" fill="${paper}"/>
      <path d="M386 84L430 62L433 73L388 88ZM385 73L409 43L416 49ZM389 99L436 96L432 105Z" fill="${orange}"/>
    </g>
    <path d="M78 85L118 79L133 144H76Z"/>
    ${[[94,96],[91,127],[115,129]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="${paper}"/><circle cx="${x}" cy="${y}" r="3"/>`).join('')}
  </g>
  <g transform="translate(62 230) rotate(-13)">
    <path d="M-26 -9C-37 -85 60 -101 91 -55Q117 -18 99 30L-19 24Z"/>
    <path fill="${paper}" d="M-15 -10Q-12 -72 38 -73Q92 -73 98 -9Z"/>
    <circle cx="34" cy="-8" r="57"/>
    <circle cx="34" cy="-8" r="51" fill="${orange}"/>
    <g class="st-reel">
      ${repeat(5,i=>`<g transform="rotate(${72*i} 34 -8)"><circle cx="34" cy="-39" r="14"/><path d="M21 -39Q25 -58 46 -45Q30 -53 21 -36" fill="${paper}"/></g>`)}
      <circle cx="34" cy="-8" r="11"/>
      <circle cx="34" cy="-8" r="5" fill="${paper}"/>
    </g>
  </g>`,`
  <g transform="translate(115 70) rotate(-16)">
    ${[1,-1].map(f=>`<g transform="scale(1 ${f})"><g class="st-blade">
      <path d="M-38 -10Q-73 24 -95 -14C-104 -55 -58 -62 -41 -23L0 -7L106 22Q72 39 1 10Z"/>
      <ellipse cx="-68" cy="-24" rx="17" ry="13" fill="${paper}"/>
      <path d="M13 5L100 22L15 14Z" fill="${paper}"/>
      <path d="M-95 -20Q-85 -54 -54 -36Q-78 -61 -95 -20" fill="${orange}"/>
    </g></g>`).join('')}
    <circle r="8" fill="${orange}"/>
  </g>`];


// An inquisitive cat pops out of a portable television. Its paws stay
// planted on the bezel while the head turns with the reader.
plates['addons/facecast-v1'] = () => [`
  <path d="M51 267Q204 261 418 267Q276 276 51 267"/>
  <path d="M134 252L122 268H151L174 250M314 247L326 268H350L343 245"/>
  <path d="M234 93L341 13L245 92L391 58L232 104"/>
  <circle cx="340" cy="15" r="9"/>
  <circle cx="393" cy="57" r="7"/>
  <rect x="79" y="79" width="319" height="179" rx="24"/>
  <rect x="89" y="74" width="307" height="174" rx="21" fill="${orange}"/>
  <rect x="88" y="78" width="309" height="172" rx="21" stroke="${ink}" stroke-width="5" fill="none"/>
  <path d="M97 109Q97 91 124 89Q201 84 300 90Q326 91 326 114V214Q326 236 301 238Q217 241 123 238Q101 237 99 217Q95 176 97 109"/>
  <path d="M113 109Q117 100 153 101L300 102Q312 102 312 118L311 209Q310 225 295 225H129Q111 224 111 211Q105 141 113 109" fill="${paper}"/>
  ${[119,170].map(y=>`<g transform="translate(359 ${y}) rotate(${y===119?38:-31})">
    <circle r="22"/><circle r="17" fill="${paper}"/><circle r="14"/>
    <path d="M-3 1V-13H3V1Z" fill="${orange}"/>
  </g>`).join('')}
  <path d="${repeat(7,i=>`M338 ${201+i*5}h42v3h-42Z`)}"/>
  ${cuts(17,117,242,12,7,ink)}
  <path d="M122 226Q142 159 212 151Q269 155 294 225Z"/>
  <g class="tv-cat">
    <path d="M128 18Q139 8 185 51Q216 44 241 53Q297 6 297 22Q306 60 293 108Q328 200 214 202Q96 202 130 103Q119 47 128 18Z"/>
    <path fill="${orange}" d="M136 31Q151 39 176 63Q201 46 252 64L291 30L285 101Q314 166 250 184Q215 204 165 182Q111 161 138 96Z"/>
    <path d="M141 45L163 68L141 89ZM284 44L260 68L280 88ZM191 55L201 86L205 51L213 51L219 80L226 52M137 115L155 131L131 125ZM291 111L262 128L292 120M285 132L268 137L292 138"/>
    <path d="M212 129C265 108 305 149 253 178Q217 207 165 173C118 144 159 113 212 129" fill="${paper}"/>
    ${[174,249].map(x=>`<g transform="translate(${x} 108)">
      <ellipse rx="23" ry="26"/><ellipse rx="20" ry="23" fill="${paper}"/>
      <g class="tv-eyes"><ellipse rx="13" ry="20"/><circle cx="6" cy="-9" r="4" fill="${paper}"/></g>
    </g>`).join('')}
    <path d="M196 132Q210 127 225 132Q210 153 196 132M183 143Q195 157 211 140Q230 159 241 142Q230 161 211 146Q192 161 183 143"/>
    <path d="M192 152Q211 139 231 153Q212 193 192 152"/>
    <path d="M201 164Q211 157 220 165Q211 180 201 164" fill="${orange}"/>
    <path d="M178 141L67 119L166 142ZM172 150L66 155L164 146ZM174 155L85 193L161 154ZM248 143L335 117L259 143ZM248 149L329 155L267 147ZM245 155L322 183L259 154Z"/>
  </g>
  ${[145,268].map(x=>`<g transform="translate(${x} 232)">
    <path d="M-28 0Q-30 -35 0 -34Q35 -35 30 5Q24 20 -5 15Q-30 18 -28 0Z"/>
    <path fill="${paper}" d="M-23 -1Q-25 -31 2 -30Q27 -28 24 2Q23 11 11 10L10 -5L6 11L-8 12L-10 -5L-12 10Q-25 10 -23 -1Z"/>
  </g>`).join('')}
  ${sparks(411,110,-16)}${sparks(70,90,199)}`,`
  <g transform="rotate(-10 120 80)">
    <rect x="49" y="25" width="141" height="78" rx="39"/>
    <rect x="55" y="30" width="129" height="64" rx="32" fill="${orange}"/>
    <path d="M98 98V117H73L65 129H181L175 117H154V98Z"/>
    <circle cx="78" cy="63" r="7" fill="${paper}"/>
    <circle cx="122" cy="61" r="42"/>
    <circle cx="122" cy="61" r="35" fill="${paper}"/>
    <circle cx="122" cy="61" r="29"/>
    <circle class="tv-eyes" cx="132" cy="47" r="8" fill="${paper}"/>
  </g>`];


// A two-sided festival mask, held by its braided cords. Each cheek is cut
// from the same block and printed in reverse on the opposite side.
function cheek(flip) {
  return `<g transform="translate(238 0) scale(${flip} 1)">
    <path fill="${orange}" d="M0 47Q13 48 47 69Q77 39 122 17L114 71L98 131L95 176L0 252Z"/>
    <path d="M-1 48Q19 48 48 64Q74 33 122 11Q126 70 102 120Q123 152 100 185Q73 210 16 251Q8 257 -2 257Z"/>
    <path fill="${paper}" d="M-2 54Q17 53 52 73Q77 40 115 23Q114 82 93 122Q119 155 90 184L16 241Q10 249 -2 250Z"/>
    <path fill="${orange}" d="M58 84Q80 57 105 39Q100 95 84 113Z"/>
    <path d="M75 75L100 51L86 93L86 75L77 85Z"/>
    <path d="M90 127Q59 105 41 131Q52 110 77 116ZM15 128Q46 92 83 103L74 95Q44 91 15 128"/>
    <path d="M21 138Q43 149 93 127Q55 185 21 138"/>
    <path fill="${orange}" d="M35 146Q61 146 78 137Q59 160 35 146M26 164Q62 178 104 143Q93 173 65 173L74 181Q44 184 26 164"/>
    <path d="M35 181Q70 192 84 178L58 204L56 195L30 203L48 184Z"/>
    <path fill="${orange}" d="M2 162L18 178L22 196Q6 181 2 162M18 217L34 207L21 230Z"/>
    <path d="M20 88Q36 71 57 89Q32 99 23 88M9 174L19 197L11 194Z"/>
    <path d="${repeat(8,i=>`M${51+i*5} ${71+i*6}l${i%2+4} -6l-2 7Z`)}"/>
    <path fill="${orange}" d="M18 114L25 102L34 103ZM41 92L57 94L49 98Z"/>
    <g class="fox-charm">
      <path fill="none" stroke="${ink}" stroke-width="5" d="M102 152Q144 148 126 199"/>
      <circle cx="127" cy="198" r="13"/>
      <circle cx="127" cy="198" r="9" fill="${orange}"/>
      <path d="M121 208H133Q148 225 145 251Q117 263 103 251Q124 231 121 208"/>
      <path fill="${orange}" d="M125 213Q123 240 112 250L124 251L129 223L130 251L140 250L130 214Z"/>
    </g>
    <path d="M99 156Q115 102 151 108Q185 118 195 85Q206 117 180 128Q147 140 142 121Q170 132 184 116C150 123 134 94 99 156Z"/>
    <path fill="${orange}" d="M101 160Q140 117 157 153Q185 215 203 155Q202 232 156 176Q135 134 101 160"/>
    <path fill="${ink}" d="M115 148Q147 132 155 165Q137 139 115 148M165 181Q192 203 199 175Q194 212 165 181"/>
  </g>`;
}

plates['addons/facecast-v2'] = () => [`
  <g class="fox-mask">
    ${cheek(1)}${cheek(-1)}
    <path fill="${orange}" d="M238 59C259 92 263 84 238 119Q219 94 238 59"/>
    <path d="M238 77L244 92L238 102L233 94ZM222 204Q238 196 254 204L238 219Z"/>
    <path d="M216 221Q226 226 238 217Q252 225 261 219Q252 232 238 222Q225 230 216 221"/>
  </g>`,`
  <g transform="translate(121 65) rotate(15)">
    <path d="M-103 44Q-45 48 -22 4C-2 -29 46 -4 18 30Q-9 55 -103 44" fill="${orange}"/>
    <path d="M-21 25Q-33 -8 1 -17L19 3Q2 33 -21 25Z"/>
    <path d="M-23 20Q-3 20 6 -10Q4 13 -23 20Z" fill="${paper}"/>
    <g class="fox-brush">
      <path d="M-8 -14L19 11L42 -5L20 -32ZM21 -31Q112 -99 105 -79Q97 -65 40 -7Z"/>
      <path fill="${paper}" d="M2 -14L17 -26L9 -10L28 0L18 5Z"/>
    </g>
  </g>`];


// Three rows of raised switches on a slanted deck.
const padKeys = [
  'M-8 -12L12 0L-8 12Z','M-10 -10H-3V10H-10ZM3 -10H10V10H3Z','M-10 -10H10V10H-10Z',
  'M-12 -8H-5L3 -13V13L-6 7H-12ZM7 -7Q20 0 7 8Q13 0 7 -7Z',
  'M-11 2H-4L2 10L12 -8L9 -10L1 2L-4 -3Z','M-3 -12H3V12H-3ZM-12 -3H12V3H-12Z',
  'M-12 -2H12V3H-12Z','M-10 -9L11 0L-10 10ZM11 -10H14V10H11Z',
  'M-12 -2H-8V6H-12ZM-5 -8H-1V7H-5ZM2 -12H6V11H2ZM9 -5H13V7H9Z',
  'M0 -10L12 2H5V11H-5V2H-12Z',
  'M0 10L-12 -2H-5V-11H5V-2H12Z','M-10 11V-7L0 -12L12 -7V11Z'
];
function padKey(mark, i) {
  const lit = [0,5,8,11].includes(i);
  return `<g transform="translate(${53+i%4*68} ${37+Math.floor(i/4)*47})">
    <rect x="-28" y="-15" width="56" height="38" rx="7"/>
    <rect x="-27" y="-21" width="54" height="37" rx="7" stroke="${ink}" stroke-width="4" fill="${lit ? orange : paper}"/>
    <path d="${mark}"/>
    <path fill="${lit ? paper : orange}" d="M-19 10H-12V12H-19Z"/>
  </g>`;
}
plates['addons/launchpad'] = () => [`
  <path d="M25 247L270 274L440 263L206 241Z"/>
  <g transform="matrix(1 .09 -.36 .81 87 114)">
    <rect width="313" height="178" rx="16"/>
    <rect width="309" height="169" rx="15" fill="${orange}" stroke="${ink}" stroke-width="6"/>
    <rect x="9" y="11" width="290" height="144" rx="9" fill="${paper}"/>
    ${padKeys.map(padKey).join('')}
  </g>
  <path d="M251 169Q253 126 291 141Q306 105 339 125Q355 104 368 143Q406 144 400 182Q428 185 420 209Q456 211 440 232Q405 261 330 230Q294 223 305 190Q265 214 251 169Z"/>
  <path fill="${paper}" d="M258 169Q263 139 294 149Q304 114 334 134Q356 111 362 151Q404 147 390 192Q421 180 411 215Q444 212 434 228Q404 246 340 227Q296 215 318 176Q277 198 258 169Z"/>
  <path d="M329 181Q378 145 370 196Q365 159 329 181M401 216Q374 246 342 205Q367 238 401 216"/>
  <g transform="translate(373 76) rotate(44)">
    <g class="lp-rocket">
      <path d="M0 140L-20 55H20Z"/>
      <path fill="${orange}" d="M0 122L-15 57H15Z"/>
      <path fill="${paper}" d="M0 105L-7 71L6 68Z"/>
      <path d="M-30 -3Q-68 16 -55 85Q-37 52 -13 46H12Q45 59 55 85Q63 21 31 -3Z"/>
      <path fill="${orange}" d="M-30 4Q-54 24 -50 65L-31 45ZM29 4Q54 24 50 65L32 45Z"/>
      <path d="M0 -83C47 -54 49 24 23 62H-23C-49 24 -47 -54 0 -83Z"/>
      <path fill="${paper}" d="M0 -75C36 -44 42 11 20 52H-20C-42 11 -36 -44 0 -75Z"/>
      <path fill="${orange}" d="M-24 -36L0 -74L22 -36ZM-34 10L-24 40H25L33 10Z"/>
      ${cuts(8,-19,25,5,13,ink)}
      <circle cy="-10" r="21"/><circle cy="-10" r="16" fill="${orange}"/><circle cy="-10" r="11"/><circle cy="-15" cx="-4" r="4.5" fill="${paper}"/>
      <path d="M-60 -12L-65 -34L-70 -23L-67 4ZM60 -34L67 20L69 -34Z"/>
    </g>
  </g>`,`
  <g transform="rotate(-22 124 77)">
    ${[32,155].map(x=>`<g transform="translate(${x} 51)">
      <rect width="63" height="47"/>
      <path fill="${orange}" d="${repeat(8,i=>`M${4+i%4*14} ${5+20*Math.floor(i/4)}h12v17h-12Z`)}"/>
    </g>`).join('')}
    <rect x="98" y="35" width="55" height="76" rx="8"/>
    ${cuts(6,110,50,6,28)}
    <circle cx="124" cy="101" r="25" fill="${orange}" stroke="${ink}" stroke-width="5"/>
    <ellipse cx="125" cy="111" rx="19" ry="12"/>
    <g class="lp-beep"><path d="M92 49L79 19L90 15ZM106 30V1H117ZM140 23L154 5L164 10Z" fill="${orange}"/></g>
  </g>`];


// Quiz buzzer with the question mark lifting as the switch goes down.
plates['addons/trivioza'] = () => [`
  <path d="M29 268Q204 260 447 269L200 275Z"/>
  <path d="M174 246Q139 244 107 209C81 178 24 158 40 199Q63 243 78 207Q105 168 69 139L48 130" stroke="${ink}" stroke-width="8" fill="none"/>
  <path d="M28 115L64 118L65 148L29 141Z"/>
  ${cuts(5,38,122,5,15)}
  <ellipse cx="243" cy="245" rx="151" ry="28"/>
  <path d="M94 244L121 184L368 184L394 245Z"/>
  <ellipse cx="245" cy="186" rx="125" ry="22" fill="${paper}" stroke="${ink}" stroke-width="6"/>
  <ellipse cx="245" cy="185" rx="115" ry="16"/>
  <path d="M111 241L127 202Q267 232 367 202L384 241Q226 277 111 241" fill="${orange}"/>
  <path d="M119 235L130 208L134 210L123 237ZM127 238L137 211L140 212L131 238Z"/>
  ${cuts(11,285,220,7,20,ink)}
  <path d="M190 217Q241 222 262 218V250Q215 253 187 248Z"/>
  <path fill="${paper}" d="${repeat(5,i=>`M${200+i*11} 238v-10h6v10Z`)}"/>
  <g class="quiz-cap">
    <path d="M140 184Q139 78 245 78Q352 78 350 184C296 200 197 199 140 184Z"/>
    <path fill="${orange}" d="M147 179Q146 85 245 85Q342 85 342 179Q235 201 147 179Z"/>
    <path d="M163 165Q176 92 238 101Q197 104 185 124Q167 149 163 165Z" fill="${paper}"/>
    <path d="M273 96Q340 116 332 174L293 180Q320 151 273 96Z"/>
    ${cuts(4,313,157,4,15)}
  </g>
  <g class="quiz-pop">
    <path d="M242 34C279 -12 401 1 407 66C413 131 348 143 303 129L246 156L259 116C207 98 211 54 242 34Z"/>
    <path fill="${paper}" d="M247 38C283 -4 393 8 399 67C405 124 345 133 302 122L258 143L268 113C222 96 220 55 247 38Z"/>
    <path d="M276 58C272 11 365 9 351 58Q347 70 325 79L324 88L299 87Q294 65 320 57C349 42 301 32 300 57Z"/>
    <circle cx="312" cy="104" r="11" fill="${orange}"/>
  </g>
  ${sparks(135,118,211)}${sparks(356,165,-18)}`,`
  <g class="quiz-gold">
    <path d="M89 20Q18 4 46 61Q62 84 107 84V73Q62 74 54 49Q42 23 84 33M156 20Q226 4 199 61Q181 86 137 84V73Q184 74 189 49Q199 22 158 33"/>
    <path d="M62 8H181Q175 79 133 97L137 112H164L172 133H71L79 112H106L109 97Q65 80 62 8Z"/>
    <path d="M70 16H173Q163 83 122 95Q76 80 70 16Z" fill="${orange}"/>
    <path d="M80 22H87Q93 58 106 72Q84 58 80 22Z" fill="${paper}"/>
    <path d="M105 39L126 25H132V67H119V40L107 47Z"/>
    <path d="M91 119H154V128H91Z" fill="${paper}"/>
  </g>`];
