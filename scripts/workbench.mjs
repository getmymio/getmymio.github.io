import {paper,ink,spot,cut,dot,repeat,print,ticks} from './ink-marks.mjs';

const wrench = `<g transform="translate(93 110) rotate(-29)">
  ${cut('M-11 93L-12 8Q-52 -18 -17 -47L-11 -14L8 -14L14 -46Q50 -13 12 7L11 87Q2 104 -11 93Z')}
  ${cut('M-5 58L-6 8L-2 12L0 55Z M-19 -13Q-26 -15 -25 -31L-30 -20Q-31 -7 -15 -4Z',paper)}
  ${cut('M0 5Q19 2 18 -18Q31 -2 0 5Z',spot)}
</g>`;

const pencil = `<g transform="translate(345 55) rotate(30)">
  ${cut('M-15 140V-2L0 -39L15 -2V139Z')}
  ${cut('M-11 0L-3 -19L3 -19L11 0L6 -3L0 1L-5 -3Z',paper)}
  ${cut('M-10 2L-5 1V114H-10Z M-2 5L5 2L5 115L-2 117Z',spot)}
  ${cut('M9 1L11 3V98H9Z',paper)}
</g>`;

const piece = `<g transform="translate(207 81) rotate(-12)">
  ${cut('M-51 -42L-15 -42C-39 -88 40 -92 14 -42L49 -42L48 -8C101 -35 95 49 46 19L45 61H-51L-50 16C-4 43 -3 -39 -51 -9Z')}
  ${cut('M-46 -36H-8C-34 -84 36 -82 7 -36H43L43 0C91 -28 87 43 42 11V52H-45L-45 25C3 44 2 -40 -46 -17Z',spot)}
  ${cut('M-8 -53Q-13 -66 1 -68Q-7 -65 -8 -53Z M-39 -33L-19 -32L-38 -29Z',paper)}
  ${repeat(6,i=>cut(`M${10+i*5} 43l4 -21 1 2 -2 20Z`))}
</g>`;
const latch = `<g>
  ${cut('M0 0H34V37Q15 44 0 37Z')}
  ${cut('M5 9H29L28 27H6Z',paper)}${cut('M8 10H25V21H8Z')}
  ${cut('M7 31H26V35H7Z',paper)}
</g>`;
export const workbench = print('bench','0 0 408 308',`
  ${cut('M11 276Q157 263 388 273L399 278Q308 284 11 281Z')}
  ${cut('M48 166L127 89L326 99L367 155L362 250L288 275L55 263Z')}
  ${cut('M59 165L130 97L321 106L351 153L284 194Z',spot)}
  ${cut('M61 163L133 105L318 112L341 151L280 185Z')}
  <g class="tool-rise">${wrench}${pencil}${piece}</g>
  <g transform="translate(260 67) rotate(21)">
    ${cut('M-9 -7Q0 -18 11 -8L12 73L5 86H-6L-14 76Z')}
    ${cut('M-5 -5Q-2 -11 4 -6L3 63H-6Z',paper)}
  </g>
  ${cut('M49 162L288 173L367 153L364 251L289 277L54 267Z')}
  ${cut('M56 172L284 181L284 270L61 261Z',spot)}
  ${cut('M296 181L361 161L358 245L296 267Z',spot)}
  ${cut('M60 188L284 198V204L58 193Z M293 199L364 178V185L294 205Z')}
  ${repeat(11,i=>cut(`M${298+i*5.6} ${262-i*1.9}l3 -50 2 -1 -1 51Z`))}
  ${cut('M108 176V145Q107 130 121 130L211 134Q225 134 223 154V181L207 180V153L124 149L123 178Z')}
  ${cut('M116 158V145Q118 138 130 139L199 142L127 142Q120 143 116 158Z',paper)}
  <g transform="translate(78 179) rotate(3)">${latch}</g>
  <g transform="translate(231 185) rotate(3)">${latch}</g>
  ${repeat(6,i=>cut(`M${144+i*9} ${246-[0,3,6,4,9,9][i]}l7 -${[13,26,35,23,27,17][i]} 5 -1 -7 ${[13,26,35,23,27,17][i]+1}Z`))}
  ${ticks(44,103,-62)}${ticks(358,122,55,ink)}
  ${repeat(10,i=>cut(`M${89+i*20} 282l-35 12 11 -1 35 -12Z`))}
`);

function wheel(size,count) {
  return `<g transform="scale(${size})"><g class="drive-gear">
    ${repeat(count,i=>`<g transform="rotate(${i*360/count})">${cut('M-12 -55L-8 -77H8L12 -55Z')}</g>`)}
    ${dot(0,0,62)}${dot(0,0,48,spot)}${dot(0,0,39)}${dot(0,0,13,paper)}
    ${repeat(6,i=>`<g transform="rotate(${i*60})">${dot(28,0,6,paper)}</g>`)}
  </g></g>`;
}
export const gears = print('bench-gears','0 0 420 175',`
  ${cut('M12 149Q162 142 398 150Q256 158 12 154Z')}
  <g transform="translate(266 98)">${wheel(.68,9)}</g>
  <g transform="translate(169 78)">${wheel(.92,13)}</g>
  ${repeat(3,i=>`<g transform="translate(${324+17*i} 146) rotate(${12+i*16})">
    ${cut('M0 0L-4 -49L-13 -48V-60H13V-47L5 -48Z')}
    ${repeat(5,j=>cut(`M-4 ${-14-j*7}l10 -6v4l-10 6Z`,paper))}
    </g>`)}
  ${ticks(81,73,-65)}
`);
