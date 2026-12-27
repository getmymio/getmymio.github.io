const ink='#181813', orange='#fa511a', paper='#f8f6ef';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');

function earcup(side) {
  // The outside shells are screen printed. Narrow, irregular slits cut the pads.
  return `<g transform="translate(${side===1?520:0} 219) scale(${side} 1)">
    <g class="earcup">
      <path d="M77 -62Q80 -148 53 -187" stroke-width="18" fill="none"/>
      <path d="M76 -95Q76 -137 59 -172" stroke="${paper}" stroke-width="5" fill="none"/>
      <path d="M51 -136l24 -6 7 30 -26 5Z" fill="${orange}" stroke-width="4"/>
      <path d="M3 -119 Q36 -126 52 -108 Q79 -75 70 89 Q68 121 31 121 L5 117 Q-18 116 -18 80V-84Q-17 -111 3 -119Z"/>
      <path d="M21 -109Q-1 -108 0 -77L2 79Q3 103 24 110" stroke="${paper}" stroke-width="3" fill="none"/>
      <path d="${repeat(31,i=>'M17 '+(i*6-92)+'l'+(i%4?13:17)+' -3')}" stroke="${paper}" stroke-width="1.4"/>
      <path d="M46 -103C77 -107 112 -71 112 0C112 84 85 106 49 103Q61 6 46 -103Z" fill="${orange}" stroke-width="6"/>
      <path d="M57 -88Q72 2 57 88" stroke-width="3" stroke="${paper}" fill="none"/>
      <path d="M58 -85Q93 -70 96 -24Q83 -64 58 -65Z" fill="${paper}" stroke="none"/>
      <path d="${repeat(13,i=>'M64 '+(36+i*4)+'l'+(28-i*1.8)+' -7')}" stroke-width="1.5"/>
      <ellipse cx="84" cy="2" rx="27" ry="51" stroke-width="3" fill="${paper}"/>
      <ellipse cx="84" cy="3" rx="22" ry="45"/>
      <g class="cup-meter" stroke-linecap="round" stroke-width="4.3" stroke="${orange}">
        ${[9,20,30,16,7].map((h,i)=>`<path d="M${71+i*6.3} ${3-h}v${2*h}" style="--bar:${i}"/>`).join('')}
      </g>
      <path d="M78 -58L71 -84M78 59L69 89" stroke-width="3" fill="none"/>
      <circle cx="76" cy="-68" r="8"/><circle cx="76" cy="-68" r="3" fill="${paper}" stroke="none"/>
      <circle cx="75" cy="70" r="7"/><circle cx="75" cy="70" r="2" fill="${paper}" stroke="none"/>
    </g>
  </g>`;
}

const pleats = repeat(72,i=>{
  const x=(i-35.5)*6.55;
  return `M${260+x} ${-104+.00082*x*x}l${-x/58} 9`;
});
const waves=repeat(27,i=>{
  const x=152+i*8.7;
  const h=4+Math.round(34*Math.sin(i*.71)**2*Math.sin(i*.223)**2);
  return `<path d="M${x} ${434-h}v${2*h}" style="--bar:${i}"/>`;
});
export const headset = `<svg class="rig-print headset-print" preserveAspectRatio="none" viewBox="0 0 520 380" aria-hidden="true" stroke="${ink}" stroke-linejoin="round" fill="${ink}">
  <g fill="none">
    <path d="M-74 202C-110 -94 62 -116 260 -116S630 -94 594 202" stroke-width="15"/>
    <path d="M-59 202C-96 -72 70 -99 260 -99S616 -72 579 202" stroke-width="6"/>
    <path d="M-50 190C-85 -56 67 -87 260 -87S605 -56 570 190" stroke-width="3"/>
  </g>
  <path d="M-4 -72 Q47 -128 260 -127Q473 -128 524 -72L498 -26Q432 -70 260 -68Q88 -70 22 -26Z" stroke-width="5" fill="${orange}"/>
  <path d="M7 -52Q85 -103 260 -103Q435 -103 513 -52L495 -26Q408 -65 260 -61Q112 -65 25 -26Z"/>
  <path d="${pleats}" stroke="${paper}" fill="none" stroke-width="2"/>
  <path d="M17 -78C96 -131 368 -135 484 -86C339 -122 127 -115 17 -78Z" fill="${paper}" stroke="none"/>
  <path d="M-55 313C-56 434 0 484 94 448C154 425 128 379 97 406C72 428 117 434 144 434M387 434C448 434 531 461 495 477C455 493 424 421 516 438C553 445 563 447 596 447" stroke-width="8" fill="none"/>
  <g class="headphone-lead">
    <path d="M-68 290H-40L-41 345L-61 347Z" stroke-width="4" fill="${orange}"/>
    <path d="M-63 317l19 -2m-18 9l18 -1m-17 9l17 -1m-16 9l17 -1" stroke-width="3"/>
  </g>
  ${earcup(-1)}${earcup(1)}
  <g class="output-echo" stroke="${orange}" stroke-linecap="round" stroke-width="5">${waves}</g>
  <g class="film-echo">
    <rect x="143" y="404" width="245" height="60" rx="4" stroke="none"/>
    <path d="${repeat(24,i=>'M'+(148+i*10)+' 408v5m0 42v5')}" stroke="${paper}" stroke-width="5"/>
    ${repeat(5,i=>`<g transform="translate(${149+i*47},416)"><rect width="44" height="36" rx="2" fill="${i===2?orange:paper}"/>
      <path d="M15 8L32 18L15 28Z" stroke="none"/></g>`)}
    <g class="playhead"><path d="M171 400V470" stroke-width="6" stroke="${paper}"/>
      <path d="M171 400V470" stroke-width="3" stroke="${orange}"/>
      <path d="M161 395H181L171 408Z" stroke="none" fill="${orange}"/></g>
  </g>
  <g class="mix-echo">
    <rect x="141" y="404" width="248" height="60" rx="10"/>
    ${repeat(2,channel=>`<g transform="translate(153 ${415+channel*22})">
      ${repeat(22,i=>`<rect class="meter-block" x="${i*10.4}" width="6" height="15" fill="${i<13?paper:orange}" stroke="none"
        style="--beat:${(channel*2+i)*-.14}s" opacity="${i>19-channel*3?.15:1}"/>`)}
    </g>`)}
  </g>
  <g class="sound-marks" stroke="none" fill="${orange}">
    <path d="M-84 27L-103 5L-98 2L-79 21ZM-91 41L-126 29L-123 20L-86 35ZM-93 56L-124 64L-128 56Z"/>
    <path d="M597 17L615 -12L622 -6L602 21ZM610 32L641 9L645 19L615 36ZM614 49L649 50L648 59Z"/>
  </g>
</svg>`;

function reel(cx) {
  return `<g transform="translate(${cx} 100)">
    <circle r="33" fill="${paper}"/><circle r="26" fill="${orange}"/>
    <g class="tape-reel">
      ${repeat(6,i=>`<path transform="rotate(${60*i})" d="M-5 -24H5L4 -13H-4Z"/>`)}
      <circle r="10" fill="${paper}"/>
    </g></g>`;
}
export const tape = `<svg class="last-print tape" viewBox="0 0 520 310" aria-hidden="true" stroke-linejoin="round" stroke="${ink}" stroke-width="4" fill="${ink}">
  <path d="M86 177C-33 190 2 281 98 264S295 237 395 280S532 248 494 235S398 279 193 243" fill="none" stroke-width="6"/>
  <g transform="translate(62 27) rotate(-8 186 116)">
    <rect x="-6" y="8" width="392" height="239" rx="15"/>
    <rect width="392" height="238" rx="14" fill="${orange}"/>
    <rect x="19" y="21" width="354" height="154" rx="16" fill="${paper}"/>
    <path d="M42 42H350M42 55H350M46 147H348" stroke-width="2"/>
    <rect x="55" y="64" width="282" height="73" rx="36"/>
    ${reel(94)}${reel(299)}
    <path d="M156 87H236V113H156Z" fill="${orange}" stroke="none"/>
    <path d="${repeat(9,i=>'M'+(161+i*9)+' 88v'+(i%2?4:9))}" stroke-width="2"/>
    <path d="M58 237L81 189H311L336 237Z" fill="${paper}"/>
    <circle cx="94" cy="219" r="7"/><circle cx="297" cy="219" r="7"/>
    <rect x="121" y="203" width="148" height="29" rx="5"/>
    <path d="${repeat(22,i=>'M'+(130+i*6)+' 207v19')}" stroke="${orange}" stroke-width="2"/>
    ${[[12,12],[380,12],[12,225],[380,225]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4"/>`).join('')}
  </g>
</svg>`;
