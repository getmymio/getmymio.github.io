import {ink,paper,spot,cut,dot,repeat,ticks,print} from './ink-marks.mjs';
import {radio,projector,film} from './booth.mjs';
import {workbench,gears} from './workbench.mjs';
import {performer,costumes} from './backstage.mjs';
import {reader} from './guide-reader.mjs';

// Slip the record behind the two existing hardware surfaces.
const patch = print('patch-print','0 0 745 560',`
  <g transform="translate(155 171) rotate(-20) scale(1 .86)">
    ${dot(0,0,145)}${dot(0,0,140,spot)}${dot(0,0,138)}
    <g class="pressing">
      ${repeat(22,i=>`<g transform="rotate(${i%4*3})">
        <circle r="${63+i*3.35}" stroke="${i%7?paper:spot}" stroke-width="${i%4?.95:2}"
          stroke-dasharray="${30+i*2} ${98+i*6} ${83+i*4} ${185+i*9}" fill="none"/>
       </g>`)}
      ${dot(0,0,59,paper)}${dot(0,0,55,spot)}${dot(0,0,15)}${dot(0,0,8,paper)}
      ${repeat(6,i=>cut(`M${-24+i*8} -22l5 -${[8,14,23,13,17,12][i]} 4 -1 -5 ${[8,14,23,13,17,12][i]}Z`))}
      ${cut('M-20 27L19 26V30H-20ZM-16 34H18L15 38L-15 37Z')}
    </g>
  </g>
  ${ticks(297,56,27)}
  ${repeat(15,i=>{
    const y=i*4;
    return `<path fill="none" stroke="${i<10?spot:ink}" stroke-width="2.7"
     d="M366 ${354+y} C527 ${270+y} 657 ${639-y*2} 723 ${381+y/3}
       C765 ${254+y} 577 ${439-y} 633 ${482-y} S763 ${399-y} 568 ${178+y}"/>`;
  })}
`);
export const prints = {patch, projector, film, radio, reader, workbench, gears, performer, costumes};
