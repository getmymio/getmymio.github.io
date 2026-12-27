// The preview stays in normal flow. The illustrated margins follow the actual
// chapter positions, including font changes and the expandable FAQ.
(() => {
  const main = document.querySelector('#main');
  const rig = main?.querySelector('.rig-print');
  if (!rig) return;

  const lyv = rig.classList.contains('audience-print');
  const spot = main.querySelector('.chapter-spot');
  const last = main.querySelector('.last-print');
  const sections = ['.product-lead', '.chapter-index', '.shelf, .sample-lab', '.journey', '.toolkit', '.common-questions']
    .map(selector => main.querySelector(selector));
  const desktop = matchMedia('(min-width:991px)');
  const reduce = matchMedia('(prefers-reduced-motion:reduce)');
  const ns = 'http://www.w3.org/2000/svg';
  const ink = '#181813', orange = '#fa511a', paper = '#f8f6ef';
  const clamp = n => Math.max(0, Math.min(1, n));
  const smooth = n => {const t = clamp(n); return t*t*(3-2*t)};
  const moving = () => !reduce.matches && document.documentElement.dataset.motion === 'on';
  function svg(type, attrs, parent) {
    const el = document.createElementNS(ns,type);
    for (const [k,v] of Object.entries(attrs)) el.setAttribute(k, v);
    parent.append(el);
    return el;
  }

  const print = svg('svg', {class:'margin-print','aria-hidden':'true',fill:'none',
    'stroke-linejoin':'round', 'stroke-linecap':'round'}, main);
  const paths = [], flags = [], cable = [];
  let signal;
  const leap = main.querySelector('.fish-leap');
  let first, start, finish, height, frame, topEdge, questionTop, pendingLayout = true;
  const subject = spot.querySelector(lyv ? '.camera-head' : '.bird-wing');
  const motion = (selector) => rig.querySelector(selector);
  const sides = motion(lyv ? '.cheering' : '.sound-marks');
  const floor = motion(lyv ? '.crowd-floor' : '.output-echo');

  function line(parent,d,width,stroke=ink) {
    return svg('path', {d,stroke,'stroke-width':width}, parent);
  }
  function wire(d, width, top, bottom, tint=ink) {
    const el = line(print,d,width,tint);
    el.setAttribute('pathLength','1');
    el.setAttribute('stroke-dasharray','1 1');
    paths.push({el,top,bottom});
  }

  // The cassette lead stays inked. Only the signal moves when scrolling.
  function cableSection(d, top, bottom) {
    const el = line(print, d, 3.4);
    cable.push({el, top, bottom, length: el.getTotalLength()});
  }

  function moveSignal(position, on) {
    if (!signal) return;
    const part = on && cable.find(({top, bottom}) => position >= top && position < bottom);
    signal.style.visibility = part ? '' : 'hidden';
    if (!part) return;
    const progress = smooth((position - part.top) / (part.bottom - part.top));
    const {x, y} = part.el.getPointAtLength(progress * part.length);
    signal.setAttribute('transform', `translate(${x} ${y})`);
  }

  function plug(x,y,k) {
    const group=svg('g',{transform:`translate(${x} ${y}) scale(${k})`},print);
    line(group,'M-95 0H-38',12);
    line(group,'M-90 0H-57',3,paper);
    line(group,'M-82 -6V6',3,paper);
    svg('rect',{x:-55,y:-15,width:51,height:30,rx:5,fill:orange,stroke:ink,'stroke-width':4},group);
    line(group,'M-39 -11V11M-31 -11V11M-23 -11V11',3);
    line(group,'M-4 0H17',16);
    return group;
  }

  // A loop of cable leads from the right ear to a quarter-inch jack. A second
  // cable becomes a changing set of engraved waveforms beside the feature list.
  function soundMargins(box, frameBox, demo, tools, questions, gutter, tape) {
    const k = frameBox.width/520;
    const x = frameBox.x+596*k, y = frameBox.y+447*frameBox.height/380;
    const edge = box.width-gutter*.46, deck = demo.y+demo.height*.165;
    const level = tools.y+tools.height*.09;
    const plugX = Math.max(box.width*.55, demo.x+436), curl = Math.max(plugX+128, box.width*.78);
    wire(`M${x-1} ${y} C${edge+35} ${y} ${edge+15} ${deck-54} ${edge-60} ${deck-27}
      S${curl+28} ${deck+32} ${curl-8} ${deck-16} c-24 -34 41 -52 40 -12
      C${curl+30} ${deck+32} ${plugX+64} ${deck-4} ${plugX} ${deck-4}`, 8*k,y,deck+42);
    paths.at(-1).plug = plug(plugX,deck-4,k);

    const startX=tools.x+tools.width*.42, endX=tools.x+tools.width*.94;
    for(let n=0;n<7;n++){
      let d='';
      for(let i=0;i<=186;i++){
        const u=i/186;
        const amplitude=Math.sin(Math.PI*u)**2*(26+16*Math.cos(3*Math.PI*u));
        const value=amplitude*Math.sin(u*29+n*.39)*(1-.053*n);
        d+=(i?'L':'M')+(startX+(endX-startX)*u).toFixed(1)+' '+(level+value).toFixed(1);
      }
      if (n === 0) line(print, d, 3.4);
      else wire(d,1.55,tools.y-15+8*n,level+66,n<2?ink:orange);
    }
    // Draw one cable in three adjoining stretches. Its long horizontal sweep
    // gets its own scroll interval so it reaches the tape even on wide screens.
    const margin = Math.min(gutter * .55, 65);
    const right = tools.x + tools.width + margin, left = tools.x - margin;
    const seam = questions.y, middle = box.width / 2;
    const socketX = tape.x + tape.width * .18, socketY = tape.y + tape.height * .4;
    cableSection(`M${endX} ${level} C${right} ${level} ${right-5} ${level+5} ${right-5} ${level+160}
      Q${right-23} ${level+228} ${right} ${level+282}
      C${right+32} ${level+340} ${right-35} ${level+352} ${right-25} ${level+306}
      C${right-6} ${level+240} ${right+12} ${level+407} ${right} ${level+490}
      S${right} ${seam-210} ${right} ${seam-110}`, level, seam-125);
    cableSection(`M${right} ${seam-110}
      C${right} ${seam+46} ${middle+185} ${seam-40} ${middle} ${seam}
      C${middle-175} ${seam+38} ${left} ${seam-58} ${left} ${seam+65}`,
      seam-125, seam+100);
    cableSection(`M${left} ${seam+65}
      C${left} ${seam+132} ${left-22} ${socketY} ${socketX} ${socketY}`,
      seam+100, socketY);
    signal = svg('circle', {r: 5.5, fill: orange, stroke: ink, 'stroke-width': 2}, print);
  }

  // Printed party streamers are made of separate front and back faces.
  // Their projected width varies along a curling centreline.
  function ribbon(x,y,length,span,turns,sign) {
    const mount=svg('g',{transform:`translate(${x} ${y}) scale(${sign} 1)`},print);
    const g=svg('g',{},mount);
    for(let i=0;i<turns*2;i++) {
      const d=i%2 ? -1:1;
      const u=i/(turns*2), v=(i+1)/(turns*2);
      const a=span*(1-.45*u), b=span*(1-.45*v);
      const l=length*u, h=length*v;
      const w=(1-u*.65)*12;
      const path=`M${-d*a} ${l} C${-d*a} ${h-w} ${d*b} ${l+6} ${d*b} ${h}
        C${d*b} ${l+16+w} ${-d*a} ${h+5} ${-d*a} ${l+w}Z`;
      svg('path',{d:path,fill:d===1?orange:ink},g);
    }
    flags.push({el:g,top:y,bottom:y+length});
  }

  function audienceMargins(box,frameBox,demo,tools,questions,gutter) {
    const width=box.width, edge=width-.43*gutter, left=gutter*.44;
    const stage=frameBox.y+frameBox.height*1.18;
    const span=Math.min(gutter*.29,31);
    ribbon(edge,stage-60,292,span,3,1);
    ribbon(left,demo.y+demo.height*.56,289,span,3,-1);
    ribbon(edge,tools.y+312,216,span,2,-1);
    ribbon(left,questions.y-138,222,span,2,1);

    // A hanging row of alternating printed pennants, anchored to the chapter.
    const x0=width*.423, x1=tools.x+tools.width-4;
    const y=tools.y+tools.height*.06;
    const sag=44;
    const arc=u=>4*sag*u*(1-u);
    wire(`M${x0} ${y}Q${(x0+x1)/2} ${y+2*sag} ${x1} ${y}`,2.4,tools.y-52,y+55);
    for(let i=0;i<13;i++){
      const u=(i+.5)/13;
      const x=x0+(x1-x0)*u;
      const size=Math.min(1,(x1-x0)/740);
      const group=svg('g',{transform:`translate(${x} ${y+arc(u)}) rotate(${Math.atan2(4*sag*(1-2*u),x1-x0)*180/Math.PI}) scale(${size})`},print);
      const flag=svg('g',{},group);
      svg('path',{d:'M-21 0H21L0 47Z',fill:i%3===0?paper:i%3===1?ink:orange,stroke:ink,'stroke-width':2.4},flag);
      line(flag,'M-15 6H15',2.8,i%3===1?paper:ink);
      if(i%3===0)line(flag,'M-12 12H13M-9 19H10M-6 26H7M-2 33H3',3,orange);
      flags.push({el:flag,top:tools.y-75+10*i,bottom:y+12+10*i});
    }
  }

  function measure(){
    const box=main.getBoundingClientRect();
    function local(el) {
      const rect=el.getBoundingClientRect();
      return {x:rect.left-box.left,y:rect.top-box.top,width:rect.width,height:rect.height};
    }
    const [lead,,demo,journey,tools,questions]=sections.map(local);
    height=innerHeight;
    topEdge=box.top+scrollY;
    questionTop=questions.y+topEdge;
    start=journey.y+box.top+scrollY;
    finish=start+journey.height;
    first=lead.height;
    paths.length=0;flags.length=0;
    cable.length=0;
    signal = null;
    print.replaceChildren();
    if (desktop.matches) {
      const draw=lyv?audienceMargins:soundMargins;
      draw(box,local(rig.parentElement),demo,tools,questions,lead.x,local(last));
    }
    pendingLayout=false;
  }

  function render(){
    frame=0;
    if(pendingLayout) measure();
    const y=scrollY, edge=y+height*.92-topEdge;
    const on=moving();
    const leave=on?smooth(y/first):0;
    const middle=on?smooth((y+height*.7-start)/(finish-start+height*.4)):.5;
    // Only the decorative strokes retract on reverse scroll.
    for (const path of paths) {
      const {el,top,bottom,plug}=path;
      const offset=on?1-smooth((edge-top)/(bottom-top)):0;
      const dash=offset.toFixed(3);
      if (path.dash === dash) continue;
      path.dash = dash;
      el.style.strokeDashoffset=dash;
      el.style.visibility = dash === '1.000' ? 'hidden' : '';
      if (plug) plug.style.opacity = smooth(1-offset*6);
    }
    for(const {el,top,bottom} of flags) {
      const progress=on?smooth((edge-top)/(bottom-top)):1;
      el.style.transform='scale(1,'+progress.toFixed(3)+')';
    }
    if(lyv){
      const takeoff=on?smooth((edge-first+45)/(height*.45)):1;
      leap.style.transform=`translate(${(takeoff-1)*62}px,${(1-takeoff)*27-Math.sin(takeoff*Math.PI)*20}px) rotate(${(takeoff-1)*12}deg)`;
      sides.style.transform=`translateY(${-63*leave}px)`;
      floor.style.transform=`translateY(${-42*leave}px)`;
      subject.style.rotate=`${-4+8*middle}deg`;
    }else{
      moveSignal(y + height * .58 - topEdge, on);
      sides.style.transform=`translateY(${-34*leave}px)`;
      floor.style.transform=`scaleY(${1+.48*leave})`;
      subject.style.rotate=`${-12*Math.sin(middle*Math.PI)}deg`;
    }
    if (lyv) last.style.transform=`translateY(${on?24*(1-smooth((y+height-questionTop)/height)):0}px)`;
  }
  function request(){
    if(!frame && !document.hidden) frame=requestAnimationFrame(render);
  }
  function resize(){pendingLayout=true;request()}
  const observer=new ResizeObserver(resize);
  for(const el of [main, ...sections,rig.parentElement]) observer.observe(el);
  const visibility=new IntersectionObserver(entries=>{
    for(const entry of entries) entry.target.classList.toggle('art-sleep',!entry.isIntersecting);
  });
  for(const el of [rig,spot,last])visibility.observe(el);
  window.addEventListener('scroll',request,{passive:true});
  window.addEventListener('resize',resize);
  window.addEventListener('mymio-motion',request);
  document.addEventListener('visibilitychange',request);
  reduce.addEventListener('change',request);
  render();
})();
