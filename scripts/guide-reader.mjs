import {ink,paper,spot,cut,dot,repeat,reflect,ticks,print} from './ink-marks.mjs';

// A little owl looks down from its perch as the guide index goes by.
const spectacles = [-57,57].map(x=>`<g transform="translate(${x} 0)">
  ${dot(0,0,56,ink)}${dot(0,0,48,spot)}${dot(0,0,42)}${dot(0,0,38,paper)}
  <g class="reader-gaze">
    ${dot(0,0,23)}${dot(7,-9,7,paper)}${dot(13,0,2.8,paper)}
  </g>
  ${cut('M-38 -25Q-9 -58 25 -37Q-10 -52 -38 -25Z',paper)}
  ${cut('M-27 22l3 1 -3 4zM-23 25l5 3 -3 3z',ink)}
</g>`).join('');
const head = `<g class="reader-head">
  ${cut('M-118 -100C-98 -89 -73 -88 -44 -78Q0 -94 46 -77Q94 -85 119 -105L109 -50L118 -57L110 -20C147 103 -135 116 -114 -26L-124 -52L-114 -48Z')}
  ${reflect(cut('M0 -4Q40 -83 104 -81Q87 -65 87 -55Q138 14 69 48Q31 70 0 82Z',paper))}
  ${reflect(repeat(6,i=>cut(`M${25+i*8} -52l${9+i} -13 -4 11Z`,spot)))}
  ${repeat(5,i=>cut(`M${i*11-30} ${-70+Math.abs(i-2)*2}l7 11 4 -8 -3 15 -5 -3Z`,paper))}
  ${spectacles}
  ${cut('M-20 40Q-1 10 20 40L1 72Z')}${cut('M-14 39Q-3 22 14 39L0 61Z',spot)}
  ${cut('M-12 39Q-6 34 1 33L-10 42Z',paper)}
  ${reflect(cut('M106 -21Q131 -23 123 1L109 5Z'))}
</g>`;
const pages = reflect(`
  ${cut('M0 1Q45 -27 159 -43L149 59Q74 60 0 88Z')}
  ${cut('M4 8Q63 -24 151 -37L141 51Q61 54 4 80Z',spot)}
  ${cut('M1 0Q23 -28 141 -56L132 30Q74 29 1 65Z')}
  ${cut('M4 3Q49 -24 136 -49L127 23Q63 32 4 60Z',paper)}
  ${repeat(5,i=>cut(`M15 ${6+i*10}Q52 ${-12+i*10} 116 ${-30+i*11}Q54 ${-7+i*10} 15 ${10+i*10}Z`))}
  ${repeat(4,i=>cut(`M6 ${62+i*4}Q50 ${35+i*4} 133 ${26+i*5}Q59 ${37+i*5} 8 ${64+i*4}Z`))}
  ${cut('M145 -27Q215 -13 158 36L146 25C93 51 93 24 104 17C68 41 56 22 79 6C97 -7 125 -24 145 -27Z')}
  ${repeat(3,i=>cut(`M${81+i*29} ${17+i*5}q11 -18 45 -23q-31 11 -45 23Z`,paper))}
`);
export const reader = print('index-reader','0 0 440 340',`
  ${cut('M8 287Q124 281 211 287C260 287 392 280 425 289Q356 293 274 292Q117 298 8 287Z')}
  <g transform="translate(205 126)">
    ${cut('M-95 1Q-203 44 -180 123L-106 130L-101 154L106 150L190 105Q189 43 94 8Z')}
    ${reflect(repeat(10,i=>cut(`M${108+i*6} ${24+i*5}q14 10 13 21l-5 -8Z`,paper)))}
    <g transform="translate(0 -12)">${head}</g>
    ${ticks(142,-49,35)}
    <g transform="translate(0 76)">
      ${pages}
      ${cut('M-14 8Q0 -2 14 10L13 88Q0 95 -11 89Z')}
      ${cut('M-5 11L5 12 8 82 -6 85Z',spot)}
      <g class="reader-ribbon">${cut('M-112 39Q-96 37 -86 43L-90 114L-105 103L-120 117Z')}
      ${cut('M-109 42L-90 41L-94 105L-104 98L-116 109Z',spot)}</g>
    </g>
  </g>
  ${repeat(6,i=>cut(`M${305+i*12} 294l-23 9 15 -1Z`))}
`,'data-page-travel');
