// Encore. The curtain, stage and audience are separate ink plates so the
// artwork can open up around the real links and controls as the reader scrolls.
(() => {
  'use strict';

  const $ = selector => document.querySelector(selector);
  const root = document.documentElement;
  const world = $('.encore-world');
  if (!world) return;

  function choices(id, selected, show) {
    const demo = $(id + ' .encore-demo');
    const buttons = [...demo.querySelectorAll('button')];
    const select = n => {
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
      show(demo.querySelector('p'), n);
    };
    buttons.forEach((b, i) => b.addEventListener('click', () => select(i)));
    select(selected);
    demo.querySelector('.example-choices').hidden = false;
  }
  choices('#chat', 1, (reply, i) => {
    reply.textContent = ['Ari pulled up a chair.', 'Ari caught a bass!', 'Ari has one bass in the bucket.'][i];
    $('#fish').style.opacity = i ? 1 : .2;
  });
  const bars = Array.from({ length: 75 }, () => document.createElement('b'));
  $('.encore-wave').append(...bars);
  choices('#dub', 1, (quote, i) => {
    quote.lang = i ? 'en' : 'pl';
    quote.textContent = i ? '“Thanks for joining us.”' : '„Dzięki, że jesteście.”';
    bars.forEach((bar, k) => {
      bar.style.height = 4 + 92 * Math.abs(Math.sin(k * .43 + i) * Math.cos(k * .131 - i)) + '%';
    });
  });

  const sheets = [...world.querySelectorAll('canvas')];
  const contexts = sheets.map(sheet => sheet.getContext('2d'));
  if (!window.Path2D || contexts.includes(null) || !Path2D.prototype.roundRect) return;
  const paperContext = contexts.pop();
  const mask = sheets.pop();
  const ink = $('.encore-layers');
  const stageSlot = $('.encore-stage');
  const scenes = [...document.querySelectorAll('[data-encore-scene]')];
  const remix = $('[data-remix]');
  const desktop = matchMedia('(min-width: 841px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const live = () => !reduced.matches && root.dataset.motion === 'on';
  const settings = { ink: .80, curve: .52, mouth: .45 };
  const { PI, sin, cos, abs, max, min, exp, floor } = Math;
  const TAU = 2 * PI;
  const black = '#181813', paper = '#f8f6ef', red = '#fa511a';
  const mix = (a, b, u) => a + (b - a) * u;
  const ease = (x, low = 0, high = 1) => {
    const f = min(1, max(0, (x - low) / (high - low)));
    return f * f * (3 - 2 * f);
  };
  let seed = 72;
  function sample(k) {
    const n = sin(k * 174.7 + seed * 2.399963229728653 * 31.7) * 31778.25;
    return n - floor(n);
  }

  function fill(c,path,ink=black){c.fillStyle=ink;c.fill(typeof path==='string'?new Path2D(path):path)}
  function line(c,path,w,ink=black){c.strokeStyle=ink;c.lineWidth=w;c.stroke(typeof path==='string'?new Path2D(path):path)}
  function dot(c,x,y,r,ink=black){
    c.fillStyle=ink;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
  }
  function oval(c,x,y,xr,yr,ink=black){
    c.fillStyle=ink;c.beginPath();c.ellipse(x,y,xr,yr,0,0,TAU);c.fill();
  }

  function shape(coords){
    let p=new Path2D();
    for(let i=0;i<coords.length;i+=2)p.lineTo(coords[i],coords[i+1]);
    return p;
  }
  function ray(c,x,y,u,v,w,ink=black){
    line(c,shape([x,y,u,v]),w,ink);
  }

  const heart=new Path2D('M0 31 C-5 23 -37 5 -37 -14 C-37 -34 -11 -39 0 -20 C11 -39 37 -34 37 -14 C37 4 6 22 0 31Z');
  const drape=new Path2D('M51 46L256 46 Q246 234 132 320 Q194 383 197 495 Q170 484 148 504 Q110 477 89 498 Q72 508 49 497 Q86 358 89 318 Q51 254 51 46');
  function curtain(c,d,t,r,side){
    c.save();c.translate(-188*d,0);
    fill(c,drape,red);line(c,drape,6);
    c.save();c.clip(drape);
    // Carve the folds twice, first in shadow, then with the paper showing through.
    for(let j=0;j<6;j++){
      const x=48+39*j,x1=91+7*j,wind=3*sin(2*t+.9*j+side);
      const w=8+9*r(j+side);
      fill(c,'M'+x+' 75 Q'+(x+wind)+' 240 '+x1+' 322 Q'+(x+wind+w)+' 245 '+(x+w)+' 75Z');
      fill(c,'M'+x1+' 321 Q'+(53+26*j)+' 375 '+(20+34*j)+' 519 l26 -5 Q'+(70+27*j+wind)+' 374 '+x1+' 321Z');
      for(let k=1;k<=4;k++){
        const a=x-5*k;
        line(c,'M'+a+' 64 Q'+(a+wind)+' 238 '+(x1-k)+' 308',1.2,k===3?paper:black);
        line(c,'M'+(x1+k)+' 334 Q'+(79+24*j)+' 380 '+(63+33*j+k*4)+' 497',1,k%3?paper:black);
      }
    }
    c.restore();
    fill(c,'M79 302 Q114 313 147 298 L144 325 Q116 338 79 327Z');
    for(let j=0;j<4;j++)line(c,'M86 '+(307+4*j)+'q25 8 54 -3',1.4,paper);
    c.translate(134,316);c.rotate(-.33+.12*sin(2*t+side));
    line(c,'M0 0Q14 26 7 57',6);
    dot(c,7,58,9);dot(c,7,58,6,paper);
    fill(c,'M3 58Q-13 80 -7 108L24 106Q26 80 10 58Z',paper);
    for(let i=0;i<7;i++)ray(c,5+.8*i,63,-6+i*5,107-4*r(i),2);
    c.restore();
  }
  function valance(c,d){
    c.save();c.translate(0,-168*d);
    for(let x of [405,195,615]){
      c.save();c.translate(x,42);
      const panel=new Path2D('M-146 0H146 Q128 91 0 104 Q-127 98 -146 0');
      fill(c,panel,red);line(c,panel,6);
      for(let i=1;i<=12;i++){
        let f=6+15*i;
        line(c,'M-139 3Q0 '+f+' 139 3',i%4===0?5:1.5,i%4===2?paper:black);
      }
      c.restore();
    }
    ray(c,36,41,764,41,17);ray(c,36,41,764,41,3,paper);
    dot(c,38,41,16);dot(c,762,41,16);c.restore();
  }
  function stage(c,t,d,r){
    c.save();c.translate(0,28*d);
    const frame=new Path2D('M80 53H720V488Q400 534 80 488Z');
    fill(c,frame);c.save();c.clip(frame);
    for(let i=0;i<45;i++){
      let x=125+12.5*i;ray(c,x,78,x,452,1+2*r(i),i%6===0?paper:red);
    }
    const a=12*sin(t);
    fill(c,shape([404+a,72,164,423,636,423]),paper);
    fill(c,'M80 388Q393 362 720 388V485H80Z',red);
    for(let i=0;i<26;i++)ray(c,140+21*i,387,20+i*31,479,1.7);
    oval(c,400,403,219,30);oval(c,400,399,212,27,paper);
    for(let i=0;i<4;i++)ray(c,90,445+8*i,710,445+8*i,i===2?5:2);
    c.restore();
    // The singer's place is empty until the viewer arrives.
    oval(c,434,409,74,5,red);oval(c,400,402,43,9);
    ray(c,400,403,400,295,10);ray(c,398,396,398,326,2,paper);
    ray(c,389,322,411,322,10);
    c.translate(400,289);c.rotate(-.11+.046*sin(2*t));
    line(c,'M-38 -32V-25C-38 24 38 24 38 -25V-32',7);
    line(c,'M17 1C49 10 50 65 27 113',3);
    const mic=new Path2D();mic.roundRect(-29,-81,58,80,22);
    fill(c,mic);line(c,mic,3,paper);
    for(let i=0;i<6;i++){
      const x=i===0||i===5?19:26;
      ray(c,-x,-65+i*9,x,-65+i*9,4,paper);
    }
    ray(c,0,-69,0,-16,8);dot(c,0,-11,4,red);
    for(let i=-4;i<=4;i++){
      c.save();c.translate(0,-47);c.rotate(i*.31);
      fill(c,shape([-2,-54,-5,-78-10*sin(4*t+i),3,-70-12*sin(4*t+i)]),red);
      c.restore();
    }
    c.restore();
  }
  function audience(c,t,d,r){
    for(let j=0;j<3;j++){
      const scale=1+j*.31;
      for(let i=0;i<13-2*j;i++){
        const v=i*2/(12-2*j)-1,ix=12*j+i;
        const bob=sin(3*t+v*7+j)*4+2*cos(t+i);
        const x=400+v*(297+11*j);
        const y=469+j*43-v*v*18+bob+9*r(ix)-52*d;
        const ink=j===1?red:black, edge=j===1?black:paper;
        // Three silhouettes reaching up catch the passing reactions.
        if(j===2&&(i===1||i===4||i===7)){
          c.save();c.translate(x,y+11);
          const sign=i===1?-1:1;
          c.scale(sign,1);c.rotate(-.16+.06*sin(t*4+i));
          const arm='M18 8Q41 -33 37 -63Q27 -67 27 -87Q29 -91 33 -87L36 -81 37 -100Q40 -104 43 -101L43 -85 46 -98Q51 -101 51 -97L50 -84Q56 -95 58 -90Q58 -71 50 -64Q58 -24 34 13Z';
          line(c,arm,4,paper);fill(c,arm);ray(c,35,-44,51,-45,4,red);c.restore();
        }
        c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(.12*sin(3*t+i+j));
        if(r(ix+81)<.31)dot(c,8,-18,9,ink);
        const bust=new Path2D('M-32 22Q-28 7 -9 5L-9 -4H9V5Q26 7 32 22Q4 26 -32 22');
        line(c,bust,2.3,edge);fill(c,bust,ink);
        dot(c,0,-8,16+r(ix+24)*3,edge);dot(c,0,-8,14+r(ix+24)*3,ink);
        if(r(ix+61)>.5)line(c,'M-11 -16 Q-4 -24 7 -18',1.5,edge);
        for(let k=0;k<3;k++)ray(c,-18+k*4,15,-22+k*4,20,1.2,edge);
        c.restore();
      }
    }
  }
  const bubble=new Path2D('M-15 42Q-72 33 -72 -8C-72 -69 72 -72 72 -8Q72 31 21 42Q4 62 -28 63Q-14 54 -15 42Z');
  function reaction(c,id,t,colour){
    const ink=colour===paper?black:paper;
    line(c,bubble,10,paper);fill(c,bubble,colour);line(c,bubble,4);
    if(id%3===0){
      c.translate(0,-6);c.scale(1+.068*sin(5*t),1+.068*sin(5*t));fill(c,heart,colour===paper?red:ink);
    }else if(id%3===1){
      for(let k=-1;k<=1;k++)dot(c,k*26,-6+6*sin(4*t-k),8,ink);
    }else{
      for(let k=-5;k<=5;k++){
        const amp=(5+20*abs(sin(t*3+k*.51)))*(1-k*k*.026);
        ray(c,k*8,-5-amp,k*8,-5+amp,4,ink);
      }
    }
  }
  const replies=[
   [246,277,.61,248,188,1.76,red],[554,310,.68,563,310,1.95,paper],
   [194,386,.46,191,403,1.5,black],[586,188,.54,466,64,1.19,red],
   [650,393,.36,689,123,.81,black],[302,355,.29,417,372,.78,red]
  ];
  function drawLayer(c,L,d,t,r){
    if(L===0){
      c.translate(0,-625*d*d);
      stage(c,t,d,r);return;
    }
    if(L===1){
      curtain(c,d,t,r,0);c.save();c.translate(800,0);c.scale(-1,1);
      curtain(c,d,t,r,1);c.restore();valance(c,d);return;
    }
    audience(c,t,d,r);
    replies.forEach(([x,y,z,u,v,w,color],i)=>{
      const k=min(1,max(0,(d-.07*i)/.65)), f=k*k*(3-2*k);
      c.save();c.translate(x+(u-x)*f+sin(t*2+i)*6,y+(v-y)*f+11*sin(t*2+i*3)+8*f*cos(t*i+i));
      c.rotate((i%2?.19:-.13)+.06*sin(t+i));const size=z+(w-z)*f;c.scale(size,size);
      reaction(c,i,t+i,color);c.restore();
    });
  }

  // The original negative edge has no drawn features. A low-amplitude ripple
  // suggests a profile at the boundary while preserving the full paper margin.
  function cutPaper(c,blocks,w,h,ratio,progress,scroll,hint,mouth){
    c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,w,h);
    c.fillStyle=paper;
    const phase=progress*PI/2,intro=ease(progress,0,.27);
    for(const b of blocks){
      const top=b.top-scroll,bottom=b.bottom-scroll;
      const away=max(0,-bottom,top-h);
      const extra=min(h*.58,w*.44)*(1-.80*ease(away,0,h*.263));
      if(top>h+extra||bottom< -extra)continue;
      if(b.reach>.38){c.fillRect(0,top-14,w,bottom-top+28);continue;}
      const right=b.x>.5,reach=(right?1-b.x:b.x)+b.reach;
      const start=top-extra,end=bottom+extra;
      c.save();
      if(right){c.translate(w,0);c.scale(-1,1)}
      const edge=new Path2D();edge.moveTo(-4,start);
      const mid=(top+bottom)/2,unit=max(h*.81,1.4*(bottom-top));
      for(let y=start;y<end+3;y+=mouth>0?1.5:3){
        const v=(y-start)/(end-start);
        const crest=.5+.5*sin(5*v+phase);
        const fall=ease(max(top-y,y-bottom),0,extra);
        let x=.014+.036*cos(PI*2*v-2.46)+.044*crest;
        if((hint>0||mouth>0)&&!b.hero){
          const z=(y-mid)/unit;
          const hill=(at,spread)=>exp(-(((z-at)/spread)**2));
          x+=hint*min(h/w,.65)*(.083*hill(.012,.061)-.020*hill(-.095,.09)+.024*hill(.16,.066)-.026*hill(.26,.072));
          // Two shallow convex arcs and a tapered seam. The soft envelope
          // leaves the nose, chin and safe text margin exactly where they were.
          const lip=.019*hill(.130,.025)-.015*hill(.156,.012)+.021*hill(.180,.026)-.008*hill(.217,.026);
          x+=mouth*min(h/w,.65)*lip;
        }
        edge.lineTo(w*(reach+max(0,x)*intro-(1-intro)*.019)*(1-fall),y);
      }
      edge.lineTo(-4,end+3);edge.closePath();c.fill(edge);c.restore();
    }
  }

  // Each stop has a camera center and width in viewport units, then pitch, yaw and roll.
  const shots = [
    [.758, .49, .72, .01, -.09, .13], [.23, .50, .98, .1, .08, -.16],
    [.83, .48, .89, -.11, -.06, -.13], [.25, .52, 1.15, .01, .04, .22],
    [.72, .49, .9, -.04, .11, -.12], [.25, .49, .99, .12, -.03, .27],
    [.74, .52, .8, .02, -.04, .08],
  ];
  const depth = [-9, 0, 13];
  let width, height, stops, blocks, poses, density, ratio;
  let frame = 0, lastTime = 0, elapsed = 0, lastPaint = -1, lastScroll = -1;
  let stageOpen = false;
  let pointerX = 0, pointerY = 0, tipX = 0, tipY = 0;

  function measure() {
    width = root.clientWidth;
    height = innerHeight;
    const rect = stageSlot.getBoundingClientRect();
    const size = min(rect.width, rect.height * 4 / 3);
    poses = [[(rect.x + rect.width / 2) / width, (rect.y + scrollY + rect.height / 2) / height,
      .94 * size / width, 0, 0, 0], ...shots];
    stops = scenes.map(el => {
      const box = el.getBoundingClientRect();
      return Math.round(box.top + scrollY - max(0, (height - box.height) / 2));
    });
    blocks = scenes.map((scene, i) => {
      const box = scene.querySelector('.encore-copy').getBoundingClientRect();
      return { hero: i === 0, top: box.top + scrollY, bottom: box.bottom + scrollY,
        x: (box.left + box.right) / (2 * width), reach: (box.width / 2 + 18) / width };
    });
    density = min(devicePixelRatio, 1.6);
    ratio = min(2.15, max(1.15, Math.ceil(width * devicePixelRatio / 400) / 2));
    for (const sheet of sheets) {
      if (sheet.width !== Math.round(1032 * ratio)) sheet.width = Math.round(1032 * ratio);
      if (sheet.height !== Math.round(824 * ratio)) sheet.height = Math.round(824 * ratio);
    }
    if (mask.width !== Math.round(width * density)) mask.width = Math.round(width * density);
    if (mask.height !== Math.round(height * density)) mask.height = Math.round(height * density);
    lastScroll = lastPaint = -1;
    schedule();
  }

  function progress(y) {
    let i = 0;
    while (i < stops.length - 2 && y > stops[i + 1]) i++;
    const t = min(1, max(0, (y - stops[i]) / (stops[i + 1] - stops[i] || 1)));
    return i + mix(t, ease(t), .45);
  }

  // Blend the direct path with a curved path. All chapter centers stay exact.
  function camera(p) {
    const index = min(poses.length - 2, floor(p)), f = p - index;
    const a = poses[index], b = poses[index + 1];
    const left = poses[index - 1] || a, right = poses[index + 2] || b;
    return a.map((x, j) => {
      const y = b[j], u = 1 - f;
      const cubic = mix(x, y, ease(f)) + .5 * f * u * (u * (y - left[j]) - f * (right[j] - x));
      return mix(mix(x, y, f), cubic, .58 * sin(f * PI));
    });
  }

  function project(p, dive) {
    const [x, y, z, pitch, yaw, roll] = camera(p);
    const scale = z * width / 800;
    const focal = height / (2 * Math.tan(mix(39, 49 + 3 * sin(p * 1.91), dive) * PI / 360));
    const lean = live() ? 1 - .78 * ease(p, 0, .67) : 0;
    sheets.forEach((sheet, i) => {
      const dx = (x - .5) * width + lean * tipX * (i + 1) * 3 * scale;
      const dy = (y - .5) * height - lean * tipY * (i + 1) * 3 * scale;
      const dz = depth[i] * dive * min(scale, focal / 280);
      sheet.style.transform = `translate(${width/2}px,${height/2}px) perspective(${focal}px)
        translate3d(${dx}px,${dy}px,${dz}px) rotateZ(${-roll}rad)
        rotateY(${yaw + lean * tipX * .062}rad) rotateX(${-pitch - lean * tipY * .044}rad)
        scale(${scale}) translate(-516px,-412px)`;
    });
    ink.style.opacity = mix(1, settings.ink, ease(p, .16, .9));
  }

  function paint(dive) {
    const t = elapsed * TAU / 10000;
    contexts.forEach((c, index) => {
      // Once the curtains have opened, only the audience plate is visible.
      if (index < 2 && dive === 1 && stageOpen) return;
      c.resetTransform();
      c.clearRect(0, 0, c.canvas.width, c.canvas.height);
      if (index < 2 && dive === 1) return;
      c.setTransform(ratio, 0, 0, ratio, 116 * ratio, 112 * ratio);
      c.lineJoin = 'round';
      c.save();
      if (index < 2) c.globalAlpha = 1 - ease(dive, .79, 1);
      drawLayer(c, index, dive, t, sample);
      c.restore();
    });
    stageOpen = dive === 1;
    lastPaint = elapsed;
  }

  function draw(now) {
    frame = 0;
    const dt = lastTime ? min(75, now - lastTime) : 0;
    lastTime = now;
    const y = max(0, scrollY);
    const raw = progress(y);
    const p = live() ? raw : Math.round(raw);
    const dive = ease(p, 0, .91);
    const moved = lastScroll !== y;
    const tilt = abs(pointerX - tipX) + abs(pointerY - tipY) > .001;
    if (live()) {
      elapsed += dt;
      tipX = mix(tipX, pointerX, 1 - exp(-dt * .0068));
      tipY = mix(tipY, pointerY, 1 - exp(-dt * .0068));
    }
    if (lastPaint < 0 || (moved && (p <= 1 || lastScroll < stops[1])) ||
        elapsed - lastPaint >= (dive < 1 ? 32 : 62)) paint(dive);
    if (moved || tilt) project(p, dive);
    if (moved) {
      mask.hidden = p === 0;
      if (!mask.hidden) cutPaper(paperContext, blocks, width, height, density, p, y, settings.curve, settings.mouth);
      root.style.setProperty('--read', min(1, y / (root.scrollHeight - height)));
    }
    lastScroll = y;
    if (live()) schedule();
  }
  function schedule() {
    if (!frame && !document.hidden && desktop.matches) frame = requestAnimationFrame(draw);
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = lastTime = 0;
    world.hidden = !desktop.matches;
    remix.hidden = world.hidden;
    if (!world.hidden && !document.hidden) measure();
  }

  remix.addEventListener('click', () => {
    seed = seed === 80 ? 72 : seed + 1;
    lastPaint = -1;
    schedule();
  });
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !desktop.matches || !live()) return;
    pointerX = event.clientX / width * 2 - 1;
    pointerY = event.clientY / height * 2 - 1;
  }, { passive: true });
  window.addEventListener('pointerout', event => {
    if (!event.relatedTarget) pointerX = pointerY = 0;
  });
  window.addEventListener('resize', sync);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('mymio-motion', sync);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  new ResizeObserver(() => { if (desktop.matches) measure(); }).observe($('#main'));
  document.fonts.ready.then(sync);
  sync();
})();
