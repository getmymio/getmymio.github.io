// Small, deterministic shapes shared by the print plates. The build emits plain SVG.
export const ink = '#181813', paper = '#f8f6ef', spot = '#fb501b';
export const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
export const reflect = draw => draw + `<g transform="scale(-1 1)">${draw}</g>`;
export const dot = (x,y,r,colour=ink) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`;
export const cut = (d,fill=ink) => `<path fill="${fill}" d="${d}"/>`;
export const print = (id,box,art,attributes='') =>
  `<svg class="scroll-print ${id}" viewBox="${box}" aria-hidden="true" focusable="false" fill="${ink}" ${attributes}>${art}</svg>`;
export const ticks = (x,y,a,colour=spot) => `<g transform="translate(${x} ${y}) rotate(${a})" fill="${colour}">
  <path d="M-11 -9l-17 -26 10 -4 11 27zM-2 -16l-3 -37 12 1 -5 36zM11 -11l14 -31 9 6 -20 28z"/></g>`;
