import {paper,ink,spot,cut,dot,repeat,reflect,print,ticks} from './ink-marks.mjs';

// A masked stagehand peeking over the live demo, with a prop for each scene.
const ear = `<g transform="translate(65 -38) rotate(22)">
  ${cut('M-33 10Q-13 -63 7 -54Q37 -45 33 22Z')}
  ${cut('M-17 6Q-6 -35 7 -42Q21 -28 23 12Z',spot)}
  ${cut('M-3 11L9 -29L7 -12L16 -18L13 14Z')}
</g>`;
const eyes = `${cut('M7 10Q25 -34 60 -24Q76 -20 98 24C81 20 93 31 96 36Q55 28 43 42Q22 44 7 10Z')}
  ${dot(42,4,15,paper)}${dot(41,5,11)}${dot(38,1,4,paper)}
  ${cut('M24 -21Q30 -36 57 -28Q36 -27 24 -21 M72 0l12 8 -4 -6Z',paper)}
  ${repeat(4,i=>cut(`M${61+i*8} 45l10 -8 -6 9Z`))}
`;
const paws = `<g transform="translate(99 73) rotate(-7)">
  ${cut('M-31 0Q-26 -35 1 -32Q29 -34 32 2L26 15H-24Z')}
  ${repeat(3,i=>`<g transform="translate(${i*16-17} 1)">
    ${cut('M-8 -4Q-4 -18 5 -9C15 -6 11 19 2 20Q-10 18 -8 -4Z',paper)}
    ${cut('M-4 3Q0 -8 6 -3L4 10Q-3 15 -4 3Z')}
  </g>`)}
</g>`;
function pinwheel(){
  return `${dot(0,0,37)}${dot(0,0,33,paper)}
    ${repeat(3,i=>`<g transform="rotate(${i*120})">${cut('M0 0Q-23 -4 -33 0Q-31 -19 -19 -27Q0 -12 0 0Z',spot)}</g>`)}
    ${dot(0,0,6)}`;
}
const coat = `${cut('M-48 -14L-20 -36Q0 -19 18 -36L46 -12L28 8L20 2L23 46H-26L-22 4L-32 9Z')}
  ${cut('M-40 -14L-22 -30Q-1 -6 20 -30L40 -10L31 0L15 -10L17 40H-19L-17 -10L-31 0Z',spot)}
  ${cut('M-10 0H10V16L0 23L-10 16Z',paper)}`;
const flake = repeat(6,i=>`<g transform="rotate(${60*i})">${cut('M-3 1L-3 -14L-15 -25L-11 -30L-3 -22V-38H3V-22L12 -30L16 -25L3 -14V1Z')}</g>`);
const props = {
  catch: pinwheel(),
  water: cut('M0 -45Q17 -19 26 -7C67 65 -57 47 -26 -3Z')+cut('M0 -32C90 57 -76 49 0 -32Z',spot)+cut('M-15 -1Q-25 16 -7 25Q-18 15 -10 -4Z',paper),
  wardrobe: coat,
  cleanup: cut('M-9 0L10 -42L16 -41L5 3L20 13L14 44Q1 52 -43 31L-22 0Z')+cut('M-20 8L12 19L9 38L1 16L0 37L-9 20L-13 37L-18 12L-25 32L-34 28Z',spot),
  winter: flake
};
export const performer = print('prop-player','0 0 520 191',`
  <g transform="translate(211 114)">
    ${cut('M-115 76C-99 -17 120 -22 111 77Z')}
    <g class="prop-face">
      ${reflect(ear)}
      ${cut('M0 -59Q76 -63 106 -5L99 -7L127 23L111 20L128 42L109 39Q73 72 0 72Q-63 71 -103 38L-124 44L-109 22L-127 25L-107 -6L-114 -3Q-68 -66 0 -59Z')}
      ${cut('M-114 31Q-88 0 -67 -33Q-40 -53 0 -48C64 -51 81 -22 113 31C46 70 -51 86 -114 31Z',paper)}
      ${reflect(eyes)}
      ${cut('M-18 22Q0 12 18 22Q19 30 0 38Q-16 32 -18 22Z')}
      ${dot(-8,24,3,paper)}
      ${cut('M-20 43Q-3 48 0 33Q5 44 24 41Q17 55 0 43Q-16 52 -20 43Z')}
      ${repeat(5,i=>cut(`M${i*9-27} -42l9 12 1 -14 -3 24Z`,spot))}
      ${cut('M-100 -33L-103 -51Q-15 -94 96 -55L99 -31Q-13 -72 -100 -33Z')}
      ${cut('M-96 -39L-98 -49Q-11 -88 92 -51L95 -37Q-15 -73 -96 -39Z',spot)}
      ${cut('M-95 -46Q-117 -55 -131 -34L-112 -34Q-144 -28 -140 -11Q-114 -13 -95 -46Z',spot)}
    </g>
    ${reflect(paws)}
    ${ticks(-128,6,-55)}
  </g>
  <g transform="translate(421 92)">
    ${ticks(36,-34,39,ink)}
    <g class="tossed-prop">${Object.entries(props).map(([key,shape])=>`<g class="prop-${key}">${shape}</g>`).join('')}</g>
    ${cut('M-27 47l-26 36 20 -37ZM-3 53l-8 32 14 -31Z',spot)}
  </g>
`);
const mitten=`${cut('M-21 -32H24V-13Q39 35 3 43Q-16 40 -22 21Q-51 -5 -32 -9L-20 -4Z')}
  ${cut('M-15 -23H18L21 -9L-14 -11Z',spot)}
  ${repeat(4,i=>cut(`M${-9+i*7} -3l-3 17 4 -2 2 -14Z`,paper))}`;
const shades=`${cut('M-70 -8Q-46 -21 -6 -10H7Q40 -20 70 -9L66 2Q49 49 14 25L3 3H-3Q-35 65 -64 7Z')}
  ${reflect(cut('M20 16L38 -7H47L29 21ZM36 22L54 -5L57 -3L43 22Z',paper))}`;
const hat=`${cut('M-41 -19Q-4 -47 7 -29L39 9L31 23L-30 5L-33 -7L-22 -14Z')}
 ${cut('M-34 -20Q5 -49 26 3L-23 -6L-17 -19Z',spot)}
 ${dot(-41,-15,11)}${dot(-41,-15,7,paper)}${cut('M-26 -1L32 8L29 17L-24 2Z',paper)}`;
export const costumes = print('costume-line','0 0 1260 176',`
  ${cut('M10 11Q628 129 1251 6Q633 138 10 16Z')}
  ${dot(10,14,8)}${dot(1250,9,8)}
  ${[hat,mitten,shades,coat,pinwheel(),flake,mitten,hat].map((prop,i)=>{
    const k=(i+.5)/8;
    const y=14+232*k*(1-k)-4*k;
    return `<g transform="translate(${10+1240*k} ${y.toFixed(1)})">
      <g class="costume-peg" style="--sway:${(i%2?1:-1)*(17+i)}deg">
        <g transform="translate(0 ${[31,31,10,30,36,37,31,31][i]}) rotate(${i%2?8:-13})">${prop}</g>
        ${cut('M-5 -11H6L5 13H-5Z')}${dot(0,-4,2,paper)}
      </g></g>`;
  }).join('')}
`);
