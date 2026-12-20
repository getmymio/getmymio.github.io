(() => {
  'use strict';

  const mount = document.getElementById('facecast-demo');
  if (!mount) return;

  const modes = {
    catch: ['Catch a beach ball', 'Move an open tracked hand into the ring when it turns green, or use Catch ball. It bounces away harmlessly if you miss.'],
    water: ['Try a sip or a spill', 'Automatic mode lifts the bottle. In tracked-hand mode, pinch it and guide it toward your mouth. A missed pour leaves droplets for about 12 seconds.'],
    wardrobe: ['Wear an outfit', 'Choose one yourself or let a viewer redeem it. The timer is 60 seconds by default and adjustable from 10 seconds to 10 minutes.'],
    cleanup: ['Clean the stage', 'Tomatoes stay for 1 minute and wheelchairs for 3. The maid’s wipe can clear tomatoes early and dry the avatar while the wheelchair stays intact.'],
    winter: ['Try the Christmas pack', 'Turn on snowfall or launch a six-snowball barrage. In Yap! by Mymio, snowfall can sit over your avatar or run as a separate OBS Browser Source.'],
  };

  const outfits = {
    trucker: ['Trucker', 'Pull horn cord', 'Pull the cord with a tracked hand.', 'Horn pulled.'],
    maid: ['Maid', 'Wipe the stage', 'Pinch and sweep a tracked hand across the spill.', 'Tomato and water cleared. The wheelchair is still on stage.'],
    rockstar: ['Rockstar', 'Strum guitar', 'Sweep a tracked hand across the strings.', 'Power chord.'],
    business: ['Business', 'Nod to approve', 'Nod, then return to your starting position.', 'Approved.'],
    nerd: ['Nerd', 'Scan with palm', 'Hold an open palm beside the glasses.', 'Scan complete.'],
    dinosaur: ['Dinosaur', 'Roar', 'Hold your mouth open to roar.', 'Roar.'],
  };

  const outfitArt = {
    trucker: {
      chest: '<path fill="#383942" stroke="#ac8365" d="M-86 100 0 76l86 24 37 55v45h-246v-45z"/><path d="M-72 117h144m-151 22h158m-169 22h180m-183 23h186M-63 103v97m29-104v104m68-104v104m29-97v97" stroke="#ac8365" opacity=".56"/><path d="M-24 91 0 119l24-28m-24 28v81" stroke="#e4cbb5"/>',
      head: '<path fill="#bc895f" stroke="#edcaa8" d="M-64-40c0-26 15-47 50-49 35-2 61 11 65 43l-39 9-76-1z"/><path fill="#615344" stroke="#e5b58f" d="M-64-42c30-12 76-9 124 0 23 4 16 10 2 12l-126-1z"/><path d="M-17 38c-18-10-25 8-44 3 15 20 37 10 44 4 7 6 29 16 44-4-19 5-26-13-44-3z" fill="#544034"/>',
    },
    maid: {
      chest: '<path fill="#323033" stroke="#8b817a" d="M-85 103-41 85h82l44 18 38 56v41h-246v-41z"/><path fill="#ece4d6" stroke="#b6aa9c" d="M-47 90-19 101 0 127l19-26 28-11-25 50h25l24 60H-71l24-60h25z"/><path d="M-58 176h115m-94-12v36m76-36v36M0 146v24" stroke="#b6aa9c"/>',
      head: '<path d="M-66-50q3-9 10-8-4-13 10-12 1-17 14-10 9-15 19-5 11-15 22 0 13-12 21 5 16-4 18 10 13-1 9 13 7-1 9 8z" fill="#eee7dc" stroke="#cbb9aa"/><path d="M-60-50q59-20 120 0" stroke="#77665f" fill="none"/>',
    },
    rockstar: {
      chest: '<path fill="#40333b" stroke="#b7819a" d="M-85 103-37 84h74l48 19 38 56v41h-246v-41z"/><path fill="#755368" stroke="#c39ba9" d="M-46 87-65 135l32 16-9 49H5L-15 111l-16-22zm92 0 19 48-32 16 9 49H9l13-89 9-22z"/><path fill="#bb755c" stroke="#ecc4a9" d="m-55 175 27-1 20-26 22 5 58-52 7 11-55 57-1 23-26 7-10-12-42 1z"/><path d="m-18 177 92-71" stroke="#eee2cb"/>',
      head: '<path fill="#796558" stroke="#c49f85" d="M-75-24q-17-45 23-62c15-16 49-25 73-11 41 5 69 25 59 75 14 26 8 89 22 109-30-1-52-30-52-70l-8-53q-38-17-58-4-20 16-48 14l11 50q-4 50-39 57c27-33 9-83 17-105z"/><path d="M-78 7q-8 39-18 58m156-41q8 32 22 49M-42-76q53-24 94 11" stroke="#a48874" fill="none"/>',
    },
    business: {
      chest: '<path fill="#414953" stroke="#929aaa" d="M-87 101-38 81h76l49 20 36 57v42h-246v-42z"/><path fill="#e1d5c4" d="m-30 83 30 92 30-92z"/><path fill="#a16d62" d="m-9 99 9-7 9 7-3 12 6 42-12 21-12-21 6-42z"/><path d="m-38 85-27 48 30 13-9 16 31 38m51-115 27 48-30 13 9 16-31 38m30-35h36" fill="none" stroke="#aeb2b5"/>',
      head: '<path fill="#5e4f45" stroke="#ac9281" d="M-65-26q-7-57 39-62 52-14 77 19 14 20 10 44-14-18-29-35-22 20-87 15z"/><path d="M-48-57q35-3 69-21" fill="none" stroke="#9e8170"/>',
    },
    nerd: {
      chest: '<path fill="#5a6252" stroke="#9ba389" d="M-86 102-40 83h80l46 19 37 58v40h-246v-40z"/><path fill="#dacfb7" d="m-37 86 37 39 37-39-5 35-32 35-32-35z"/><path fill="#a16a55" stroke="#ddae88" d="m-27 112 27 12 27-12v29L0 128l-27 13z"/><path d="M58 152v32h34v-32zM65 159h20m-20 7h20m-20 7h20" stroke="#d8c8a5" fill="#3d483f"/>',
      head: '<path d="M-54-7h47v27h-47zm56 0h47v27H2zM-7 3h9m-56-1h-9m112 0h12" fill="none" stroke="#493d35" stroke-width="5"/>',
    },
    dinosaur: {
      chest: '<path fill="#4e6256" stroke="#a5b29a" d="M-88 100-36 84h72l52 16 35 61v39h-246v-39z"/><path fill="#a2a98a" stroke="#d2c9a3" d="M-52 137q15-29 52-29t52 29v63H-52z"/><path d="M-52 151h104m-104 19h104m-104 19h104" fill="none" stroke="#738271"/>',
      head: '<path fill="#4e6256" stroke="#bcc5ab" d="M-70 49q-22-31-14-74 8-59 70-67 41-9 73 20 29 11 40 37l-13 13H58q9 52-15 77l-8-20q15-24 8-59l-91 0q-8 37 10 64l-7 16z"/><path d="m58-24 6 13 7-13 8 9 7-9" fill="#e9dfc6" stroke="#bcb095"/><circle cx="66" cy="-41" r="3" fill="#282e2b"/><circle cx="82" cy="-38" r="2" fill="#282e2b"/>',
    },
    winter: {
      chest: '<path fill="#713f38" stroke="#b27d68" d="M-87 101-38 85h76l49 16 36 59v40h-246v-40z"/><path fill="#ded0b7" stroke="#b29b81" d="m-57 93 17-9q40 22 80 0l17 9-21 18v14l-28 11v64h-16v-64l-28-11v-14z"/><path d="m-97 161 28-17m166 17-28-17" stroke="#a26e5d"/>',
      head: '<path d="M-65-48q0-54 39-62 30-6 58 22 18 18 47 12-3 22-20 26l-125 10z" fill="#a65848" stroke="#dc9981"/><path d="M-70-55q63-14 132 0l-2 17q-67-10-131 2z" fill="#e6d7be" stroke="#ab8d73"/><circle cx="79" cy="-73" r="10" fill="#e6d7be" stroke="#ab8d73"/>',
    },
  };

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const motionOff = () => reduce.matches || document.documentElement.dataset.motion === 'off';
  const state = {mode:'catch',phase:'idle',water:'tracked',outfit:'trucker',source:'viewer',worn:null,manual:null,acted:false,cleaned:false,snow:false,status:''};
  let pending = 0;

  mount.innerHTML = `
    <div class="fc-bench">
      <div class="fc-tabs" role="tablist" aria-label="Facecast walkthrough">
        ${Object.entries({catch:'Beach ball',water:'Water',wardrobe:'Wardrobe',cleanup:'Cleanup',winter:'Christmas pack'}).map(([key,label],index)=>`<button type="button" id="fc-tab-${key}" role="tab" data-mode="${key}" aria-controls="fc-panel" aria-selected="${!index}" tabindex="${index?-1:0}">${label}</button>`).join('')}
      </div>
      <div class="fc-panel" id="fc-panel" role="tabpanel" aria-labelledby="fc-tab-catch">
        <div class="fc-stage" aria-hidden="true"></div>
        <div class="fc-controls">
          <h3 tabindex="-1" class="fc-heading"></h3>
          <p class="fc-instruction"></p>
          <div class="fc-actions"></div>
          <p class="fc-status" aria-live="polite" aria-atomic="true"></p>
        </div>
      </div>
      <div class="fc-foot"><span>Browser demonstration. Camera access is not needed.</span><span>Facecast in Yap! by Mymio</span></div>
    </div>`;

  const tablist = mount.querySelector('.fc-tabs');
  const tabs = [...tablist.querySelectorAll('button')];
  const panel = mount.querySelector('.fc-panel');
  const stage = mount.querySelector('.fc-stage');
  const heading = mount.querySelector('.fc-heading');
  const instruction = mount.querySelector('.fc-instruction');
  const actions = mount.querySelector('.fc-actions');
  const status = mount.querySelector('.fc-status');

  const button = (id,label,secondary=false) => `<button type="button" class="fc-action${secondary?' fc-secondary':''}" data-action="${id}">${label}</button>`;
  const group = (name,label,options,current) => `<label class="fc-field"><span id="fc-field-${name}">${label}</span><select data-field="${name}" aria-labelledby="fc-field-${name}">${Object.entries(options).map(([key,value])=>`<option value="${key}"${current===key?' selected':''}>${value}</option>`).join('')}</select></label>`;

  function avatar(id, expression) {
    const outfit = outfitArt[id];
    const face = expression==='roar'?'M-17 39c-2-13 10-18 17-18s19 5 17 18c-4 11-30 11-34 0z':'M-17 36q17 11 34 0';
    return `<g transform="translate(326 139)">
      ${outfit?.chest ?? '<path d="M-83 101-35 84h70l48 17 40 59v40h-246v-40z" fill="#3d4345" stroke="#747578"/><path d="m-37 84 37 42 37-42M-81 139l23 61m139-61-23 61" fill="none" stroke="#96958c"/>'}
      <path d="M-29 57v27q29 22 58 0V57z" fill="#b88d71" stroke="#dfbca0"/>
      <path d="M-64 10v-39q0-54 64-54t64 54V10q-5 36-39 53H-25Q-59 46-64 10z" fill="#d6ad8d" stroke="#ead5bd"/>
      <path d="M-63-18q-3-55 39-61 25-13 56 2 27 10 28 44-13-14-26-25-27 18-70 16z" fill="#605247" stroke="#978070"/>
      <path d="M-43-10h19m48 0h19M-4 2q-5 15-8 19H0" stroke="#7c5c4f" fill="none"/>
      <circle cx="-33" cy="2" r="3.4" fill="#352c2b"/><circle cx="33" cy="2" r="3.4" fill="#352c2b"/>
      <path d="${face}" stroke="#855b50" fill="${expression==='roar'?'#855b50':'none'}"/>
      ${outfit?.head ?? ''}
    </g>`;
  }

  const chair = '<g transform="translate(500 289)"><circle cx="12" cy="24" r="28" fill="#282829" stroke="#b4b9b5" stroke-width="3"/><circle cx="12" cy="24" r="16" fill="none" stroke="#666c69"/><path d="m-5-24 5 39h23l19 23h16M-20-24h15m-1 20h37m-19 7 19 29" fill="none" stroke="#d4d9cf" stroke-width="4"/><circle cx="47" cy="41" r="6" fill="#b4b9b5"/></g>';
  const tomato = '<path d="M73 300q-19-21 16-15l10-18 16 17q40-11 34 3l21 8-36 5 23 14-45-9-18 12-3-15-27 2z" fill="#a24e3b" stroke="#d57b64"/><path d="m99 286 9-6 11 7m-30 13h9m35-9 11 1" fill="none" stroke="#dca091"/>';
  const droplets = '<path d="M268 164q-15 15-5 18 9 2 5-18zm106 1q-15 15-5 18 9 2 5-18zm-14-23q-13 13-5 17 8 2 5-17zm-49 31q-11 15-2 17 8 1 2-17z" fill="#9bbbc1" stroke="#c1d3d1"/>';
  const ball = '<g class="fc-ball"><circle r="26" fill="#e3d2b8" stroke="#fae5c8"/><path d="M0-25q-13 28 16 43-22 16-38-6-8-22 22-37z" fill="#b86851"/><path d="M1-25q19 8 22 18-20-1-26-8z" fill="#8e9e91"/><circle cx="0" cy="-22" r="5" fill="#f4dcc0"/></g>';
  const palm = '<g class="fc-palm"><path d="M-9 38 7 12l-9-16q-4-8 3-10 2-1 6 4l6 6 2-24q0-5 4-5t4 5L24-9l7-24q1-5 5-4 3 1 2 6l-3 25 9-17q3-4 6-2t0 7L42 0l8-7q4-3 7 0 2 3-2 8L38 20 26 46z" fill="#af8a76" stroke="#e5c4ac"/><path d="m9 14 17 8m-22 4 27 15" fill="none" stroke="#785b4f"/></g>';
  const bottle = '<g class="fc-bottle"><path d="M-13-42h25v14l10 13v49q0 8-7 8h-31q-7 0-7-8v-49l10-13z" fill="#597077" stroke="#b5c8c6"/><path d="M-22 6h44v27q0 7-7 7h-30q-7 0-7-7z" fill="#87a9ab"/><path d="M-16-43h31v-10h-31zM-14 18h28" stroke="#b5c8c6" fill="none"/></g>';
  const towel = '<g class="fc-wipe"><path d="M-36-28-24-34l81 2-7 57-81-3z" fill="#dbceba" stroke="#f4dfca"/><path d="m-25-19 72 2m-73 33 70 1m-64-24 66 1" stroke="#ad9c89" fill="none"/></g>';
  const flurry = Array.from({length:26},(_,i)=>`<circle cx="${(i*137+39)%650}" cy="${(i*83+27)%340}" r="${1.5+i%3}" opacity="${.45+i%4*.14}"/>`).join('');
  const snowfall = `<g class="fc-snow-drift" fill="#e4e4dc">${flurry}<g transform="translate(0 -340)">${flurry}</g></g>`;
  const barrage = Array.from({length:6},(_,i)=>`<g transform="translate(${255+i*19} ${138+i%3*15})"><g class="fc-snow-shot" style="animation-delay:${i*72}ms"><circle r="12" fill="#e5e7df" stroke="#a6b1ac" stroke-width="2"/><path d="M-6-3q4-5 8-4" fill="none" stroke="#fff7e7" stroke-width="2"/></g></g>`).join('');

  function draw() {
    const {mode,phase,worn,acted,cleaned} = state;
    const messy = mode==='cleanup' || (mode==='wardrobe' && worn?.id==='maid');
    const expression = mode==='wardrobe' && worn?.id==='dinosaur' && acted?'roar':'';
    let animation = '';
    if (mode==='catch') {
      const target = phase==='ready' || phase==='caught';
      animation = `<path d="M105 213Q170 106 240 156" fill="none" stroke="#988376" stroke-dasharray="4 7"/>
        <circle cx="237" cy="156" r="42" fill="none" stroke="${target?'#aabb9b':'#706b61'}" stroke-width="${target?2:1}"/>
        <g transform="translate(${phase==='caught'?222:phase==='bounce'?157:phase==='idle'?105:237} ${phase==='bounce'?285:phase==='idle'?213:156})" class="fc-ball-${phase}">${ball}</g>
        ${phase==='caught'?`<g transform="translate(187 172)" class="fc-hand-approach">${palm}</g>`:''}`;
    } else if (mode==='water') {
      const pouring = phase==='sip' || phase==='spill';
      animation = `<g transform="translate(${pouring?230:156} ${pouring?158:239})" class="fc-bottle-${phase}">
        <g transform="rotate(${pouring?81:0})">${bottle}</g>${state.water==='tracked' && phase!=='idle'?`<g transform="translate(-29 20) scale(.72)">${palm}</g>`:''}</g>
        ${pouring?`<path class="fc-stream" d="M274 149q34 2 47 ${phase==='sip'?22:52}" stroke="#bad1d1" stroke-width="5" fill="none"/>`:''}${phase==='spill'?`<g class="fc-spill-droplets">${droplets}</g>`:''}`;
    } else if (mode==='wardrobe' && worn) {
      const actionArt = {
        trucker:'<path class="fc-signal" d="M450 135q34-10 53-38m-43 62q54-3 82-34" stroke="#deb292" stroke-width="3" fill="none"/>',
        rockstar:'<path class="fc-signal" d="m243 211-32-23m33 35-41 2m54 6-27 26m174-71 37-20m-24 37 39 4" stroke="#e4b49f" stroke-width="3" fill="none"/>',
        business:'<g transform="translate(495 149)" class="fc-stamp"><circle r="30" fill="#424f42" stroke="#9cb798"/><path d="m-11 0 8 9 15-18" fill="none" stroke="#c4d5bb" stroke-width="3"/></g>',
        nerd:'<path class="fc-signal" d="M389 104h34v34m-34-17h17v34" fill="none" stroke="#a0bbb0" stroke-width="3"/>',
        dinosaur:'<path class="fc-signal" d="M426 143q44 24 0 47m20-59q66 36 0 71" stroke="#c4c9a6" stroke-width="3" fill="none"/>',
        maid:`<g transform="translate(217 204)">${towel}</g>`,
      };
      if (acted) animation = actionArt[worn.id];
    } else if (mode==='cleanup' && cleaned) {
      animation = `<g transform="translate(164 252)">${towel}</g>`;
    } else if (mode==='winter') {
      animation = (state.snow?snowfall:'')+(phase==='barrage'?barrage:'');
    }
    const modeLabel = mode==='catch'?'THROW PATH':mode==='water'?'BOTTLE PATH':mode==='wardrobe'?'OUTFIT PREVIEW':mode==='winter'?'WINTER EFFECTS':'STAGE PROPS';
    const readout = mode==='catch'?(phase==='caught'?'Caught':phase==='bounce'?'Missed safely':phase==='ready'?'Catch window':'Ready to throw'):
      mode==='water'?(phase==='spill'?'Splash detected':phase==='sip'?'Sip complete':state.water==='tracked'?'Tracked hand':'Automatic hand'):
      mode==='wardrobe'?(worn?(worn.source==='viewer'?'Viewer redemption':'Streamer selected'):'Awaiting outfit'):
      mode==='winter'?(state.snow?'Snowfall on':'Snowfall off'):(cleaned?'Chair stays in place':'Tomato and water ready to wipe');
    stage.innerHTML = `<svg viewBox="0 0 650 408" xmlns="http://www.w3.org/2000/svg">
      <rect width="650" height="408" fill="#242321"/>
      <path d="M21 82h608m-608 87h608m-608 87h608m-514-208v288m105-288v288m105-288v288m105-288v288m105-288v288" stroke="#383633" fill="none"/>
      <path d="M23 64V44h20m564 0h20v20M23 312v20h20m564 0h20v-20" stroke="#77716a" fill="none"/>
      <path d="M52 332h546" stroke="#686059"/>
      ${avatar(mode==='winter'?'winter':mode==='cleanup' && cleaned?'maid':worn?.id,expression)}
      ${messy ? (cleaned?`<g class="fc-cleared-mess">${tomato}${droplets}</g>`:tomato+droplets) : ''}
      ${messy ? chair : ''}
      ${animation}
      <rect x="0" y="340" width="650" height="68" fill="#1e1d1b"/>
      <path d="M0 340h650" stroke="#514d46"/>
      <circle cx="26" cy="374" r="4" fill="#df997b"/>
      <text x="40" y="379" class="fc-svg-label">${modeLabel}</text>
      <text x="624" y="379" text-anchor="end" class="fc-svg-state">${readout}</text>
    </svg>`;
  }

  function render(focus) {
    const {mode,phase,water,outfit,source,worn,cleaned} = state;
    draw();
    heading.textContent = modes[mode][0];
    instruction.textContent = modes[mode][1];
    if (mode==='catch') {
      actions.innerHTML = phase==='ready'?button('catch-ball','Simulate an open palm')+button('miss-ball','Let it bounce',true):
        phase==='flight'?'<span class="fc-progress" aria-hidden="true">Throwing…</span>':button('throw',phase==='idle'?'Throw the ball':'Throw again');
    } else if (mode==='water') {
      actions.innerHTML = group('water','Bottle control',{tracked:'Tracked hand',automatic:'Automatic hand'},water) +
        (water==='tracked' && phase==='idle'?button('grip','Simulate a pinch grip'):
          button('sip','Sip')+button('spill','Miss the mouth',true)+(phase==='sip'||phase==='spill'?button('reset-water','Reset bottle',true):''));
    } else if (mode==='wardrobe') {
      actions.innerHTML = group('outfit','Outfit',Object.fromEntries(Object.entries(outfits).map(([key,value])=>[key,value[0]])),outfit)+
        group('source','Put on by',{viewer:'Viewer redemption',manual:'Streamer choice'},source)+
        button('wear',source==='viewer'?'Simulate redemption':'Wear outfit')+
        (worn?`<p class="fc-gesture">${outfits[worn.id][2]}</p>`+button('gesture',outfits[worn.id][1],true)+
          button('remove',worn.source==='viewer'?'Fast-forward expiry':'Take off outfit',true):'');
    } else if (mode==='winter') {
      actions.innerHTML = button('toggle-snow',state.snow?'Stop snowfall':'Start snowfall')+
        button('snowball-barrage','Launch snowball barrage',true);
    } else {
      actions.innerHTML = cleaned?button('reset-stage','Reset the stage',true):button('wipe','Wipe in the maid outfit');
    }
    if (status.textContent!==state.status) status.textContent = state.status;
    if (focus) (actions.querySelector(`[data-action="${focus}"]`) ?? heading).focus();
  }

  function useMode(mode) {
    if (mode===state.mode) return;
    clearTimeout(pending);
    Object.assign(state,{mode,phase:'idle',worn:null,manual:null,acted:false,cleaned:false,snow:false,status:''});
    panel.setAttribute('aria-labelledby',`fc-tab-${mode}`);
    for (const tab of tabs) {
      const selected = tab.dataset.mode===mode;
      tab.setAttribute('aria-selected',String(selected));
      tab.tabIndex = selected?0:-1;
    }
    render();
  }

  function act(action) {
    if (action==='throw') {
      const openWindow = () => {
        state.phase = 'ready';
        state.status = 'Catch window open. Try an open palm or let the ball bounce.';
        render(document.activeElement===heading?'catch-ball':null);
      };
      if (motionOff()) { openWindow(); actions.querySelector('[data-action="catch-ball"]').focus(); return; }
      state.phase = 'flight';
      state.status = 'Ball approaching the target.';
      render('catch-ball');
      pending = setTimeout(openWindow,610);
      return;
    }
    const handlers = {
      'catch-ball':()=>{state.phase='caught';state.status='Caught with an open palm.';return 'throw';},
      'miss-ball':()=>{state.phase='bounce';state.status='The ball bounced away safely.';return 'throw';},
      grip:()=>{state.phase='held';state.status='Bottle held. Guide it to your mouth to sip.';return 'sip';},
      sip:()=>{state.phase='sip';state.status='Sip complete. The pour reached your mouth.';return 'sip';},
      spill:()=>{state.phase='spill';state.status='The water missed. The avatar stays wet for about 12 seconds.';return 'spill';},
      'reset-water':()=>{state.phase='idle';state.status='Bottle reset.';return state.water==='tracked'?'grip':'sip';},
      wear:()=>{
        state.worn={id:state.outfit,source:state.source};
        if (state.source==='manual') state.manual=state.worn;
        state.acted=false;
        state.cleaned=false;
        state.status=state.source==='viewer'?'Viewer redemption applied for 60 seconds. Expiry is simulated here.':'The outfit stays on until the streamer removes it.';
        return 'gesture';
      },
      gesture:()=>{
        if (!state.worn) return 'wear';
        state.acted=true;
        state.cleaned=state.worn.id==='maid';
        state.status=outfits[state.worn.id][3];
        return 'gesture';
      },
      remove:()=>{
        const expired=state.worn?.source==='viewer';
        if (!expired) state.manual=null;
        state.worn=state.manual;
        state.status=expired?(state.manual?`Redemption expired. Your ${outfits[state.manual.id][0].toLowerCase()} outfit is back.`:'The viewer outfit expired.'):'The streamer removed the outfit.';
        state.acted=false;
        state.cleaned=false;
        return 'wear';
      },
      wipe:()=>{state.cleaned=true;state.status='The maid wiped away tomato and water. The wheelchair stays in place.';return 'reset-stage';},
      'reset-stage':()=>{state.cleaned=false;state.status='Tomato and water restored for the demonstration.';return 'wipe';},
      'toggle-snow':()=>{state.snow=!state.snow;state.phase='idle';state.status=state.snow?'Snowfall is on.':'Snowfall is off.';return 'toggle-snow';},
      'snowball-barrage':()=>{state.phase='barrage';state.status='Six snowballs launched. In Live, a barrage can score one hit.';return 'snowball-barrage';},
    };
    if (Object.hasOwn(handlers,action)) render(handlers[action]());
  }

  tablist.addEventListener('click',event=>{
    const tab=event.target.closest('[data-mode]');
    if (tab) useMode(tab.dataset.mode);
  });
  tablist.addEventListener('keydown',event=>{
    const tab=event.target.closest('[data-mode]');
    const current=tabs.indexOf(tab);
    const step={ArrowLeft:-1,ArrowRight:1}[event.key];
    if (current<0 || (!step && event.key!=='Home' && event.key!=='End')) return;
    const target=event.key==='Home'?0:event.key==='End'?tabs.length-1:(current+step+tabs.length)%tabs.length;
    event.preventDefault();
    useMode(tabs[target].dataset.mode);
    tabs[target].focus();
  });
  actions.addEventListener('click',event=>{
    const control=event.target.closest('[data-action]');
    if (control) act(control.dataset.action);
  });
  actions.addEventListener('change',event=>{
    const field=event.target.dataset.field;
    if (field==='water') {
      state.water=event.target.value;
      state.phase='idle';
      state.status='';
    } else if (field==='outfit' || field==='source') state[field]=event.target.value;
    else return;
    render();
    actions.querySelector(`[data-field="${field}"]`)?.focus();
  });
  render();
})();
