import {paper,ink,spot,cut,dot,repeat,print,ticks} from './ink-marks.mjs';

function reel(x,y,size) {
  return `<g transform="translate(${x} ${y}) scale(${size})">
    ${dot(0,0,56,paper)}${dot(0,0,53)}${dot(0,0,47,spot)}
    <g class="booth-spool">
      ${repeat(6,i=>`<g transform="rotate(${60*i})">
        ${dot(0,-30,12)}${cut('M-9 -30Q-7 -43 6 -37Q-4 -40 -9 -30Z',paper)}
        ${cut('M13 -38Q22 -36 27 -29Q25 -37 13 -38Z',ink)}
      </g>`)}
      ${dot(0,0,12)}${dot(0,0,7,paper)}${cut('M-3 -4L5 -1L0 4Z')}
    </g>
  </g>`;
}

export const projector = print('booth-projector','0 0 340 245',`
  ${cut('M35 220H246Q280 224 276 226L16 228Z',paper)}
  ${cut('M64 184L85 184L77 222H48Z M192 184L207 186L219 222H196Z',paper)}
  ${cut('M42 115L151 53L221 116L211 157H42Z',paper)}
  ${cut('M47 127L150 60L211 116L196 137Z')}
  ${reel(73,76,.94)}${reel(183,64,1.04)}
  ${cut('M25 106Q26 98 42 98H207Q222 98 221 111L222 186Q222 201 207 201H36Q25 201 25 189Z',paper)}
  ${cut('M32 114Q32 105 42 105H207Q214 105 214 112V185Q215 194 204 194H45Q31 194 32 184Z')}
  ${cut('M38 115H145L145 187H38Z',spot)}
  ${repeat(10,i=>cut(`M${48+9*i} 124l4 -1 -1 35 -5 1Z`))}
  ${cut('M47 175H137L136 179L48 180Z')}
  ${dot(180,138,23,paper)}${dot(180,138,16)}${dot(175,134,7,spot)}
  ${repeat(3,i=>dot(165+14*i,179,4,paper))}
  <g transform="translate(218 149)">
    ${cut('M-4 -21L20 -22L57 -45L57 43L19 19L-3 19Z',paper)}
    ${cut('M0 -15L16 -16L52 -37V33L16 14L0 13Z')}
    ${repeat(5,i=>cut(`M${i*4} -12l3 -1v24l-3 0Z`,paper))}
    ${cut('M33 -16L48 -27L48 26L33 16Z',spot)}
    <g class="booth-light">${ticks(67,0,90,spot)}</g>
  </g>
  ${repeat(6,i=>cut(`M${60+9*i} 206l-9 9 5 -1 13 -8Z`,paper))}
`);

const perforations = repeat(29,i=>`<rect x="11" y="${i*20-55}" width="14" height="10" rx="2" fill="${ink}"/>`);
export const film = ['left','right'].map(side=>print('perfs perfs-'+side,'0 0 36 360',`
  ${cut('M3 0H34V360H3Z',paper)}${cut('M1 0H5V360H1Z',spot)}
  <g class="perforations">${perforations}</g>
`,'preserveAspectRatio="none"')).join('');

const speaker = `<g transform="translate(145 127)">
  ${dot(0,0,62)}${dot(0,0,54,paper)}${dot(0,0,51)}
  ${repeat(19,i=>{
    const y=(i-9)*5, x=Math.round(Math.sqrt(47*47-y*y));
    return cut(`M-${x} ${y}h${x*2}l-3 2h-${2*x-2}Z`,paper);
  })}
  ${dot(0,0,23)}${dot(0,0,15,spot)}${dot(-4,-6,3,paper)}
</g>`;
const waves = repeat(3,i=>cut(`M${77-16*i} ${96-9*i}q-${17+9*i} ${33+11*i} 0 ${60+19*i}q-${31+9*i} -${23+10*i} 0 -${60+19*i}Z`,i===1?ink:spot));
export const radio = print('booth-radio','0 0 500 242',`
  ${cut('M16 212Q142 204 466 211L486 215L73 219Z')}
  <g transform="rotate(-3 249 131)">
   ${cut('M95 180H126V208H95Z M353 179H385V212H353Z')}
   ${cut('M139 79V54Q141 26 177 26H285Q319 25 321 50V86H307V51Q303 39 284 40H174Q152 39 153 57V81Z')}
   ${cut('M61 85Q64 55 92 54H377Q398 54 399 81L400 173Q398 199 377 201L87 199Q64 198 61 174Z')}
   ${cut('M69 89Q69 62 94 62H372Q390 62 391 84V172Q390 190 374 191H89Q69 188 69 168Z',spot)}
   ${speaker}
   ${cut('M219 81H373V125H219Z')}${cut('M225 86H366V117L225 119Z',paper)}
   ${repeat(23,i=>cut(`M${229+i*6} 88l2 0v${i%4?10:18}l-2 1Z`))}
   <path class="radio-needle" d="M239 84L248 86L244 121H240Z" fill="${spot}"/>
   ${repeat(2,i=>`<g transform="translate(${252+i*84} 157)">
      ${dot(0,0,27)}${dot(0,0,19,paper)}${dot(0,0,13)}
      ${cut('M-10 5L10 -10L12 -5L-7 9Z',paper)}
   </g>`)}
   ${repeat(7,i=>cut(`M${278+i*4} 178l10 -35 2 1 -8 35Z`))}
  </g>
  <g class="booth-waves" transform="translate(-15 0)">${waves}</g>
  <g transform="translate(486 -8) scale(-1 1)"><g class="booth-waves">${waves}</g></g>
`);
