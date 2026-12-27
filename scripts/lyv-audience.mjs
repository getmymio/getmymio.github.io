// Printed from the back row forward. A stable seat number controls the haircut,
// stance and hatch marks so the audience stays seated when the scene changes.
const ink = '#181813', orange = '#fa511a', paper = '#f8f6ef';
const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');

function crowd(row, count, width) {
  const size = [17,23,34][row];
  return repeat(count, i => {
    const seat = i + row * 11;
    const u = i / (count - 1);
    const x = Math.round((u - .5) * width + 260);
    const y = Math.round([400,422,453][row] - 19 * (2*u - 1)**2 + 4 * Math.sin(seat*13));
    const hue = row === 1 ? (i%5 === 1 ? paper : orange) : (row === 2 && (i===2 || i===8) ? orange : ink);
    const edge = hue === paper ? ink : paper;
    const hair = [
      '<path d="M-16 -10l-6 -16 9 4 -2 -11 13 8 7 -10 3 10 13 -5 -4 20Z"/>',
      '<circle cx="6" cy="-30" r="10"/><path d="M-17 -9Q-18 -32 7 -25 Q21 -22 17 1L22 21 Q-4 30 -19 14Z"/>',
      '<path d="M-20 -11Q-23 -28 0 -29Q21 -27 20 -11Z"/><path d="M-20 -11Q0 -16 22 -10" fill="none" stroke-width="4"/>',
      '<path d="M-19 -13Q-21 -31 1 -29 Q17 -31 20 -12L30 -9L-19 -7Z"/><path d="M-2 -28L4 -12" fill="none"/>',
      '<path d="M-11 -21Q-1 -29 9 -21" fill="none"/>',
      '<path d="M-18 -4C-27 -35 28 -34 19 -6" fill="none" stroke-width="3"/><rect x="-22" y="-9" width="8" height="16" rx="4"/><rect x="14" y="-9" width="8" height="16" rx="4"/>',
      '<path d="M-19 -10Q-25 -18 -17 -22Q-16 -31 -6 -28Q1 -37 10 -28Q22 -30 20 -17Q27 -11 18 -4"/>'
    ][(seat*3+row)%7];
    const hatches = repeat(row+3,k=>`M${-25+k*4} 24l6 -7`);
    return `<g transform="translate(${x} ${y}) scale(${(size/22).toFixed(2)})">
      <g class="spectator" style="--lag:-${seat%9*.4}s" fill="${hue}" stroke="${edge}" stroke-width="1.7">
        <path d="M-34 30Q-33 15 -12 10L-8 4H9L14 10Q34 13 35 30 M-18 -7A18 19 0 1 0 18 -7A18 19 0 1 0 -18 -7Z" stroke="none"/>
        <path d="M-34 30Q-33 15 -11 9A18 19 0 1 1 11 9Q33 14 35 30Q0 35 -34 30Z"/>
        ${hair}
        <path d="${hatches}M-11 13Q1 23 15 12" stroke-width="1.2" fill="none"/>
      </g></g>`;
  });
}

const hand = `<path d="M-5 153L-11 100C-22 89 -33 74 -24 46L-21 9C-19 2 -12 4 -12 11L-11 32L-6 -8Q-2 -20 3 -9L3 30L10 -10Q15 -17 18 -7L16 32L25 3Q31 -2 33 8L27 60Q44 32 50 42Q54 47 42 65L23 102L31 153Z" stroke-width="4"/>
  <path d="M-13 39L-14 56 M1 36L2 54 M14 38L13 53M27 58Q10 65 10 82M-12 91L-3 97M-13 84L3 97" stroke-width="2.2" fill="none"/>
  <path d="M-13 106L24 99L26 112L-10 121Z" fill="${orange}" stroke-width="3"/>`;
const sign = `<path fill="${orange}" stroke-width="5" d="M-42 185L-38 144Q-60 127 -64 96L-67 59Q-68 47 -52 47L-44 48L-44 -13Q-40 -49 -13 -47Q6 -47 7 -26L3 32L30 32Q43 31 44 46Q65 42 65 60L61 113Q58 132 36 146L39 185Z"/>
  <path d="M-48 50L-26 69Q-11 78 -17 95L-25 108M3 32L3 50M44 46L43 62M-37 146L35 146M-36 31L-35 -12Q-32 -31 -21 -34" fill="none" stroke-width="4"/>
  <path d="M-11 84L9 64H25V111H36V125H-3V111H8V86L0 94Z" stroke="none" fill="${ink}"/>
  <path d="M-36 155H34M-34 176H34" fill="none" stroke-width="6"/>
  <path d="${repeat(12,k=>'M'+(-33+k*5.5)+' 170l4 -9')}" stroke-width="2"/>`;

function streamers() {
  return repeat(31, i => {
    const side = i%2 ? -1 : 1;
    const y = -60 + (79*i%288);
    const x = side * (16 + Math.round(86*Math.sin(i*1.9)**2)) + (side>0 ? 520 : 0);
    return `<path class="confetto" transform="translate(${x} ${y}) rotate(${i*133})" d="M0 0l${3+i%5} 2l-2 ${i%4+9}h-5Z" fill="${i%3?orange:ink}" style="--lag:-${i%13*.3}s"/>`;
  });
}
const card = `<path d="M0 -53C-100 -53 -99 44 -24 49Q-24 64 -45 76Q-4 75 12 50C105 44 94 -53 0 -53Z" fill="${orange}" stroke-width="5"/>
  <g stroke="none" fill="${ink}">
    <path class="vote-mark" d="M0 31C-6 22 -39 4 -39 -12Q-36 -42 -11 -31L0 -19Q18 -41 33 -25C50 -6 28 7 0 31Z"/>
    <path class="quiz-mark" d="M-24 -18C-19 -45 28 -42 27 -14C26 2 10 1 9 14L-7 14C-7 -5 9 -5 9 -15C9 -23 -4 -23 -8 -13ZM-8 26a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/>
    <g class="lake-mark"><path d="M-48 0Q-20 -35 18 -7L41 -22L40 21L18 8Q-20 35 -48 0"/><circle cx="-25" cy="-4" r="4" fill="${paper}"/></g>
  </g>`;

export const audience = `<svg class="rig-print audience-print" preserveAspectRatio="none" viewBox="0 0 520 380" aria-hidden="true" fill="${ink}" stroke-linejoin="round">
  <g class="confetti">${streamers()}</g>
  <g class="cheering" stroke="${ink}">
    <g transform="translate(-63 164) rotate(-10) scale(.70)"><g class="fan-sign">${sign}
      <path d="M-27 185L-31 299H55L21 185Z" fill="${paper}" stroke-width="5"/>
      <path d="${repeat(14,i=>'M'+(i*3-25)+' 190l-2 84')}" fill="none" stroke-width="1.4"/>
    </g></g>
    <g transform="translate(576 90) rotate(12) scale(.74)"><g class="fan-bubble">${card}</g></g>
    <g transform="translate(548 241) rotate(9) scale(.9)" fill="${paper}">${hand}</g>
    <g transform="translate(-47 40) rotate(-21) scale(.88)"><path stroke-width="4" fill="${paper}" d="M-51 0C-51 -51 52 -52 52 -1Q50 28 15 34L22 56L-4 35Q-48 35 -51 0Z"/>
      <path d="M-24 0h1M-5 0h1M14 0h1" stroke-linecap="round" stroke-width="9"/></g>
  </g>
  <g transform="translate(279 -12)" fill="${orange}">
    <path d="M-76 0L-98 -25L-88 -30L-69 -2ZM-53 -4L-68 -57L-54 -57L-46 -5ZM-31 -8L-32 -69L-17 -67L-23 -7ZM-6 -5L9 -49L22 -44L1 -4ZM18 -5L39 -30L45 -22L25 -1Z"/>
  </g>
  <g class="crowd-floor">
    <path d="M-60 383Q259 427 595 383Q601 423 586 445Q260 490 -55 441Z"/>
    ${crowd(0,17,623)}${crowd(1,14,613)}
    <g stroke="${ink}" fill="${orange}" transform="translate(600 284) rotate(18) scale(.82)">${hand}</g>
    <g stroke="${ink}" fill="${paper}" transform="translate(-79 316) rotate(-26) scale(.6)">${hand}</g>
    ${crowd(2,10,585)}
  </g>
</svg>`;

export const afterParty = `<svg class="last-print" viewBox="-94 180 714 335" aria-hidden="true" stroke-linejoin="round" fill="${ink}">
  <g transform="translate(245 261) rotate(-12)" stroke="${ink}">${card}</g>
  <g stroke="${ink}" fill="${paper}" transform="translate(478 283) rotate(18)">${hand}</g>
  <g stroke="${ink}" fill="${orange}" transform="translate(57 284) rotate(-16)">${hand}</g>
  ${crowd(1,14,600)}${crowd(2,10,564)}
</svg>`;

// An audience-game interlude. The waterline stays put as the fish jumps.
export const catchOfTheDay = `<svg class="catch-print" viewBox="0 0 300 116" fill="${ink}" stroke="${ink}" stroke-width="3" stroke-linejoin="round" aria-hidden="true">
  <g stroke-linecap="round" fill="none">
    <path d="M4 90H119M47 101H143M164 100H281M219 90H297M92 111H190"/>
    <path d="M168 90H203M141 90H151M28 101H34M200 111H224" stroke="${orange}"/>
  </g>
  <g class="fish-leap">
    <path d="M86 69Q72 48 46 48L56 65L40 84Q66 86 88 76L83 71Z"/>
    <path d="M120 44Q123 24 111 16Q139 9 156 29Z"/>
    <path d="M76 72Q150 -8 229 34L208 47L225 51Q175 91 76 72Z" fill="${orange}"/>
    <path d="M181 29Q162 55 188 68Q138 75 92 69Q143 64 165 54Q168 38 181 29Z" stroke="none" fill="${paper}"/>
    <path d="M186 27Q165 51 188 64M91 62Q131 33 168 32" fill="none"/>
    <path d="M150 56L119 62L127 51L150 45Z"/>
    <path d="${repeat(10,i=>'M'+(104+i*6)+' '+(62-i*2)+'l6 -11')}" stroke-width="1.7"/>
    <circle cx="201" cy="36" r="7"/><circle cx="203" cy="34" r="2" fill="${paper}" stroke="none"/>
  </g>
  <path fill="${orange}" stroke="none" d="M73 39Q39 -2 34 18Q33 33 73 39M61 43Q25 22 23 38Q21 47 61 43M233 67Q256 32 263 45Q271 58 233 67"/>
  <circle cx="24" cy="11" r="3"/><circle cx="273" cy="38" r="2"/>
</svg>`;
