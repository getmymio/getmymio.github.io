(()=>{var lr={fish:"reed",forage:"berry",plant:"bloom"},es={pond:{cost:["reed","bloom"],visitor:"duck"},nest:{cost:["reed","berry"],visitor:"pigeon"},garden:{cost:["berry","bloom"],visitor:"bee"}},ts=[...Object.keys(lr),"build"],jh=()=>({action:null,start:null,due:null,items:[],homes:[],visitors:[],builtAt:null});function ca(n,e,t){if(!n||n.parked)return"Join a wagon before collecting.";let i=n.nature;if(i.action)return"Finish collecting first.";if(e==="build"){if(!Object.hasOwn(es,t))return"Choose pond, nest or garden.";if(i.homes.includes(t))return"This home already has a visitor.";if(!es[t].cost.every(r=>i.items.includes(r)))return"Bring "+es[t].cost.join(" and ")+"."}else if(i.items.includes(lr[e]))return"Already carrying a "+lr[e]+".";return null}function wl(n,e){let t=[];for(let i of Object.keys(es))ca(n,"build",i)||t.push("!build "+e+" "+i);for(let i of Object.keys(lr))ca(n,i)||t.push("!"+i+" "+e);return t}function qh(n,{verb:e,arg:t},i){let r=n.nature;if(e==="build"){let{cost:s,visitor:o}=es[t];return r.items=r.items.filter(a=>!s.includes(a)),r.homes.push(t),r.visitors.push(o),r.builtAt=i,n.marks++,"built a "+t+" for a "+o}return r.action=e,r.start=i,r.due=i+6e3,"set off for a "+lr[e]}function Yh(n){let e=lr[n.action];return n.items.push(e),n.action=n.start=n.due=null,e}var Ft=[{title:"Fogbound Ferry",craft:"bell",guests:{bell:"dog",lamp:"duck"},sites:[["mill","Flour wheel"],["oak","Acorn"],["boat","Oar"]]},{title:"Silk Orchard",craft:"kite",guests:{kite:"pigeon",lamp:"moth",bell:"bee"},sites:[["gate","Latch"],["hive","Honeycomb"],["well","Bucket"]]},{title:"Lantern Headland",craft:"scope",guests:{scope:"owl",lamp:"moth",bell:"goat",kite:"pigeon"},sites:[["cave","Bat"],["post","Envelope"],["star","Twinkle"]]}],ln=11e4,yt=1e5,vt=3*ln,qn=36e4,Zh=["Small supper","Small supper","Reunion","Lantern procession"],Zt=n=>n.ticketBase+n.index,gt=n=>n.t-n.index*ln,Jh=n=>n.origin===null?"waiting":n.t===qn?"ended":n.t>=vt?"supper":gt(n)>=yt?"travel":"gift",ns=n=>n.seats.size>=99||n.t>=vt||gt(n)>=yt,Xp={owl:"star",moth:"star",pigeon:"post",goat:"cave"},ua=n=>{let e=/^!(gift|lend|echo|trail|row|water|pick|beam|fish|forage|plant|build) ([1-9]\d{0,8})(?: ([a-z]+|\d{1,2}))?$/.exec(n);if(!e)return null;let[,t,i,r]=e;return["echo","row","water","pick","fish","forage","plant"].includes(t)&&r||t==="beam"&&!["cave","post","star"].includes(r)||t==="build"&&!["pond","nest","garden"].includes(r)||t==="lend"&&r&&!/^(?:0?[1-9]|[1-9]\d)$/.test(r)||t==="gift"&&!["pack","new","lamp","bell","kite","scope"].includes(r)||t==="trail"&&!Ft.some(s=>s.sites.some(([o])=>o===r))?null:{verb:t,id:Number(i),arg:r}};function Kh(n){Object.assign(n,{gift:null,side:null,guest:"",partner:null,loaned:!1,rescued:!1,order:0,giftAt:null,rescueAt:null,foundAt:null,task:null,taskAt:null,taskDue:null,signal:null,echoAt:null,clue:"",found:null,retryAt:0,missed:!1})}function $h({now:n=0,random:e=Math.random,pace:t,stakes:i="crew",ticketBase:r=1,legacy:s={}}={}){return{now:n,origin:null,t:0,rate:t==="relaxed"?.8:1,seed:Math.floor(e()*3)%3,ticketBase:r,stakes:i,index:0,people:new Map,seats:new Map,stops:[],previous:new Set,arrivals:new Set,active:new Set,counted:null,trimmed:!1,chairs:0,order:0,sites:new Set,lastEvent:null,ending:"",locate:0,legacy:{landmarks:Ft.map((o,a)=>s.landmarks?.[a]===!0),endings:[...new Set(Zh.filter(o=>Array.isArray(s.endings)&&s.endings.includes(o)))]}}}function wt(n,e,t,i){n.lastEvent={id:(n.lastEvent?.id??0)+1,kind:e,n:t,text:i,at:n.t}}function Qh(n,e,{returning:t}={}){let i=t?.n??n.seats.size+1;if(!n.seats.has(i)){let r={n:i,pack:"lamp",marks:0,misses:0,out:!1,stamps:[],nature:jh()};Kh(r),n.seats.set(i,r),n.arrivals.add(i)}n.seats.get(i).parked=!1,n.people.set(e.key,i),n.origin??=n.now,wt(n,"join",i,"Wagon "+i+" on the road")}function eu(n,e){let t=n.seats.get(n.people.get(e));t&&(t.parked=!0),n.people.delete(e)}function tu(n){return new Set([...n.previous,...n.arrivals,...n.active])}function El(n){let e=Math.max(1,(n.counted??tu(n)).size);return{census:e,target:Math.ceil(e*2/3),sitesNeeded:Math.min(3,e),locked:!!n.counted}}function ha(n,e,t=null){let i=Ft[n.index].sites;e.clue=i[(n.chairs+n.index+n.seed)%3][1],e.partner=t,e.rescued=!0,e.echoAt=e.task=e.taskDue=e.signal=null,e.rescueAt=n.t,e.marks++,e.stamps.push({stop:n.index+1,guest:e.guest,partner:t,found:null,rescueAt:n.t,foundAt:null}),n.chairs++}function da(n,e,t){if(!e?.gift||e.loaned||n.t>=vt)return null;let i=null;for(let r of n.seats.values())r.gift&&!r.parked&&!r.rescued&&r.side!==e.side&&(!t||r.n===t)&&(!i||r.order<i.order)&&(i=r);return i}function is(n,e){return e.rescued&&!e.found&&n.t>=e.retryAt&&!(n.stakes==="high"&&e.missed)&&n.t<vt}function nu(n,e,t){if(!t||t.id!==Zt(n))return"Use the current ticket "+Zt(n)+".";if(n.t>=vt)return"The guests are at supper.";if(ts.includes(t.verb))return gt(n)>=yt?"Gather again at the next stop.":ca(e,t.verb,t.arg);if(t.verb==="gift"){if(gt(n)>=yt)return"Gifts closed. Finish a favour or follow a clue.";if(e?.gift)return"Already given. Use !me to see your next action.";if(!["pack","new",Ft[n.index].craft,e?.pack??"lamp"].includes(t.arg))return"Give new or pack."}else if(e?.gift){if(t.verb==="echo"&&(e.rescued||e.echoAt!==null||["queued","rowing","beaming"].includes(e.task)))return"This rescue is already arranged.";if(t.verb==="lend"&&!da(n,e,Number(t.arg)))return"No opposite open hook. Try !echo "+Zt(n)+".";if(["row","water","pick","beam"].includes(t.verb)){if(e.rescued||e.echoAt!==null)return"This rescue is already arranged.";if(t.verb==="pick")return["growing","ripe"].includes(e.task)?null:"Water your tree before picking.";if(e.task!==null)return"Your rescue is already under way.";if(t.verb!==["row","water","beam"][n.index])return"Choose the rescue at this stop."}else if(t.verb==="trail"){if(!e.rescued)return"Rescue a guest before following their trail.";if(!is(n,e))return e.retryAt>n.t?"Wait for the clue to clear.":"Trail already played here.";if(!Ft[n.index].sites.some(([i])=>i===t.arg))return"Choose a landmark at this stop."}}else return"Give a tool first with !gift "+Zt(n)+" new.";return null}function iu(n,e,t,i){return nu(n,n.seats.get(i?.n),ua(e))}function ru(n,e,t){let i=ua(t),r=nu(n,e,i);if(r)return{error:r};n.active.add(e.n);let s=Ft[n.index],o="#"+e.n;if(ts.includes(i.verb))wt(n,i.verb,e.n,o+" "+qh(e,i,n.t));else if(i.verb==="gift"){e.giftAt=n.t;let a=i.arg==="new"||i.arg===s.craft;e.side=a?"new":"pack",e.gift=a?s.craft:e.pack,a||(e.pack=s.craft),e.guest=s.guests[e.gift],n.index===2&&(e.signal=Xp[e.guest]),e.order=++n.order,wt(n,"gift",e.n,o+" left a "+e.gift+" for the "+e.guest+" \xB7 kept "+e.pack)}else if(i.verb==="echo")e.task=e.taskDue=null,e.echoAt=Math.min(n.t+12e3,(n.index+1)*ln),wt(n,"echo",e.n,o+" rigged a solo echo");else if(i.verb==="pick")e.task==="growing"?(e.task="queued",wt(n,"pick",e.n,o+" will pick as soon as the fruit ripens")):(ha(n,e),wt(n,"rescue",e.n,o+" picked fruit for the "+e.guest));else if(i.verb==="beam"&&i.arg!==e.signal)wt(n,"signal",e.n,o+" \xB7 aim at the "+e.signal+" with !beam "+Zt(n)+" "+e.signal);else if(["row","water","beam"].includes(i.verb)){let[a,l,c]=[["rowing",7e3,"rowed out to the ferry"],["growing",6e3,"watered a tree"],["beaming",4e3,"lit the "+e.signal]][n.index];e.task=a,e.taskAt=n.t,e.taskDue=Math.min(n.t+l,(n.index+1)*ln),wt(n,i.verb,e.n,o+" "+c)}else if(i.verb==="lend"){let a=da(n,e,Number(i.arg));e.loaned=!0,a.loaned=!0,ha(n,a,e.n),e.rescued?(e.partner=a.n,e.stamps.at(-1).partner=a.n):ha(n,e,a.n),wt(n,"lend",e.n,o+" answered #"+a.n+" \xB7 "+n.chairs+" seated")}else s.sites.find(([,a])=>a===e.clue)[0]===i.arg?(e.found=i.arg,e.foundAt=n.t,e.stamps.at(-1).found=e.found,e.stamps.at(-1).foundAt=n.t,e.marks++,n.sites.add(i.arg),wt(n,"trail",e.n,o+" found a stitch at the "+i.arg)):(n.stakes==="high"&&!e.out?(e.missed=!0,e.out=++e.misses>=2):e.retryAt=n.t+8e3,wt(n,"miss",e.n,o+(e.missed?e.out?" \xB7 still helping the crew":" \xB7 try at the next stop":" \xB7 try again in "+8/n.rate+"s")));return{note:n.lastEvent.text}}function jp(n){let{target:e,sitesNeeded:t}=El(n);if(n.stops.push({stop:n.index+1,chairs:n.chairs,target:e,won:n.chairs>=e,dish:n.sites.size>=t}),n.t===vt){n.ending=Zh[n.stops.filter(i=>i.won).length],wt(n,"supper",0,n.ending);return}n.index++,n.previous=n.active,n.active=new Set,n.arrivals.clear(),n.counted=null,n.trimmed=!1,n.chairs=n.order=0,n.sites.clear();for(let i of n.seats.values())Kh(i);wt(n,"start",0,Ft[n.index].title+" \xB7 ticket "+Zt(n))}function su(n,e){if(e<=n.now||n.t===qn||(n.now=e,n.origin===null))return null;let t=Math.min(qn,Math.floor((e-n.origin)*n.rate));if(t<=n.t)return null;let i=n.lastEvent,r=Math.floor(n.t/1e3);for(;n.t<t&&n.t<vt;){let o=n.index*ln+(n.counted?n.trimmed?gt(n)<yt?yt:ln:75e3:25e3);for(let a of n.seats.values())o=Math.min(o,a.echoAt??1/0,a.taskDue??1/0,a.nature.due??1/0);if(n.t=Math.min(t,o),n.t<o)break;for(let a of n.seats.values())a.nature.due===n.t&&wt(n,"gather",a.n,"#"+a.n+" brought a "+Yh(a.nature)),a.taskDue===n.t&&a.task==="growing"?(a.task="ripe",a.taskDue=null,wt(n,"ripe",a.n,"#"+a.n+" \xB7 ripe fruit \xB7 !pick "+Zt(n))):(a.echoAt===n.t||a.taskDue===n.t)&&(ha(n,a),wt(n,"rescue",a.n,"#"+a.n+" \xB7 "+a.guest+" is safe"));if(gt(n)===25e3&&(n.counted=tu(n)),gt(n)===75e3){for(let a of n.previous)!n.active.has(a)&&!n.arrivals.has(a)&&n.counted.delete(a);n.trimmed=!0}gt(n)===yt&&wt(n,"departure",0,"Ten seconds to finish a favour"),gt(n)===ln&&jp(n)}return n.t=t,n.t===qn?(n.legacy={landmarks:n.stops.map(s=>s.won),endings:[...new Set([...n.legacy.endings,n.ending])]},wt(n,"ending",0,n.ending),{end:n.stops.filter(s=>s.won).length>=2?"won":"lost",legacy:n.legacy,note:n.ending}):i!==n.lastEvent||r!==Math.floor(n.t/1e3)?{}:null}var ui=(n,e)=>n.seats.get(n.people.get(e?.key)),rs=n=>({cmd:n,label:n.slice(1)}),Cl={lamp:"Light the table",bell:"Ring for supper",kite:"Raise the banner",scope:"Spot the last guest"},Ui=(n,e)=>"!gift "+Zt(n)+" "+e,pa=n=>Ft[n.index].sites,Al=n=>n.stamps.filter(e=>e.found).length;function qp(n,e){let{n:t,parked:i,pack:r,gift:s,side:o,guest:a,rescued:l,partner:c,clue:h,found:u,marks:d,misses:p,out:v,loaned:_}=e;return{n:t,parked:i,pack:r,gift:s,side:o,guest:a,rescued:l,partner:c,clue:h,found:u,marks:d,misses:p,out:v,loaned:_,task:e.task,taskAt:e.taskAt,taskMs:e.task==="ripe"?0:e.taskDue===null?null:e.taskDue-n.t,signal:e.signal,giftAt:e.giftAt,rescueAt:e.rescueAt,foundAt:e.foundAt,nature:{...e.nature,items:[...e.nature.items],homes:[...e.nature.homes],visitors:[...e.nature.visitors]},echoMs:e.echoAt===null?null:e.echoAt-n.t,retryMs:Math.max(0,e.retryAt-n.t),stamps:e.stamps.map(f=>({...f})),missed:e.missed,trailReady:is(n,e),job:Cl[r]}}function fa(n){let e=Zt(n);return[["!row "+e],["!water "+e,"!pick "+e],pa(n).map(([t])=>"!beam "+e+" "+t)][n.index]}function Yp(n){if(n.t>=vt)return["!me","!score"];let e=Zt(n),t=[];return ns(n)||t.push("!join"),gt(n)<yt&&t.push(Ui(n,n.index?"new":"bell"),Ui(n,n.index?"pack":"lamp")),t.push("!lend "+e,"!echo "+e),t.push(...n.index===2?["!beam "+e+" <place>"]:fa(n)),n.chairs&&t.push("!trail "+e+" <place>"),gt(n)<yt&&t.push("!fish "+e,"!forage "+e,"!plant "+e,"!build "+e+" <home>"),[...t,"!me","!help"]}function Zp(n){let{title:e,craft:t}=Ft[n.index],i=Array.from(n.seats.values(),o=>qp(n,o)),r=n.stakes==="high"&&n.t>=vt?i.filter(o=>!o.out&&Al(o)):[],s=Math.max(0,...r.map(Al));return{started:n.origin!==null,closed:ns(n),stakes:n.stakes,rate:n.rate,elapsedMs:n.t,remainingMs:qn-n.t,stop:n.index+1,ticket:Zt(n),title:e,phase:Jh(n),giftMs:Math.max(0,yt-gt(n)),stopMs:Math.max(0,ln-gt(n)),craft:t,sites:pa(n).map(([o,a])=>({place:o,clue:a,found:n.sites.has(o)})),seats:i,habitats:i.reduce((o,a)=>o+a.nature.homes.length,0),chairs:n.chairs,...El(n),wins:n.stops.filter(o=>o.won).length,dishes:n.stops.filter(o=>o.dish).length,stops:n.stops.map(o=>({...o})),commands:Yp(n),lastEvent:n.lastEvent&&{...n.lastEvent},ending:n.ending,legacy:structuredClone(n.legacy),showHelp:!1,huntWinners:r.filter(o=>Al(o)===s).map(o=>o.n)}}function au(n,e){let t=ui(n,e),i=Zt(n);if(!t||t.parked||n.t>=vt)return[];let r=gt(n)<yt?wl(t,i):[];if(!t.gift)return gt(n)>=yt?[]:[Ui(n,Ft[n.index].craft),Ui(n,t.pack),...r].map(rs);let s=[],o=da(n,t);if(o&&s.push("!lend "+i+" "+o.n),!t.rescued&&t.echoAt===null&&((t.task==="growing"||t.task==="ripe")&&s.push("!pick "+i),t.task===null&&(t.signal?s.push("!beam "+i+" "+t.signal,...pa(n).filter(([a])=>a!==t.signal).map(([a])=>"!beam "+i+" "+a)):s.push(fa(n)[0])),(!t.task||t.task==="growing"||t.task==="ripe")&&s.push("!echo "+i)),is(n,t))for(let[a]of pa(n))s.push("!trail "+i+" "+a);return[...s,...r].map(rs)}function ou(n,e){let t=ui(n,e);return!t||n.t>=vt?null:!t.gift&&gt(n)<yt?rs(Ui(n,t.n%2?Ft[n.index].craft:t.pack)):au(n,e)[0]??null}function lu(n){let e=Zp(n),t=e.ticket,i=e.ending||(e.started?e.phase==="travel"?"Finish a favour before departure":e.title+" \xB7 "+e.chairs+"/"+e.target+" seated":"Help the guests get home for supper"),r=(n.t>=vt?[]:gt(n)<yt?[Ui(n,"new"),Ui(n,"pack")]:["!lend "+t,"!echo "+t]).map(rs),s=["!lend "+t,"!echo "+t,...fa(n),...e.sites.map(l=>"!trail "+t+" "+l.place),...e.phase==="travel"?[]:["!fish "+t,"!forage "+t,"!plant "+t]].map(rs),o="Give one tool, keep the other. Answer a neighbour or echo your own gift.",a=n.t>=vt?e.ending+" \xB7 !me for your guests":[e.title+" #"+t,gt(n)<yt?"!gift "+t+" new gives "+e.craft+", !gift "+t+" pack gives your tool":"Gifts closed","!lend "+t+" [wagon] or !echo "+t,fa(n).join(" / "),"!trail "+t+" "+e.sites.map(l=>l.place).join("/"),"!fish "+t+" \u2192 reed, !forage "+t+" \u2192 berry, !plant "+t+" \u2192 bloom. !build "+t+" pond, nest or garden","!me to find your wagon","!game leave to park"].join(" \xB7 ");return{scene:{now:n.now,realtime:!0,started:e.started,elapsed:n.t,locate:n.locate,wagons:e},choices:r,actions:n.t>=vt?[]:s,prompt:i,hint:o,help:a,seconds:0,stats:[e.chairs+"/"+e.target+" chairs",e.wins+"/3 stops",e.dishes+"/3 dishes"]}}function cu(n,e,t){if(n.t>=vt)return Cl[t?.pack??"lamp"];if(t?.task==="rowing")return"Rowing across";if(t?.task==="queued")return"Harvest queued";if(t?.task==="beaming")return"Lighting the beacon";let i=ou(n,e)?.cmd;return i?.startsWith("!trail ")?"Match the clue to a landmark":i||(t?.echoAt?"Waiting for echo":t?.retryAt>n.t?"Wait for your next try":!t?.gift||t.missed||t.loaned?"Wait for the next stop":"Wait for a neighbour")}function Jp(n,e,t){if(t==="!help")return lu(n).help;if(t!=="!me"&&t!=="!score")return null;let i=ui(n,e);if(!i)return ns(n)?"Intake closed.":"Type !join to take a wagon.";let r=i.stamps.length;return["Wagon #"+i.n,i.pack,r+(r===1?" guest":" guests"),i.partner?"With #"+i.partner:"",is(n,i)?i.clue:"",i.signal?"Signal "+i.signal:"",cu(n,e,i),i.nature.items.join(" + "),i.nature.homes.join(" + ")].filter(Boolean).join(" \xB7 ")}function Kp(n,e){let t=ui(n,e);return t?{role:Cl[t.pack],level:1+t.stamps.length,detail:"#"+t.n+" \xB7 "+t.pack+" \xB7 "+t.stamps.length+" guests"}:null}function $p(n,e,t){let i=t.scene.wagons,r=ui(n,e),s=r?.found??(r?.missed?"Missed this stop":r?.retryAt>n.t?"Retry in "+Math.ceil((r.retryAt-n.t)/n.rate/1e3)+"s":r?.clue||"Rescue first"),o=cu(n,e,r),a=r?.nature,l=a?.action?a.action+" \xB7 "+Math.ceil((a.due-n.t)/n.rate/1e3)+"s":n.t>=vt?"Home":gt(n)>=yt?"Travelling":r?wl(r,i.ticket)[0]??"All done":"Join first";return{personal:{Pack:r?.pack??"lamp",Guest:r?.guest?r.guest+(r.partner?" + #"+r.partner:r.rescued?" seated":" waiting"):"Choose a gift",Supplies:a?.items.join(", ")||"Empty",Homes:a?.homes.join(", ")||"None yet",Nature:l,...r?.signal?{Signal:r.signal}:{},Stamps:r?.stamps.map(c=>c.guest).join(", ")||"None yet",Trail:s,"Next step":o,...n.stakes==="high"?{Hunt:r?.out?"Crew only":i.huntWinners.includes(r?.n)?"Lantern winner":(r?.misses??0)+"/2 misses"}:{}},shared:{Stop:i.title,Chairs:i.chairs+"/"+i.target,Dishes:i.dishes+"/3",Journey:i.wins+"/3 stops",Departure:n.t>=vt?"At supper":i.started?Math.ceil(i.stopMs/n.rate/1e3)+"s":"Waiting"}}}function Qp(n){let e=new Map;for(let[t,i]of n.people)e.set(t,n.seats.get(i).marks);return{best:Math.max(0,...e.values()),byKey:e}}var Jt={realtime:!0,individual:!0,keepProgress:!0,capacity:99,verbs:["gift","lend","echo","trail","row","water","pick","beam","me","help",...ts],interactions:["!gift","!lend","!echo","!trail","!row","!water","!pick","!beam"],create:$h,join:Qh,leave:eu,closed:ns,entryError:iu,view:lu,query:Jp,member:Kp,stats:$p,playerChoices:au,next:ou,scoreView:Qp,checkout:(n,e)=>({n:ui(n,e).n}),publicNumber:(n,e)=>ui(n,e)?.n,parse:(n,e)=>ua(e)?e:null,act:(n,e,{player:t})=>ru(n,ui(n,t),e),tick:(n,{now:e})=>su(n,e)};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ou=0,pc=1,Bu=2;var fc=1,ku=2,Fn=3,Lr=0,rn=1,On=2,bi=0,Ws=1,mc=2,gc=3,vc=4,zu=5,Dr=100,Gu=101,Vu=102,Hu=103,Wu=104,Xu=200,ju=201,qu=202,Yu=203,Zu=204,Ju=205,Ku=206,$u=207,Qu=208,ed=209,td=210,nd=211,id=212,rd=213,sd=214,Do=0,Uo=1,No=2,Xs=3,Fo=4,Oo=5,Bo=6,ko=7,ad=0,od=1,ld=2,si=0,cd=1,hd=2,ud=3,dd=4,pd=5,fd=6,md=7;var _c=300,Ur=301,qi=302,zo=303,Go=304,js=306,Va=1e3,Sr=1001,Ha=1002,Dn=1003,gd=1004;var qs=1005;var Un=1006,Vo=1007;var Yi=1008;var Bn=1009,xc=1010,yc=1011,Nr=1012,Ho=1013,Zi=1014,Mn=1015,Fr=1016,Wo=1017,Xo=1018,Or=1020,Mc=35902,Sc=35899,vd=1021,_d=1022,Sn=1023,Ys=1026,Zs=1027,jo=1028,qo=1029,xd=1030,bc=1031;var Tc=1033,Yo=33776,Zo=33777,Jo=33778,Ko=33779,wc=35840,Ec=35841,Ac=35842,Cc=35843,Rc=36196,Ic=37492,Pc=37496,Lc=37808,Dc=37809,Uc=37810,Nc=37811,Fc=37812,Oc=37813,Bc=37814,kc=37815,zc=37816,Gc=37817,Vc=37818,Hc=37819,Wc=37820,Xc=37821,jc=36492,qc=36494,Yc=36495,Zc=36283,Jc=36284,Kc=36285,$c=36286;var ms=2300,Wa=2301,za=2302,ic=2400,rc=2401,sc=2402;var yd=3201;var Md=0,Sd=1,Ji="",Qt="srgb",Gi="srgb-linear",gs="linear",Ze="srgb";var ki=7680;var bd=512,Td=513,wd=514,Qc=515,Ed=516,Ad=517,Cd=518,Rd=519,ac=35044;var eh="300 es",ti=2e3,vs=2001;var ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ga=Math.PI/180,Xa=180/Math.PI;function Br(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Lt[255&n]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]+"-"+Lt[255&e]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[63&t|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[255&i]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]).toLowerCase()}function ke(n,e,t){return Math.max(e,Math.min(t,n))}function ef(n,e){return(n%e+e)%e}function Rl(n,e,t){return(1-t)*n+t*e}function ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],p=s[o+1],v=s[o+2],_=s[o+3];if(a===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(a===1)return e[t+0]=d,e[t+1]=p,e[t+2]=v,void(e[t+3]=_);if(u!==_||l!==d||c!==p||h!==v){let f=1-a,x=l*d+c*p+h*v+u*_,g=x>=0?1:-1,m=1-x*x;if(m>Number.EPSILON){let M=Math.sqrt(m),S=Math.atan2(M,x*g);f=Math.sin(f*S)/M,a=Math.sin(a*S)/M}let y=a*g;if(l=l*f+d*y,c=c*f+p*y,h=h*f+v*y,u=u*f+_*y,f===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],d=s[o+1],p=s[o+2],v=s[o+3];return e[t]=a*v+h*u+l*p-c*d,e[t+1]=l*v+h*d+c*u-a*p,e[t+2]=c*v+h*p+a*d-l*u,e[t+3]=h*v-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),d=l(i/2),p=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*p*v,this._y=c*p*u-d*h*v,this._z=c*h*v+d*p*u,this._w=c*h*u-d*p*v;break;case"YXZ":this._x=d*h*u+c*p*v,this._y=c*p*u-d*h*v,this._z=c*h*v-d*p*u,this._w=c*h*u+d*p*v;break;case"ZXY":this._x=d*h*u-c*p*v,this._y=c*p*u+d*h*v,this._z=c*h*v+d*p*u,this._w=c*h*u-d*p*v;break;case"ZYX":this._x=d*h*u-c*p*v,this._y=c*p*u+d*h*v,this._z=c*h*v-d*p*u,this._w=c*h*u+d*p*v;break;case"YZX":this._x=d*h*u+c*p*v,this._y=c*p*u+d*h*v,this._z=c*h*v-d*p*u,this._w=c*h*u-d*p*v;break;case"XZY":this._x=d*h*u-c*p*v,this._y=c*p*u-d*h*v,this._z=c*h*v+d*p*u,this._w=c*h*u+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Il.copy(this).projectOnVector(e),this.sub(Il)}reflect(e){return this.sub(Il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Il=new R,hu=new tn,Ie=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],v=i[8],_=r[0],f=r[3],x=r[6],g=r[1],m=r[4],y=r[7],M=r[2],S=r[5],w=r[8];return s[0]=o*_+a*g+l*M,s[3]=o*f+a*m+l*S,s[6]=o*x+a*y+l*w,s[1]=c*_+h*g+u*M,s[4]=c*f+h*m+u*S,s[7]=c*x+h*y+u*w,s[2]=d*_+p*g+v*M,s[5]=d*f+p*m+v*S,s[8]=d*x+p*y+v*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,p=c*s-o*l,v=t*u+i*d+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=u*_,e[1]=(r*c-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new Ie;function th(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _s(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Id(){let n=_s("canvas");return n.style.display="block",n}var uu={};function br(n){n in uu||(uu[n]=!0,console.warn(n))}function Pd(n,e,t){return new Promise(function(i,r){setTimeout(function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}},t)})}var du=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tf(){let n={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(r,s,o){return this.enabled!==!1&&s!==o&&s&&o&&(this.spaces[s].transfer===Ze&&(r.r=ei(r.r),r.g=ei(r.g),r.b=ei(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ze&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?gs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gi]:{primaries:e,whitePoint:i,transfer:gs,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:Ze,toXYZ:du,fromXYZ:pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var Xe=tf();function ei(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Mr(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var cr,ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cr===void 0&&(cr=_s("canvas")),cr.width=e.width,cr.height=e.height;let r=cr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=cr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_s("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=255*ei(s[o]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ei(t[i]/255)):t[i]=ei(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nf=0,Tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ll(r[o].image)):s.push(Ll(r[o]))}else s=Ll(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ll(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ja.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rf=0,Dl=new R,Ht=class n extends ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,s=1006,o=1008,a=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Br(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Va:e.x=e.x-Math.floor(e.x);break;case Sr:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Va:e.y=e.y-Math.floor(e.y);break;case Sr:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=_c,Ht.DEFAULT_ANISOTROPY=1;var $e=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],v=l[9],_=l[2],f=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(v-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(v+f)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(c+1)/2,y=(p+1)/2,M=(x+1)/2,S=(h+d)/4,w=(u+_)/4,I=(v+f)/4;return m>y&&m>M?m<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(m),r=S/i,s=w/i):y>M?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=I/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=w/s,r=I/s),this.set(i,r,s,t),this}let g=Math.sqrt((f-v)*(f-v)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(f-v)/g,this.y=(u-_)/g,this.z=(d-h)/g,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this.w=ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this.w=ke(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Ht(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends qa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xs=class extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(s,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ma.copy(i.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(as),ga.subVectors(this.max,as),hr.subVectors(e.a,as),ur.subVectors(e.b,as),dr.subVectors(e.c,as),di.subVectors(ur,hr),pi.subVectors(dr,ur),Ni.subVectors(hr,dr);let t=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ni.z,Ni.y,di.z,0,-di.x,pi.z,0,-pi.x,Ni.z,0,-Ni.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ni.y,Ni.x,0];return!!Ul(t,hr,ur,dr,ga)&&(t=[1,0,0,0,1,0,0,0,1],!!Ul(t,hr,ur,dr,ga)&&(va.crossVectors(di,pi),t=[va.x,va.y,va.z],Ul(t,hr,ur,dr,ga)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(vn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yn=[new R,new R,new R,new R,new R,new R,new R,new R],vn=new R,ma=new hn,hr=new R,ur=new R,dr=new R,di=new R,pi=new R,Ni=new R,as=new R,ga=new R,va=new R,Fi=new R;function Ul(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Fi.fromArray(n,s);let a=r.x*Math.abs(Fi.x)+r.y*Math.abs(Fi.y)+r.z*Math.abs(Fi.z),l=e.dot(Fi),c=t.dot(Fi),h=i.dot(Fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var sf=new hn,os=new R,Nl=new R,un=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):sf.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(os,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(Nl)),this.expandByPoint(os.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zn=new R,Fl=new R,_a=new R,fi=new R,Ol=new R,xa=new R,Bl=new R,Vi=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Fl.copy(e).add(t).multiplyScalar(.5),_a.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(Fl);let s=.5*e.distanceTo(t),o=-this.direction.dot(_a),a=fi.dot(this.direction),l=-fi.dot(_a),c=fi.lengthSq(),h=Math.abs(1-o*o),u,d,p,v;if(h>0)if(u=o*l-a,d=o*a-l,v=s*h,u>=0)if(d>=-v)if(d<=v){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Fl).addScaledVector(_a,d),p}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);let i=Zn.dot(this.direction),r=Zn.dot(Zn)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r?null:((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>r?null:((a>i||i!=i)&&(i=a),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,i,r,s){Ol.subVectors(t,e),xa.subVectors(i,e),Bl.crossVectors(Ol,xa);let o,a=this.direction.dot(Bl);if(a>0){if(r)return null;o=1}else{if(!(a<0))return null;o=-1,a=-a}fi.subVectors(this.origin,e);let l=o*this.direction.dot(xa.crossVectors(fi,xa));if(l<0)return null;let c=o*this.direction.dot(Ol.cross(fi));if(c<0||l+c>a)return null;let h=-o*fi.dot(Bl);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class n{constructor(e,t,i,r,s,o,a,l,c,h,u,d,p,v,_,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,u,d,p,v,_,f)}set(e,t,i,r,s,o,a,l,c,h,u,d,p,v,_,f){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=v,x[11]=_,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),s=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,p=o*u,v=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+v*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=v+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,v=c*h,_=c*u;t[0]=d+_*a,t[4]=v*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-v,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,v=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=v+p*a,t[1]=p+v*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,v=a*h,_=a*u;t[0]=l*h,t[4]=v*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,v=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=v*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+v,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,p=o*c,v=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=p*u-v,t[2]=v*u-p,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(af,e,of)}lookAt(e,t,i){let r=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),mi.crossVectors(i,Kt),mi.lengthSq()===0&&(Math.abs(i.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),mi.crossVectors(i,Kt)),mi.normalize(),ya.crossVectors(Kt,mi),r[0]=mi.x,r[4]=ya.x,r[8]=Kt.x,r[1]=mi.y,r[5]=ya.y,r[9]=Kt.y,r[2]=mi.z,r[6]=ya.z,r[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],v=i[2],_=i[6],f=i[10],x=i[14],g=i[3],m=i[7],y=i[11],M=i[15],S=r[0],w=r[4],I=r[8],P=r[12],B=r[1],k=r[5],L=r[9],H=r[13],O=r[2],W=r[6],q=r[10],Y=r[14],j=r[3],te=r[7],ne=r[11],re=r[15];return s[0]=o*S+a*B+l*O+c*j,s[4]=o*w+a*k+l*W+c*te,s[8]=o*I+a*L+l*q+c*ne,s[12]=o*P+a*H+l*Y+c*re,s[1]=h*S+u*B+d*O+p*j,s[5]=h*w+u*k+d*W+p*te,s[9]=h*I+u*L+d*q+p*ne,s[13]=h*P+u*H+d*Y+p*re,s[2]=v*S+_*B+f*O+x*j,s[6]=v*w+_*k+f*W+x*te,s[10]=v*I+_*L+f*q+x*ne,s[14]=v*P+_*H+f*Y+x*re,s[3]=g*S+m*B+y*O+M*j,s[7]=g*w+m*k+y*W+M*te,s[11]=g*I+m*L+y*q+M*ne,s[15]=g*P+m*H+y*Y+M*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-r*c*u-s*a*d+i*c*d+r*a*p-i*l*p)+e[7]*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*h-s*l*h)+e[11]*(+t*c*u-t*a*p-s*o*u+i*o*p+s*a*h-i*c*h)+e[15]*(-r*a*h-t*l*u+t*a*d+r*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],v=e[12],_=e[13],f=e[14],x=e[15],g=u*f*c-_*d*c+_*l*p-a*f*p-u*l*x+a*d*x,m=v*d*c-h*f*c-v*l*p+o*f*p+h*l*x-o*d*x,y=h*_*c-v*u*c+v*a*p-o*_*p-h*a*x+o*u*x,M=v*u*l-h*_*l-v*a*d+o*_*d+h*a*f-o*u*f,S=t*g+i*m+r*y+s*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=g*w,e[1]=(_*d*s-u*f*s-_*r*p+i*f*p+u*r*x-i*d*x)*w,e[2]=(a*f*s-_*l*s+_*r*c-i*f*c-a*r*x+i*l*x)*w,e[3]=(u*l*s-a*d*s-u*r*c+i*d*c+a*r*p-i*l*p)*w,e[4]=m*w,e[5]=(h*f*s-v*d*s+v*r*p-t*f*p-h*r*x+t*d*x)*w,e[6]=(v*l*s-o*f*s-v*r*c+t*f*c+o*r*x-t*l*x)*w,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*p+t*l*p)*w,e[8]=y*w,e[9]=(v*u*s-h*_*s-v*i*p+t*_*p+h*i*x-t*u*x)*w,e[10]=(o*_*s-v*a*s+v*i*c-t*_*c-o*i*x+t*a*x)*w,e[11]=(h*a*s-o*u*s-h*i*c+t*u*c+o*i*p-t*a*p)*w,e[12]=M*w,e[13]=(h*_*r-v*u*r+v*i*d-t*_*d-h*i*f+t*u*f)*w,e[14]=(v*a*r-o*_*r-v*i*l+t*_*l+o*i*f-t*a*f)*w,e[15]=(o*u*r-h*a*r+h*i*l-t*u*l-o*i*d+t*a*d)*w,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,p=s*h,v=s*u,_=o*h,f=o*u,x=a*u,g=l*c,m=l*h,y=l*u,M=i.x,S=i.y,w=i.z;return r[0]=(1-(_+x))*M,r[1]=(p+y)*M,r[2]=(v-m)*M,r[3]=0,r[4]=(p-y)*S,r[5]=(1-(d+x))*S,r[6]=(f+g)*S,r[7]=0,r[8]=(v+m)*w,r[9]=(f-g)*w,r[10]=(1-(d+_))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),a=pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],_n.copy(this);let l=1/s,c=1/o,h=1/a;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=c,_n.elements[5]*=c,_n.elements[6]*=c,_n.elements[8]*=h,_n.elements[9]*=h,_n.elements[10]*=h,t.setFromRotationMatrix(_n),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=2e3,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),v,_;if(l)v=s/(o-s),_=o*s/(o-s);else if(a===ti)v=-(o+s)/(o-s),_=-2*o*s/(o-s);else{if(a!==vs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);v=-o/(o-s),_=-o*s/(o-s)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),v,_;if(l)v=1/(o-s),_=o/(o-s);else if(a===ti)v=-2/(o-s),_=-(o+s)/(o-s);else{if(a!==vs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);v=-1/(o-s),_=-s/(o-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},pr=new R,_n=new Re,af=new R(0,0,0),of=new R(1,1,1),mi=new R,ya=new R,Kt=new R,fu=new Re,mu=new tn,Xt=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xt.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},lf=0,gu=new R,fr=new tn,Jn=new Re,Ma=new R,ls=new R,cf=new R,hf=new tn,vu=new R(1,0,0),_u=new R(0,1,0),xu=new R(0,0,1),yu={type:"added"},uf={type:"removed"},mr={type:"childadded",child:null},kl={type:"childremoved",child:null},Ut=class n extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new R,t=new Xt,i=new tn,r=new R(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Re},normalMatrix:{value:new Ie}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ma.copy(e):Ma.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(ls,Ma,this.up):Jn.lookAt(Ma,ls,this.up),this.quaternion.setFromRotationMatrix(Jn),r&&(Jn.extractRotation(r.matrixWorld),fr.setFromRotationMatrix(Jn),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uf),kl.child=e,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ut.DEFAULT_UP=new R(0,1,0),Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new R,Kn=new R,zl=new R,$n=new R,gr=new R,vr=new R,Mu=new R,Gl=new R,Vl=new R,Hl=new R,Wl=new $e,Xl=new $e,jl=new $e,Qn=class n{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),xn.subVectors(e,t),r.cross(xn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){xn.subVectors(r,t),Kn.subVectors(i,t),zl.subVectors(e,t);let o=xn.dot(xn),a=xn.dot(Kn),l=xn.dot(zl),c=Kn.dot(Kn),h=Kn.dot(zl),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,v=(o*h-a*l)*d;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$n)!==null&&$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Wl.setScalar(0),Xl.setScalar(0),jl.setScalar(0),Wl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,i),jl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Wl,s.x),o.addScaledVector(Xl,s.y),o.addScaledVector(jl,s.z),o}static isFrontFacing(e,t,i,r){return xn.subVectors(i,t),Kn.subVectors(e,t),xn.cross(Kn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),.5*xn.cross(Kn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;gr.subVectors(r,i),vr.subVectors(s,i),Gl.subVectors(e,i);let l=gr.dot(Gl),c=vr.dot(Gl);if(l<=0&&c<=0)return t.copy(i);Vl.subVectors(e,r);let h=gr.dot(Vl),u=vr.dot(Vl);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(gr,o);Hl.subVectors(e,s);let p=gr.dot(Hl),v=vr.dot(Hl);if(v>=0&&p<=v)return t.copy(s);let _=p*c-l*v;if(_<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(i).addScaledVector(vr,a);let f=h*v-p*u;if(f<=0&&u-h>=0&&p-v>=0)return Mu.subVectors(s,r),a=(u-h)/(u-h+(p-v)),t.copy(r).addScaledVector(Mu,a);let x=1/(f+_+d);return o=_*x,a=d*x,t.copy(i).addScaledVector(gr,o).addScaledVector(vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function ql(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Xe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Xe.workingColorSpace){if(e=ef(e,1),t=ke(t,0,1),i=ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ql(o,s,e+1/3),this.g=ql(o,s,e),this.b=ql(o,s,e-1/3)}return Xe.colorSpaceToWorking(this,r),this}setStyle(e,t=Qt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=Ld[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return Xe.workingToColorSpace(Dt.copy(this),e),65536*Math.round(ke(255*Dt.r,0,255))+256*Math.round(ke(255*Dt.g,0,255))+Math.round(ke(255*Dt.b,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Dt.copy(this),t);let i=Dt.r,r=Dt.g,s=Dt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Qt){Xe.workingToColorSpace(Dt.copy(this),e);let t=Dt.r,i=Dt.g,r=Dt.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Sa);let i=Rl(gi.h,Sa.h,t),r=Rl(gi.s,Sa.s,t),s=Rl(gi.l,Sa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new Ue;Ue.NAMES=Ld;var df=0,yi=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ms=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},l0=pf();function pf(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}var _t=new R,ba=new le,ff=0,Wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ff++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ac,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),r=Gt(r,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ac&&(e.usage=this.usage),e}};var Ss=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var bs=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Te=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},mf=0,cn=new Re,Yl=new Ut,_r=new R,$t=new hn,cs=new hn,Et=new R,ut=class n extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?bs:Ss)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ie().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,i){return cn.makeTranslation(e,t,i),this.applyMatrix4(cn),this}scale(e,t,i){return cn.makeScale(e,t,i),this.applyMatrix4(cn),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Te(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];$t.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let i=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors($t.min,cs.min),$t.expandByPoint(Et),Et.addVectors($t.max,cs.max),$t.expandByPoint(Et)):($t.expandByPoint(cs.min),$t.expandByPoint(cs.max))}$t.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Et.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Et));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Et.fromBufferAttribute(a,c),l&&(_r.fromBufferAttribute(e,c),Et.add(_r)),r=Math.max(r,i.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new R,l[I]=new R;let c=new R,h=new R,u=new R,d=new le,p=new le,v=new le,_=new R,f=new R;function x(I,P,B){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,B),d.fromBufferAttribute(s,I),p.fromBufferAttribute(s,P),v.fromBufferAttribute(s,B),h.sub(c),u.sub(c),p.sub(d),v.sub(d);let k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(k),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(k),a[I].add(_),a[P].add(_),a[B].add(_),l[I].add(f),l[P].add(f),l[B].add(f))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let I=0,P=g.length;I<P;++I){let B=g[I],k=B.start;for(let L=k,H=k+B.count;L<H;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let m=new R,y=new R,M=new R,S=new R;function w(I){M.fromBufferAttribute(r,I),S.copy(M);let P=a[I];m.copy(P),m.sub(M.multiplyScalar(M.dot(P))).normalize(),y.crossVectors(S,P);let B=y.dot(l[I])<0?-1:1;o.setXYZW(I,m.x,m.y,m.z,B)}for(let I=0,P=g.length;I<P;++I){let B=g[I],k=B.start;for(let L=k,H=k+B.count;L<H;L+=3)w(e.getX(L+0)),w(e.getX(L+1)),w(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,p=e.count;d<p;d+=3){let v=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,f),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,v=0;for(let _=0,f=l.length;_<f;_++){p=a.isInterleavedBufferAttribute?l[_]*a.data.stride+a.offset:l[_]*h;for(let x=0;x<h;x++)d[v++]=c[p++]}return new Wt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=e(r[a],i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Su=new Re,Oi=new Vi,Ta=new un,bu=new R,wa=new R,Ea=new R,Aa=new R,Zl=new R,Ca=new R,Tu=new R,Ra=new R,Ot=class extends Ut{constructor(e=new ut,t=new Ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Zl.fromBufferAttribute(u,e),o?Ca.addScaledVector(Zl,h):Ca.addScaledVector(Zl.sub(t),h))}t.add(Ca)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Oi.copy(e.ray).recast(e.near),Ta.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Ta,bu)===null||Oi.origin.distanceToSquared(bu)>(e.far-e.near)**2))return;Su.copy(s).invert(),Oi.copy(e.ray).applyMatrix4(Su),i.boundingBox!==null&&Oi.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Oi)}}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,_=d.length;v<_;v++){let f=d[v],x=o[f.materialIndex];for(let g=Math.max(f.start,p.start),m=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));g<m;g+=3)r=Ia(this,x,e,i,c,h,u,a.getX(g),a.getX(g+1),a.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let v=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);v<_;v+=3)r=Ia(this,o,e,i,c,h,u,a.getX(v),a.getX(v+1),a.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),t.push(r));else if(l!==void 0)if(Array.isArray(o))for(let v=0,_=d.length;v<_;v++){let f=d[v],x=o[f.materialIndex];for(let g=Math.max(f.start,p.start),m=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));g<m;g+=3)r=Ia(this,x,e,i,c,h,u,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let v=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);v<_;v+=3)r=Ia(this,o,e,i,c,h,u,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}};function Ia(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,wa),n.getVertexPosition(l,Ea),n.getVertexPosition(c,Aa);let h=(function(u,d,p,v,_,f,x,g){let m;if(m=d.side===1?v.intersectTriangle(x,f,_,!0,g):v.intersectTriangle(_,f,x,d.side===0,g),m===null)return null;Ra.copy(g),Ra.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(Ra);return y<p.near||y>p.far?null:{distance:y,point:Ra.clone(),object:u}})(n,e,t,i,wa,Ea,Aa,Tu);if(h){let u=new R;Qn.getBarycoord(Tu,wa,Ea,Aa,u),r&&(h.uv=Qn.getInterpolatedAttribute(r,a,l,c,u,new le)),s&&(h.uv1=Qn.getInterpolatedAttribute(s,a,l,c,u,new le)),o&&(h.normal=Qn.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new R,materialIndex:0};Qn.getNormal(wa,Ea,Aa,d.normal),h.face=d,h.barycoord=u}return h}var ii=class n extends ut{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;function v(_,f,x,g,m,y,M,S,w,I,P){let B=y/w,k=M/I,L=y/2,H=M/2,O=S/2,W=w+1,q=I+1,Y=0,j=0,te=new R;for(let ne=0;ne<q;ne++){let re=ne*k-H;for(let ue=0;ue<W;ue++){let $=ue*B-L;te[_]=$*g,te[f]=re*m,te[x]=O,c.push(te.x,te.y,te.z),te[_]=0,te[f]=0,te[x]=S>0?1:-1,h.push(te.x,te.y,te.z),u.push(ue/w),u.push(1-ne/I),Y+=1}}for(let ne=0;ne<I;ne++)for(let re=0;re<w;re++){let ue=d+re+W*ne,$=d+re+W*(ne+1),ce=d+(re+1)+W*(ne+1),se=d+(re+1)+W*ne;l.push(ue,$,se),l.push($,ce,se),j+=6}a.addGroup(p,j,P),p+=j,d+=Y}v("z","y","x",-1,-1,i,t,e,o,s,0),v("z","y","x",1,-1,i,t,-e,o,s,1),v("x","z","y",1,1,e,i,t,r,o,2),v("x","z","y",1,-1,e,i,-t,r,o,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ki(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Nt(n){let e={};for(let t=0;t<n.length;t++){let i=Ki(n[t]);for(let r in i)e[r]=i[r]}return e}function nh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Dd={clone:Ki,merge:Nt},yn=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},wr=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new R,wu=new le,Eu=new le,Vt=class extends wr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Xa*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ga*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Xa*Math.atan(Math.tan(.5*Ga*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Eu),t.subVectors(Eu,wu)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ga*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xr=-90,Za=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vt(xr,1,e,t);r.layers=this.layers,this.add(r);let s=new Vt(xr,1,e,t);s.layers=this.layers,this.add(s);let o=new Vt(xr,1,e,t);o.layers=this.layers,this.add(o);let a=new Vt(xr,1,e,t);a.layers=this.layers,this.add(a);let l=new Vt(xr,1,e,t);l.layers=this.layers,this.add(l);let c=new Vt(xr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==vs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Ts=class extends Ht{constructor(e=[],t=301,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ja=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ts(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ii(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:Ki(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let o=new Ot(r,s),a=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Un),new Za(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},zi=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},gf={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,i),x=this._getHandJoint(c,_);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gf)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new zi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ws=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xt,this.environmentIntensity=1,this.environmentRotation=new Xt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var c0=new R;var h0=new R,u0=new R,d0=new R,p0=new le,f0=new le,m0=new Re,g0=new R,v0=new R,_0=new R,x0=new le,y0=new le,M0=new le;var S0=new R,b0=new R;var T0=new R,w0=new $e,E0=new $e,A0=new R,C0=new Re,R0=new R,I0=new un,P0=new Re,L0=new Vi;var Ka=class extends Ht{constructor(e=null,t=1,i=1,r,s,o,a,l,c=1003,h=1003,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},D0=new Re,U0=new Re;var Es=class extends Wt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new Re,Au=new Re,Pa=[],Cu=new hn,vf=new Re,hs=new Ot,us=new un,As=class extends Ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,vf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,yr),Cu.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(Cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,yr),us.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(i),e.ray.intersectsSphere(us)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,yr),Au.multiplyMatrices(i,yr),hs.matrixWorld=Au,hs.raycast(e,Pa);for(let o=0,a=Pa.length;o<a;o++){let l=Pa[o];l.instanceId=s,l.object=this,t.push(l)}Pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(r*this.count),r,this.count,jo,Mn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jl=new R,_f=new R,xf=new Ie,Pn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Jl.subVectors(i,t).cross(_f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Jl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xf.getNormalMatrix(e),r=this.coplanarPoint(Jl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bi=new un,yf=new le(.5,.5),La=new R,Mi=class{constructor(e=new Pn,t=new Pn,i=new Pn,r=new Pn,s=new Pn,o=new Pn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],v=s[8],_=s[9],f=s[10],x=s[11],g=s[12],m=s[13],y=s[14],M=s[15];if(r[0].setComponents(c-o,p-h,x-v,M-g).normalize(),r[1].setComponents(c+o,p+h,x+v,M+g).normalize(),r[2].setComponents(c+a,p+u,x+_,M+m).normalize(),r[3].setComponents(c-a,p-u,x-_,M-m).normalize(),i)r[4].setComponents(l,d,f,y).normalize(),r[5].setComponents(c-l,p-d,x-f,M-y).normalize();else if(r[4].setComponents(c-l,p-d,x-f,M-y).normalize(),t===ti)r[5].setComponents(c+l,p+d,x+f,M+y).normalize();else{if(t!==vs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,d,f,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){Bi.center.set(0,0,0);let t=yf.distanceTo(e.center);return Bi.radius=.7071067811865476+t,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(La.x=r.normal.x>0?e.max.x:e.min.x,La.y=r.normal.y>0?e.max.y:e.min.y,La.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rn=new Re,In=new Mi,$a=class n{constructor(){this.coordinateSystem=ti}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Rn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Rn,r.coordinateSystem,r.reversedDepth),In.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Rn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Rn,r.coordinateSystem,r.reversedDepth),In.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Rn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Rn,r.coordinateSystem,r.reversedDepth),In.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Rn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Rn,r.coordinateSystem,r.reversedDepth),In.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Rn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Rn,r.coordinateSystem,r.reversedDepth),In.containsPoint(e))return!0}return!1}clone(){return new n}};var oc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},N0=new Re,F0=new Ue(1,1,1),O0=new Mi,B0=new $a,k0=new hn,z0=new un,G0=new R,V0=new R,H0=new R,W0=new oc,X0=new Ot;var j0=new R,q0=new R,Y0=new Re,Z0=new Vi,J0=new un,K0=new R,$0=new R;var Q0=new R,ev=new R;var tv=new Re,nv=new Vi,iv=new un,rv=new R;var Cs=class extends Ht{constructor(e,t,i=1014,r,s,o,a=1003,l=1003,c,h=1026,u=1){if(h!==Ys&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rs=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qa=class n extends ut{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,v=2*i+s,_=r+1,f=new R,x=new R;for(let g=0;g<=v;g++){let m=0,y=0,M=0,S=0;if(g<=i){let P=g/i,B=P*Math.PI/2;y=-h-e*Math.cos(B),M=e*Math.sin(B),S=-e*Math.cos(B),m=P*u}else if(g<=i+s){let P=(g-i)/s;y=P*t-h,M=e,S=0,m=u+P*d}else{let P=(g-i-s)/i,B=P*Math.PI/2;y=h+e*Math.sin(B),M=e*Math.cos(B),S=e*Math.sin(B),m=u+d+P*u}let w=Math.max(0,Math.min(1,m/p)),I=0;g===0?I=.5/r:g===v&&(I=-.5/r);for(let P=0;P<=r;P++){let B=P/r,k=B*Math.PI*2,L=Math.sin(k),H=Math.cos(k);x.x=-M*H,x.y=y,x.z=M*L,a.push(x.x,x.y,x.z),f.set(-M*H,S,M*L),f.normalize(),l.push(f.x,f.y,f.z),c.push(B+I,w)}if(g>0){let P=(g-1)*_;for(let B=0;B<r;B++){let k=P+B,L=P+B+1,H=g*_+B,O=g*_+B+1;o.push(k,L,H),o.push(L,O,H)}}}this.setIndex(o),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},eo=class n extends ut{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new R,h=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(a,3)),this.setAttribute("uv",new Te(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ri=class n extends ut{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],v=0,_=[],f=i/2,x=0;function g(m){let y=v,M=new le,S=new R,w=0,I=m===!0?e:t,P=m===!0?1:-1;for(let k=1;k<=r;k++)u.push(0,f*P,0),d.push(0,P,0),p.push(.5,.5),v++;let B=v;for(let k=0;k<=r;k++){let L=k/r*l+a,H=Math.cos(L),O=Math.sin(L);S.x=I*O,S.y=f*P,S.z=I*H,u.push(S.x,S.y,S.z),d.push(0,P,0),M.x=.5*H+.5,M.y=.5*O*P+.5,p.push(M.x,M.y),v++}for(let k=0;k<r;k++){let L=y+k,H=B+k;m===!0?h.push(H,H+1,L):h.push(H+1,H,L),w+=3}c.addGroup(x,w,m===!0?1:2),x+=w}(function(){let m=new R,y=new R,M=0,S=(t-e)/i;for(let w=0;w<=s;w++){let I=[],P=w/s,B=P*(t-e)+e;for(let k=0;k<=r;k++){let L=k/r,H=L*l+a,O=Math.sin(H),W=Math.cos(H);y.x=B*O,y.y=-P*i+f,y.z=B*W,u.push(y.x,y.y,y.z),m.set(O,S,W).normalize(),d.push(m.x,m.y,m.z),p.push(L,1-P),I.push(v++)}_.push(I)}for(let w=0;w<r;w++)for(let I=0;I<s;I++){let P=_[I][w],B=_[I+1][w],k=_[I+1][w+1],L=_[I][w+1];(e>0||I!==0)&&(h.push(P,B,L),M+=3),(t>0||I!==s-1)&&(h.push(B,k,L),M+=3)}c.addGroup(x,M,0),x+=M})(),o===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Te(u,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},to=class n extends ri{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=2*Math.PI){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Si=class n extends ut{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];function a(p,v,_,f){let x=f+1,g=[];for(let m=0;m<=x;m++){g[m]=[];let y=p.clone().lerp(_,m/x),M=v.clone().lerp(_,m/x),S=x-m;for(let w=0;w<=S;w++)g[m][w]=w===0&&m===x?y:y.clone().lerp(M,w/S)}for(let m=0;m<x;m++)for(let y=0;y<2*(x-m)-1;y++){let M=Math.floor(y/2);y%2==0?(l(g[m][M+1]),l(g[m+1][M]),l(g[m][M])):(l(g[m][M+1]),l(g[m+1][M+1]),l(g[m+1][M]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,v){let _=3*p;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function h(p,v,_,f){f<0&&p.x===1&&(o[v]=p.x-1),_.x===0&&_.z===0&&(o[v]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let v=new R,_=new R,f=new R;for(let x=0;x<t.length;x+=3)c(t[x+0],v),c(t[x+1],_),c(t[x+2],f),a(v,_,f,p)})(r),(function(p){let v=new R;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(p),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z})(i),(function(){let p=new R;for(let v=0;v<s.length;v+=3){p.x=s[v+0],p.y=s[v+1],p.z=s[v+2];let _=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;o.push(_,1-f)}(function(){let v=new R,_=new R,f=new R,x=new R,g=new le,m=new le,y=new le;for(let M=0,S=0;M<s.length;M+=9,S+=6){v.set(s[M+0],s[M+1],s[M+2]),_.set(s[M+3],s[M+4],s[M+5]),f.set(s[M+6],s[M+7],s[M+8]),g.set(o[S+0],o[S+1]),m.set(o[S+2],o[S+3]),y.set(o[S+4],o[S+5]),x.copy(v).add(_).add(f).divideScalar(3);let w=u(x);h(g,S+0,v,w),h(m,S+2,_,w),h(y,S+4,f,w)}})(),(function(){for(let v=0;v<o.length;v+=6){let _=o[v+0],f=o[v+2],x=o[v+4],g=Math.max(_,f,x),m=Math.min(_,f,x);g>.9&&m<.1&&(_<.2&&(o[v+0]+=1),f<.2&&(o[v+2]+=1),x<.2&&(o[v+4]+=1))}})()})(),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(s.slice(),3)),this.setAttribute("uv",new Te(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},no=class n extends Si{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Da=new R,Ua=new R,Kl=new R,Na=new Qn,io=class extends ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Ga*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let v=0;v<l;v+=3){o?(c[0]=o.getX(v),c[1]=o.getX(v+1),c[2]=o.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);let{a:_,b:f,c:x}=Na;if(_.fromBufferAttribute(a,c[0]),f.fromBufferAttribute(a,c[1]),x.fromBufferAttribute(a,c[2]),Na.getNormal(Kl),u[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let m=(g+1)%3,y=u[g],M=u[m],S=Na[h[g]],w=Na[h[m]],I=`${y}_${M}`,P=`${M}_${y}`;P in d&&d[P]?(Kl.dot(d[P].normal)<=s&&(p.push(S.x,S.y,S.z),p.push(w.x,w.y,w.z)),d[P]=null):I in d||(d[I]={index0:c[g],index1:c[m],normal:Kl.clone()})}}for(let v in d)if(d[v]){let{index0:_,index1:f}=d[v];Da.fromBufferAttribute(a,_),Ua.fromBufferAttribute(a,f),p.push(Da.x,Da.y,Da.z),p.push(Ua.x,Ua.y,Ua.z)}this.setAttribute("position",new Te(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;o=t||e*i[s-1];let a,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),a=i[r]-o,a<0)l=r+1;else{if(!(a>0)){c=r;break}c=r-1}if(r=c,i[r]===o)return r/(s-1);let h=i[r];return(r+(o-h)/(i[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new le:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new R,r=[],s=[],o=[],a=new R,l=new Re;for(let p=0;p<=e;p++){let v=p/e;r[p]=this.getTangentAt(v,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(ke(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,v))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ke(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],p*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ar=class extends nn{constructor(e=0,t=0,i=1,r=1,s=0,o=2*Math.PI,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){let i=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=o?0:r),this.aClockwise!==!0||o||(s===r?s=-r:s-=r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ro=class extends Ar{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,r(o,a,d,p)},calc:function(s){let o=s*s;return n+e*s+t*o+i*(o*s)}}}var Fa=new R,$l=new ih,Ql=new ih,ec=new ih,so=class extends nn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new R){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a,l,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?a=r[(c-1)%s]:(Fa.subVectors(r[0],r[1]).add(r[0]),a=Fa);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Fa.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(a.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);_<1e-4&&(_=1),v<1e-4&&(v=_),f<1e-4&&(f=_),$l.initNonuniformCatmullRom(a.x,u.x,d.x,l.x,v,_,f),Ql.initNonuniformCatmullRom(a.y,u.y,d.y,l.y,v,_,f),ec.initNonuniformCatmullRom(a.z,u.z,d.z,l.z,v,_,f)}else this.curveType==="catmullrom"&&($l.initCatmullRom(a.x,u.x,d.x,l.x,this.tension),Ql.initCatmullRom(a.y,u.y,d.y,l.y,this.tension),ec.initCatmullRom(a.z,u.z,d.z,l.z,this.tension));return i.set($l.calc(h),Ql.calc(h),ec.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ru(n,e,t,i,r){let s=.5*(i-e),o=.5*(r-t),a=n*n;return(2*t-2*i+s+o)*(n*a)+(-3*t+3*i-2*s-o)*a+s*n+t}function ps(n,e,t,i){return(function(r,s){let o=1-r;return o*o*s})(n,e)+(function(r,s){return 2*(1-r)*r*s})(n,t)+(function(r,s){return r*r*s})(n,i)}function fs(n,e,t,i,r){return(function(s,o){let a=1-s;return a*a*a*o})(n,e)+(function(s,o){let a=1-s;return 3*a*a*s*o})(n,t)+(function(s,o){return 3*(1-s)*s*s*o})(n,i)+(function(s,o){return s*s*s*o})(n,r)}var Is=class extends nn{constructor(e=new le,t=new le,i=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new le){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(fs(e,r.x,s.x,o.x,a.x),fs(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ao=class extends nn{constructor(e=new R,t=new R,i=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new R){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(fs(e,r.x,s.x,o.x,a.x),fs(e,r.y,s.y,o.y,a.y),fs(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ps=class extends nn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends nn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ls=class extends nn{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ps(e,r.x,s.x,o.x),ps(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ds=class extends nn{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ps(e,r.x,s.x,o.x),ps(e,r.y,s.y,o.y),ps(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Us=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Ru(a,l.x,c.x,h.x,u.x),Ru(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new le().fromArray(r))}return this}},lo=Object.freeze({__proto__:null,ArcCurve:ro,CatmullRomCurve3:so,CubicBezierCurve:Is,CubicBezierCurve3:ao,EllipseCurve:Ar,LineCurve:Ps,LineCurve3:oo,QuadraticBezierCurve:Ls,QuadraticBezierCurve3:Ds,SplineCurve:Us}),co=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new lo[r.type]().fromJSON(r))}return this}},Ns=class extends co{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ps(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Ls(this.currentPoint.clone(),new le(e,t),new le(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Is(this.currentPoint.clone(),new le(e,t),new le(i,r),new le(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Us(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new Ar(e,t,i,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fs=class extends Ns{constructor(e){super(e),this.uuid=Br(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Ns().fromJSON(r))}return this}};function Mf(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Iu(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=(function(h,u,d,p){let v=[];for(let _=0,f=u.length;_<f;_++){let x=Iu(h,u[_]*p,_<f-1?u[_+1]*p:h.length,p,!1);x===x.next&&(x.steiner=!0),v.push(Rf(x))}v.sort(Ef);for(let _=0;_<v.length;_++)d=Af(v[_],d);return d})(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<r;d+=t){let p=n[d],v=n[d+1];p<a&&(a=p),v<l&&(l=v),p>h&&(h=p),v>u&&(u=v)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Os(s,o,t,a,l,c,0),o}function Iu(n,e,t,i,r){let s;if(r===(function(o,a,l,c){let h=0;for(let u=a,d=l-c;u<l;u+=c)h+=(o[d]-o[u])*(o[u+1]+o[d+1]),d=u;return h})(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Pu(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Pu(o/i|0,n[o],n[o+1],s);return s&&Cr(s,s.next)&&(ks(s),s=s.next),s}function Hi(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Cr(i,i.next)&&lt(i.prev,i,i.next)!==0)i=i.next;else{if(ks(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Os(n,e,t,i,r,s,o){if(!n)return;!o&&s&&(function(l,c,h,u){let d=l;do d.z===0&&(d.z=lc(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let v,_=1;do{let f,x=p;p=null;let g=null;for(v=0;x;){v++;let m=x,y=0;for(let S=0;S<_&&(y++,m=m.nextZ,m);S++);let M=_;for(;y>0||M>0&&m;)y!==0&&(M===0||!m||x.z<=m.z)?(f=x,x=x.nextZ,y--):(f=m,m=m.nextZ,M--),g?g.nextZ=f:p=f,f.prevZ=g,g=f;x=m}g.nextZ=null,_*=2}while(v>1)})(d)})(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?bf(n,i,r,s):Sf(n))e.push(l.i,n.i,c.i),ks(n),n=c.next,a=c.next;else if((n=c)===a){o?o===1?Os(n=Tf(Hi(n),e),e,t,i,r,s,2):o===2&&wf(n,e,t,i,r,s):Os(Hi(n),e,t,i,r,s,1);break}}}function Sf(n){let e=n.prev,t=n,i=n.next;if(lt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(r,s,o),u=Math.min(a,l,c),d=Math.max(r,s,o),p=Math.max(a,l,c),v=i.next;for(;v!==e;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=p&&ds(r,a,s,l,o,c,v.x,v.y)&&lt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function bf(n,e,t,i){let r=n.prev,s=n,o=n.next;if(lt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,d=o.y,p=Math.min(a,l,c),v=Math.min(h,u,d),_=Math.max(a,l,c),f=Math.max(h,u,d),x=lc(p,v,e,t,i),g=lc(_,f,e,t,i),m=n.prevZ,y=n.nextZ;for(;m&&m.z>=x&&y&&y.z<=g;){if(m.x>=p&&m.x<=_&&m.y>=v&&m.y<=f&&m!==r&&m!==o&&ds(a,h,l,u,c,d,m.x,m.y)&&lt(m.prev,m,m.next)>=0||(m=m.prevZ,y.x>=p&&y.x<=_&&y.y>=v&&y.y<=f&&y!==r&&y!==o&&ds(a,h,l,u,c,d,y.x,y.y)&&lt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;m&&m.z>=x;){if(m.x>=p&&m.x<=_&&m.y>=v&&m.y<=f&&m!==r&&m!==o&&ds(a,h,l,u,c,d,m.x,m.y)&&lt(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;y&&y.z<=g;){if(y.x>=p&&y.x<=_&&y.y>=v&&y.y<=f&&y!==r&&y!==o&&ds(a,h,l,u,c,d,y.x,y.y)&&lt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Tf(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Cr(i,r)&&Nd(i,t,t.next,r)&&Bs(i,r)&&Bs(r,i)&&(e.push(i.i,t.i,r.i),ks(t),ks(t.next),t=n=r),t=t.next}while(t!==n);return Hi(t)}function wf(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&If(o,a)){let l=Fd(o,a);return o=Hi(o,o.next),l=Hi(l,l.next),Os(o,e,t,i,r,s,0),void Os(l,e,t,i,r,s,0)}a=a.next}o=o.next}while(o!==n)}function Ef(n,e){let t=n.x-e.x;return t===0&&(t=n.y-e.y,t===0)&&(t=(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Af(n,e){let t=(function(r,s){let o=s,a=r.x,l=r.y,c,h=-1/0;if(Cr(r,o))return o;do{if(Cr(r,o.next))return o.next;if(l<=o.y&&l>=o.next.y&&o.next.y!==o.y){let _=o.x+(l-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(_<=a&&_>h&&(h=_,c=o.x<o.next.x?o:o.next,_===a))return c}o=o.next}while(o!==s);if(!c)return null;let u=c,d=c.x,p=c.y,v=1/0;o=c;do{if(a>=o.x&&o.x>=d&&a!==o.x&&Ud(l<p?a:h,l,d,p,l<p?h:a,l,o.x,o.y)){let _=Math.abs(l-o.y)/(a-o.x);Bs(o,r)&&(_<v||_===v&&(o.x>c.x||o.x===c.x&&Cf(c,o)))&&(c=o,v=_)}o=o.next}while(o!==u);return c})(n,e);if(!t)return e;let i=Fd(t,n);return Hi(i,i.next),Hi(t,t.next)}function Cf(n,e){return lt(n.prev,n,e.prev)<0&&lt(e.next,n,n.next)<0}function lc(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Rf(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ud(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ds(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Ud(n,e,t,i,r,s,o,a)}function If(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Nd(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Bs(n,e)&&Bs(e,n)&&(function(t,i){let r=t,s=!1,o=(t.x+i.x)/2,a=(t.y+i.y)/2;do r.y>a!=r.next.y>a&&r.next.y!==r.y&&o<(r.next.x-r.x)*(a-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(n,e)&&(lt(n.prev,n,e.prev)||lt(n,e.prev,e))||Cr(n,e)&&lt(n.prev,n,n.next)>0&&lt(e.prev,e,e.next)>0)}function lt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Cr(n,e){return n.x===e.x&&n.y===e.y}function Nd(n,e,t,i){let r=Ba(lt(n,e,t)),s=Ba(lt(n,e,i)),o=Ba(lt(t,i,n)),a=Ba(lt(t,i,e));return r!==s&&o!==a||!(r!==0||!Oa(n,t,e))||!(s!==0||!Oa(n,i,e))||!(o!==0||!Oa(t,n,i))||!(a!==0||!Oa(t,e,i))}function Oa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ba(n){return n>0?1:n<0?-1:0}function Bs(n,e){return lt(n.prev,n,n.next)<0?lt(n,e,n.next)>=0&&lt(n,n.prev,e)>=0:lt(n,e,n.prev)<0||lt(n,n.next,e)<0}function Fd(n,e){let t=cc(n.i,n.x,n.y),i=cc(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Pu(n,e,t,i){let r=cc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ks(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var hc=class{static triangulate(e,t,i=2){return Mf(e,t,i)}},Ln=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Lu(e),Du(i,e);let o=e.length;t.forEach(Lu);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Du(i,t[l]);let a=hc.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Lu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Du(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ho=class n extends ut{constructor(e=new Fs([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++)o(e[a]);function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Pf,m,y,M,S,w,I=!1;x&&(m=x.getSpacedPoints(h),I=!0,d=!1,y=x.computeFrenetFrames(h,!1),M=new R,S=new R,w=new R),d||(f=0,p=0,v=0,_=0);let P=a.extractPoints(c),B=P.shape,k=P.holes;if(!Ln.isClockWise(B)){B=B.reverse();for(let U=0,b=k.length;U<b;U++){let C=k[U];Ln.isClockWise(C)&&(k[U]=C.reverse())}}function L(U){let b=10000000000000001e-36,C=U[0];for(let F=1;F<=U.length;F++){let D=F%U.length,J=U[D],G=J.x-C.x,V=J.y-C.y,ae=G*G+V*V,pe=Math.max(Math.abs(J.x),Math.abs(J.y),Math.abs(C.x),Math.abs(C.y));ae<=b*pe*pe?(U.splice(D,1),F--):C=J}}L(B),k.forEach(L);let H=k.length,O=B;for(let U=0;U<H;U++){let b=k[U];B=B.concat(b)}function W(U,b,C){return b||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(b,C)}let q=B.length;function Y(U,b,C){let F,D,J,G=U.x-b.x,V=U.y-b.y,ae=C.x-U.x,pe=C.y-U.y,oe=G*G+V*V,ge=G*pe-V*ae;if(Math.abs(ge)>Number.EPSILON){let ye=Math.sqrt(oe),Se=Math.sqrt(ae*ae+pe*pe),Ge=b.x-V/ye,je=b.y+G/ye,qe=((C.x-pe/Se-Ge)*pe-(C.y+ae/Se-je)*ae)/(G*pe-V*ae);F=Ge+G*qe-U.x,D=je+V*qe-U.y;let fe=F*F+D*D;if(fe<=2)return new le(F,D);J=Math.sqrt(fe/2)}else{let ye=!1;G>Number.EPSILON?ae>Number.EPSILON&&(ye=!0):G<-Number.EPSILON?ae<-Number.EPSILON&&(ye=!0):Math.sign(V)===Math.sign(pe)&&(ye=!0),ye?(F=-V,D=G,J=Math.sqrt(oe)):(F=G,D=V,J=Math.sqrt(oe/2))}return new le(F/J,D/J)}let j=[];for(let U=0,b=O.length,C=b-1,F=U+1;U<b;U++,C++,F++)C===b&&(C=0),F===b&&(F=0),j[U]=Y(O[U],O[C],O[F]);let te=[],ne,re,ue=j.concat();for(let U=0,b=H;U<b;U++){let C=k[U];ne=[];for(let F=0,D=C.length,J=D-1,G=F+1;F<D;F++,J++,G++)J===D&&(J=0),G===D&&(G=0),ne[F]=Y(C[F],C[J],C[G]);te.push(ne),ue=ue.concat(ne)}if(f===0)re=Ln.triangulateShape(O,k);else{let U=[],b=[];for(let C=0;C<f;C++){let F=C/f,D=p*Math.cos(F*Math.PI/2),J=v*Math.sin(F*Math.PI/2)+_;for(let G=0,V=O.length;G<V;G++){let ae=W(O[G],j[G],J);xe(ae.x,ae.y,-D),F===0&&U.push(ae)}for(let G=0,V=H;G<V;G++){let ae=k[G];ne=te[G];let pe=[];for(let oe=0,ge=ae.length;oe<ge;oe++){let ye=W(ae[oe],ne[oe],J);xe(ye.x,ye.y,-D),F===0&&pe.push(ye)}F===0&&b.push(pe)}}re=Ln.triangulateShape(U,b)}let $=re.length,ce=v+_;for(let U=0;U<q;U++){let b=d?W(B[U],ue[U],ce):B[U];I?(S.copy(y.normals[0]).multiplyScalar(b.x),M.copy(y.binormals[0]).multiplyScalar(b.y),w.copy(m[0]).add(S).add(M),xe(w.x,w.y,w.z)):xe(b.x,b.y,0)}for(let U=1;U<=h;U++)for(let b=0;b<q;b++){let C=d?W(B[b],ue[b],ce):B[b];I?(S.copy(y.normals[U]).multiplyScalar(C.x),M.copy(y.binormals[U]).multiplyScalar(C.y),w.copy(m[U]).add(S).add(M),xe(w.x,w.y,w.z)):xe(C.x,C.y,u/h*U)}for(let U=f-1;U>=0;U--){let b=U/f,C=p*Math.cos(b*Math.PI/2),F=v*Math.sin(b*Math.PI/2)+_;for(let D=0,J=O.length;D<J;D++){let G=W(O[D],j[D],F);xe(G.x,G.y,u+C)}for(let D=0,J=k.length;D<J;D++){let G=k[D];ne=te[D];for(let V=0,ae=G.length;V<ae;V++){let pe=W(G[V],ne[V],F);I?xe(pe.x,pe.y+m[h-1].y,m[h-1].x+C):xe(pe.x,pe.y,u+C)}}}function se(U,b){let C=U.length;for(;--C>=0;){let F=C,D=C-1;D<0&&(D=U.length-1);for(let J=0,G=h+2*f;J<G;J++){let V=q*J,ae=q*(J+1);E(b+F+V,b+D+V,b+D+ae,b+F+ae)}}}function xe(U,b,C){l.push(U),l.push(b),l.push(C)}function Pe(U,b,C){T(U),T(b),T(C);let F=r.length/3,D=g.generateTopUV(i,r,F-3,F-2,F-1);z(D[0]),z(D[1]),z(D[2])}function E(U,b,C,F){T(U),T(b),T(F),T(b),T(C),T(F);let D=r.length/3,J=g.generateSideWallUV(i,r,D-6,D-3,D-2,D-1);z(J[0]),z(J[1]),z(J[3]),z(J[1]),z(J[2]),z(J[3])}function T(U){r.push(l[3*U+0]),r.push(l[3*U+1]),r.push(l[3*U+2])}function z(U){s.push(U.x),s.push(U.y)}(function(){let U=r.length/3;if(d){let b=0,C=q*b;for(let F=0;F<$;F++){let D=re[F];Pe(D[2]+C,D[1]+C,D[0]+C)}b=h+2*f,C=q*b;for(let F=0;F<$;F++){let D=re[F];Pe(D[0]+C,D[1]+C,D[2]+C)}}else{for(let b=0;b<$;b++){let C=re[b];Pe(C[2],C[1],C[0])}for(let b=0;b<$;b++){let C=re[b];Pe(C[0]+q*h,C[1]+q*h,C[2]+q*h)}}i.addGroup(U,r.length/3-U,0)})(),(function(){let U=r.length/3,b=0;se(O,b),b+=O.length;for(let C=0,F=k.length;C<F;C++){let D=k[C];se(D,b),b+=D.length}i.addGroup(U,r.length/3-U,1)})()}this.setAttribute("position",new Te(r,3)),this.setAttribute("uv",new Te(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let s=0,o=t.length;s<o;s++){let a=t[s];r.shapes.push(a.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new lo[r.type]().fromJSON(r)),new n(i,e.options)}},Pf={generateTopUV:function(n,e,t,i,r){let s=e[3*t],o=e[3*t+1],a=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new le(s,o),new le(a,l),new le(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[3*t],a=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],v=e[3*r+2],_=e[3*s],f=e[3*s+1],x=e[3*s+2];return Math.abs(a-h)<Math.abs(o-c)?[new le(o,1-l),new le(c,1-u),new le(d,1-v),new le(_,1-x)]:[new le(a,1-l),new le(h,1-u),new le(p,1-v),new le(f,1-x)]}},uo=class n extends Si{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},po=class n extends ut{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ke(r,0,2*Math.PI);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,d=new le,p=new R,v=new R,_=new R,f=0,x=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:f=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=1*x,p.y=-f,p.z=0*x,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:f=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=1*x,p.y=-f,p.z=0*x,v.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(v)}for(let g=0;g<=t;g++){let m=i+g*h*r,y=Math.sin(m),M=Math.cos(m);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*M,o.push(u.x,u.y,u.z),d.x=g/t,d.y=S/(e.length-1),a.push(d.x,d.y);let w=l[3*S+0]*y,I=l[3*S+1],P=l[3*S+0]*M;c.push(w,I,P)}}for(let g=0;g<t;g++)for(let m=0;m<e.length-1;m++){let y=m+g*e.length,M=y,S=y+e.length,w=y+e.length+1,I=y+1;s.push(M,S,I),s.push(w,I,S)}this.setIndex(s),this.setAttribute("position",new Te(o,3)),this.setAttribute("uv",new Te(a,2)),this.setAttribute("normal",new Te(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},fo=class n extends Si{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Rr=class n extends ut{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=e/a,d=t/l,p=[],v=[],_=[],f=[];for(let x=0;x<h;x++){let g=x*d-o;for(let m=0;m<c;m++){let y=m*u-s;v.push(y,-g,0),_.push(0,0,1),f.push(m/a),f.push(1-x/l)}}for(let x=0;x<l;x++)for(let g=0;g<a;g++){let m=g+c*x,y=g+c*(x+1),M=g+1+c*(x+1),S=g+1+c*x;p.push(m,y,S),p.push(y,M,S)}this.setIndex(p),this.setAttribute("position",new Te(v,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},mo=class n extends ut{constructor(e=.5,t=1,i=32,r=1,s=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new R,v=new le;for(let _=0;_<=r;_++){for(let f=0;f<=i;f++){let x=s+f/i*o;p.x=u*Math.cos(x),p.y=u*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,h.push(v.x,v.y)}u+=d}for(let _=0;_<r;_++){let f=_*(i+1);for(let x=0;x<i;x++){let g=x+f,m=g,y=g+i+1,M=g+i+2,S=g+1;a.push(m,y,S),a.push(y,M,S)}}this.setIndex(a),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},go=class n extends ut{constructor(e=new Fs([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,v=d.holes;Ln.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,x=v.length;f<x;f++){let g=v[f];Ln.isClockWise(g)===!0&&(v[f]=g.reverse())}let _=Ln.triangulateShape(p,v);for(let f=0,x=v.length;f<x;f++){let g=v[f];p=p.concat(g)}for(let f=0,x=p.length;f<x;f++){let g=p[f];r.push(g.x,g.y,0),s.push(0,0,1),o.push(g.x,g.y)}for(let f=0,x=_.length;f<x;f++){let g=_[f],m=g[0]+u,y=g[1]+u,M=g[2]+u;i.push(m,y,M),l+=3}}this.setIndex(i),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(s,3)),this.setAttribute("uv",new Te(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let o=t[r];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}},Wi=class n extends ut{constructor(e=1,t=32,i=16,r=0,s=2*Math.PI,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,d=new R,p=[],v=[],_=[],f=[];for(let x=0;x<=i;x++){let g=[],m=x/i,y=0;x===0&&o===0?y=.5/t:x===i&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let S=M/t;u.x=-e*Math.cos(r+S*s)*Math.sin(o+m*a),u.y=e*Math.cos(o+m*a),u.z=e*Math.sin(r+S*s)*Math.sin(o+m*a),v.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),f.push(S+y,1-m),g.push(c++)}h.push(g)}for(let x=0;x<i;x++)for(let g=0;g<t;g++){let m=h[x][g+1],y=h[x][g],M=h[x+1][g],S=h[x+1][g+1];(x!==0||o>0)&&p.push(m,y,S),(x!==i-1||l<Math.PI)&&p.push(y,M,S)}this.setIndex(p),this.setAttribute("position",new Te(v,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},vo=class n extends Si{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ir=class n extends ut{constructor(e=1,t=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let p=0;p<=i;p++)for(let v=0;v<=r;v++){let _=v/r*s,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(_),u.y=(e+t*Math.cos(f))*Math.sin(_),u.z=t*Math.sin(f),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let v=1;v<=r;v++){let _=(r+1)*p+v-1,f=(r+1)*(p-1)+v-1,x=(r+1)*(p-1)+v,g=(r+1)*p+v;o.push(_,f,g),o.push(f,x,g)}this.setIndex(o),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},_o=class n extends ut{constructor(e=1,t=.4,i=64,r=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:o},i=Math.floor(i),r=Math.floor(r);let a=[],l=[],c=[],h=[],u=new R,d=new R,p=new R,v=new R,_=new R,f=new R,x=new R;for(let m=0;m<=i;++m){let y=m/i*s*Math.PI*2;g(y,s,o,e,p),g(y+.01,s,o,e,v),f.subVectors(v,p),x.addVectors(v,p),_.crossVectors(f,x),x.crossVectors(_,f),_.normalize(),x.normalize();for(let M=0;M<=r;++M){let S=M/r*Math.PI*2,w=-t*Math.cos(S),I=t*Math.sin(S);u.x=p.x+(w*x.x+I*_.x),u.y=p.y+(w*x.y+I*_.y),u.z=p.z+(w*x.z+I*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(m/i),h.push(M/r)}}for(let m=1;m<=i;m++)for(let y=1;y<=r;y++){let M=(r+1)*(m-1)+(y-1),S=(r+1)*m+(y-1),w=(r+1)*m+y,I=(r+1)*(m-1)+y;a.push(M,S,I),a.push(S,w,I)}function g(m,y,M,S,w){let I=Math.cos(m),P=Math.sin(m),B=M/y*m,k=Math.cos(B);w.x=S*(2+k)*.5*I,w.y=S*(2+k)*P*.5,w.z=S*Math.sin(B)*.5}this.setIndex(a),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},xo=class n extends ut{constructor(e=new Ds(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new le,h=new R,u=[],d=[],p=[],v=[];function _(f){h=e.getPointAt(f/t,h);let x=o.normals[f],g=o.binormals[f];for(let m=0;m<=r;m++){let y=m/r*Math.PI*2,M=Math.sin(y),S=-Math.cos(y);l.x=S*x.x+M*g.x,l.y=S*x.y+M*g.y,l.z=S*x.z+M*g.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}(function(){for(let f=0;f<t;f++)_(f);_(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let x=0;x<=r;x++)c.x=f/t,c.y=x/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let x=1;x<=r;x++){let g=(r+1)*(f-1)+(x-1),m=(r+1)*f+(x-1),y=(r+1)*f+x,M=(r+1)*(f-1)+x;v.push(g,m,M),v.push(m,y,M)}})()})(),this.setIndex(v),this.setAttribute("position",new Te(u,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new lo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},yo=class extends ut{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new R,s=new R;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,v=d+u.count;p<v;p+=3)for(let _=0;_<3;_++){let f=a.getX(p+_),x=a.getX(p+(_+1)%3);r.fromBufferAttribute(o,f),s.fromBufferAttribute(o,x),Uu(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;r.fromBufferAttribute(o,h),s.fromBufferAttribute(o,u),Uu(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Te(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Uu(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var sv=Object.freeze({__proto__:null,BoxGeometry:ii,CapsuleGeometry:Qa,CircleGeometry:eo,ConeGeometry:to,CylinderGeometry:ri,DodecahedronGeometry:no,EdgesGeometry:io,ExtrudeGeometry:ho,IcosahedronGeometry:uo,LatheGeometry:po,OctahedronGeometry:fo,PlaneGeometry:Rr,PolyhedronGeometry:Si,RingGeometry:mo,ShapeGeometry:go,SphereGeometry:Wi,TetrahedronGeometry:vo,TorusGeometry:Ir,TorusKnotGeometry:_o,TubeGeometry:xo,WireframeGeometry:yo});var zs=class extends yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mo=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ka(n,e){return n&&n.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n):n}function Lf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xi=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bo=class extends Xi{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case rc:s=e,a=2*t-i;break;case sc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case rc:o=e,l=2*i-t;break;case sc:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(i-t)/(r-t),_=v*v,f=_*v,x=-d*f+2*d*_-d*v,g=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*v+1,m=(-1-p)*f+(1.5+p)*_+.5*v,y=p*f-p*_;for(let M=0;M!==a;++M)s[M]=x*o[h+M]+g*o[c+M]+m*o[l+M]+y*o[u+M];return s}},To=class extends Xi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},wo=class extends Xi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},en=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ms:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Lf(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===za,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a];if(c!==e[a+1]&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let v=t[h+p];if(v!==t[u+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};en.prototype.ValueTypeName="",en.prototype.TimeBufferType=Float32Array,en.prototype.ValueBufferType=Float32Array,en.prototype.DefaultInterpolation=Wa;var _i=class extends en{constructor(e,t,i){super(e,t,i)}};_i.prototype.ValueTypeName="bool",_i.prototype.ValueBufferType=Array,_i.prototype.DefaultInterpolation=ms,_i.prototype.InterpolantFactoryMethodLinear=void 0,_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends en{constructor(e,t,i,r){super(e,t,i,r)}};Eo.prototype.ValueTypeName="color";var Ao=class extends en{constructor(e,t,i,r){super(e,t,i,r)}};Ao.prototype.ValueTypeName="number";var Co=class extends Xi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)tn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Gs=class extends en{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Co(this.times,this.values,this.getValueSize(),e)}};Gs.prototype.ValueTypeName="quaternion",Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends en{constructor(e,t,i){super(e,t,i)}};xi.prototype.ValueTypeName="string",xi.prototype.ValueBufferType=Array,xi.prototype.DefaultInterpolation=ms,xi.prototype.InterpolantFactoryMethodLinear=void 0,xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends en{constructor(e,t,i,r){super(e,t,i,r)}};Ro.prototype.ValueTypeName="vector";var Io=class{constructor(e,t,i){let r=this,s,o=!1,a=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){l++,o===!1&&r.onStart!==void 0&&r.onStart(h,a,l),o=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,l),a===l&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],v=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Od=new Io,Po=class{constructor(e){this.manager=e!==void 0?e:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Po.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Hs=class extends Vs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},tc=new Re,Nu=new R,Fu=new R,uc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nu),Fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fu),t.updateMatrixWorld(),tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var av=new Re,ov=new R,lv=new R;var ji=class extends wr{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dc=class extends uc{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new dc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var cv=new Re,hv=new Re,uv=new Re;var Lo=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var dv=new R,pv=new tn,fv=new R,mv=new R,gv=new R;var vv=new R,_v=new tn,xv=new R,yv=new R;var rh="\\[\\]\\.:\\/",Df=new RegExp("["+rh+"]","g"),nc="[^"+rh+"]",Uf="[^"+rh.replace("\\.","")+"]",Nf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",nc)+/(WCOD+)?/.source.replace("WCOD",Uf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc)+"$"),Ff=["material","materials","bones","map"],Ke=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Df,"")}static parseTrackName(e){let t=Nf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Ff.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=class{constructor(n,e,t){let i=t||Ke.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray],Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mv=new Float32Array(1);var Sv=new Re;var bv=new le;var Tv=new R,wv=new R,Ev=new R,Av=new R,Cv=new R,Rv=new R,Iv=new R;var Pv=new R;var Lv=new R,Dv=new Re,Uv=new Re;var Nv=new R,Fv=new Ue,Ov=new Ue;var Bv=new R,kv=new R,zv=new R;var Gv=new R,Vv=new wr;var Hv=new hn;var Wv=new R;function sh(n,e,t,i){let r=(function(s){switch(s){case Bn:case xc:return{byteLength:1,components:1};case Nr:case yc:case Fr:return{byteLength:2,components:1};case Wo:case Xo:return{byteLength:2,components:4};case Zi:case Ho:case Mn:return{byteLength:4,components:1};case Mc:case Sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case 1021:return n*e;case jo:case qo:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case Sn:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function op(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Bf(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,o){let a=s.array,l=s.usage,c=a.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(o,h),n.bufferData(o,a,l),s.onUploadCallback(),a instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)u=n.HALF_FLOAT;else if(a instanceof Uint16Array)u=s.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(a instanceof Int16Array)u=n.SHORT;else if(a instanceof Uint32Array)u=n.UNSIGNED_INT;else if(a instanceof Int32Array)u=n.INT;else if(a instanceof Int8Array)u=n.BYTE;else if(a instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:a.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,o,a){let l=o.array,c=o.updateRanges;if(n.bindBuffer(a,s),c.length===0)n.bufferSubData(a,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];n.bufferSubData(a,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},de={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},kn={basic:{uniforms:Nt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Nt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Nt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Nt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Nt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Nt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Nt([de.points,de.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Nt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Nt([de.common,de.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Nt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Nt([de.sprite,de.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Nt([de.common,de.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Nt([de.lights,de.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};kn.physical={uniforms:Nt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var $o={r:0,b:0,g:0},$i=new Xt,kf=new Re;function zf(n,e,t,i,r,s,o){let a=new Ue(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function v(f){let x=f.isScene===!0?f.background:null;return x&&x.isTexture&&(x=(f.backgroundBlurriness>0?t:e).get(x)),x}function _(f,x){f.getRGB($o,nh(n)),i.buffers.color.setClear($o.r,$o.g,$o.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(f,x=1){a.set(f),h=x,_(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,_(a,h)},render:function(f){let x=!1,g=v(f);g===null?_(a,h):g&&g.isColor&&(_(g,1),x=!0);let m=n.xr.getEnvironmentBlendMode();m==="additive"?i.buffers.color.setClear(0,0,0,1,o):m==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,x){let g=v(x);g&&(g.isCubeTexture||g.mapping===js)?(c===void 0&&(c=new Ot(new ii(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Ki(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(m,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),$i.copy(x.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kf.makeRotationFromEuler($i)),c.material.toneMapped=Xe.getTransfer(g.colorSpace)!==Ze,u===g&&d===g.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=g,d=g.version,p=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ot(new Rr(2,2),new yn({name:"BackgroundMaterial",uniforms:Ki(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(g.colorSpace)!==Ze,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),u===g&&d===g.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=g,d=g.version,p=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function Gf(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),s=r,o=!1;function a(x){return n.bindVertexArray(x)}function l(x){return n.deleteVertexArray(x)}function c(x){let g=[],m=[],y=[];for(let M=0;M<t;M++)g[M]=0,m[M]=0,y[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:m,attributeDivisors:y,object:x,attributes:{},index:null}}function h(){let x=s.newAttributes;for(let g=0,m=x.length;g<m;g++)x[g]=0}function u(x){d(x,0)}function d(x,g){let m=s.newAttributes,y=s.enabledAttributes,M=s.attributeDivisors;m[x]=1,y[x]===0&&(n.enableVertexAttribArray(x),y[x]=1),M[x]!==g&&(n.vertexAttribDivisor(x,g),M[x]=g)}function p(){let x=s.newAttributes,g=s.enabledAttributes;for(let m=0,y=g.length;m<y;m++)g[m]!==x[m]&&(n.disableVertexAttribArray(m),g[m]=0)}function v(x,g,m,y,M,S,w){w===!0?n.vertexAttribIPointer(x,g,m,M,S):n.vertexAttribPointer(x,g,m,y,M,S)}function _(){f(),o=!0,s!==r&&(s=r,a(s.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(x,g,m,y,M){let S=!1,w=(function(I,P,B){let k=B.wireframe===!0,L=i[I.id];L===void 0&&(L={},i[I.id]=L);let H=L[P.id];H===void 0&&(H={},L[P.id]=H);let O=H[k];return O===void 0&&(O=c(n.createVertexArray()),H[k]=O),O})(y,m,g);s!==w&&(s=w,a(s.object)),S=(function(I,P,B,k){let L=s.attributes,H=P.attributes,O=0,W=B.getAttributes();for(let q in W)if(W[q].location>=0){let Y=L[q],j=H[q];if(j===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),Y===void 0||Y.attribute!==j||j&&Y.data!==j.data)return!0;O++}return s.attributesNum!==O||s.index!==k})(x,y,m,M),S&&(function(I,P,B,k){let L={},H=P.attributes,O=0,W=B.getAttributes();for(let q in W)if(W[q].location>=0){let Y=H[q];Y===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor));let j={};j.attribute=Y,Y&&Y.data&&(j.data=Y.data),L[q]=j,O++}s.attributes=L,s.attributesNum=O,s.index=k})(x,y,m,M),M!==null&&e.update(M,n.ELEMENT_ARRAY_BUFFER),(S||o)&&(o=!1,(function(I,P,B,k){h();let L=k.attributes,H=B.getAttributes(),O=P.defaultAttributeValues;for(let W in H){let q=H[W];if(q.location>=0){let Y=L[W];if(Y===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){let j=Y.normalized,te=Y.itemSize,ne=e.get(Y);if(ne===void 0)continue;let re=ne.buffer,ue=ne.type,$=ne.bytesPerElement,ce=ue===n.INT||ue===n.UNSIGNED_INT||Y.gpuType===Ho;if(Y.isInterleavedBufferAttribute){let se=Y.data,xe=se.stride,Pe=Y.offset;if(se.isInstancedInterleavedBuffer){for(let E=0;E<q.locationSize;E++)d(q.location+E,se.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let E=0;E<q.locationSize;E++)u(q.location+E);n.bindBuffer(n.ARRAY_BUFFER,re);for(let E=0;E<q.locationSize;E++)v(q.location+E,te/q.locationSize,ue,j,xe*$,(Pe+te/q.locationSize*E)*$,ce)}else{if(Y.isInstancedBufferAttribute){for(let se=0;se<q.locationSize;se++)d(q.location+se,Y.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let se=0;se<q.locationSize;se++)u(q.location+se);n.bindBuffer(n.ARRAY_BUFFER,re);for(let se=0;se<q.locationSize;se++)v(q.location+se,te/q.locationSize,ue,j,te*$,te/q.locationSize*se*$,ce)}}else if(O!==void 0){let j=O[W];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(q.location,j);break;case 3:n.vertexAttrib3fv(q.location,j);break;case 4:n.vertexAttrib4fv(q.location,j);break;default:n.vertexAttrib1fv(q.location,j)}}}}p()})(x,g,m,y),M!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:_,resetDefaultState:f,dispose:function(){_();for(let x in i){let g=i[x];for(let m in g){let y=g[m];for(let M in y)l(y[M].object),delete y[M];delete g[m]}delete i[x]}},releaseStatesOfGeometry:function(x){if(i[x.id]===void 0)return;let g=i[x.id];for(let m in g){let y=g[m];for(let M in y)l(y[M].object),delete y[M];delete g[m]}delete i[x.id]},releaseStatesOfProgram:function(x){for(let g in i){let m=i[g];if(m[x.id]===void 0)continue;let y=m[x.id];for(let M in y)l(y[M].object),delete y[M];delete m[x.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Vf(n,e,t){let i;function r(s,o,a){a!==0&&(n.drawArraysInstanced(i,s,o,a),t.update(o,i,a))}this.setMode=function(s){i=s},this.render=function(s,o){n.drawArrays(i,s,o),t.update(o,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,o,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,o,0,a);let l=0;for(let c=0;c<a;c++)l+=o[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,o,a,l){if(a===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],o[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,o,0,l,0,a);let h=0;for(let u=0;u<a;u++)h+=o[u]*l[u];t.update(h,i,1)}}}function Hf(n,e,t,i){let r;function s(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",a=s(o);a!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let l=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===Sn||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Fr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Bn&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Mn&&!p)},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function Wf(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Pn,a=new Ie,l={value:null,needsUpdate:!1};function c(h,u,d,p){let v=h!==null?h.length:0,_=null;if(v!==0){if(_=l.value,p!==!0||_===null){let f=d+4*v,x=u.matrixWorldInverse;a.getNormalMatrix(x),(_===null||_.length<f)&&(_=new Float32Array(f));for(let g=0,m=d;g!==v;++g,m+=4)o.copy(h[g]).applyMatrix4(x,a),o.normal.toArray(_,m),_[m+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,v=h.clipIntersection,_=h.clipShadows,f=n.get(h);if(!r||p===null||p.length===0||s&&!_)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let x=s?0:i,g=4*x,m=f.clippingState||null;l.value=m,m=c(p,u,g,d);for(let y=0;y!==g;++y)m[y]=t[y];f.clippingState=m,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}}}function Xf(n){let e=new WeakMap;function t(r,s){return s===zo?r.mapping=Ur:s===Go&&(r.mapping=qi),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let o=e.get(s);o!==void 0&&(e.delete(s),o.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===zo||s===Go){if(e.has(r))return t(e.get(r).texture,r.mapping);{let o=r.image;if(o&&o.height>0){let a=new Ja(o.height);return a.fromEquirectangularTexture(n,r),e.set(r,a),r.addEventListener("dispose",i),t(a.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Bd=[.125,.215,.35,.446,.526,.582],Js=20,ah=new ji,kd=new Ue,oh=null,lh=0,ch=0,hh=!1,er=(1+Math.sqrt(5))/2,kr=1/er,zd=[new R(-er,kr,0),new R(er,kr,0),new R(-kr,0,er),new R(kr,0,er),new R(0,er,-kr),new R(0,er,kr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],jf=new R,tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=jf}=s;oh=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oh,lh,ch),this._renderer.xr.enabled=hh,e.scissorTest=!1,Qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ur||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oh=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Fr,format:Sn,colorSpace:Gi,depthBuffer:!1},r=Gd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(o){let a=[],l=[],c=[],h=o,u=o-4+1+Bd.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let v=1/p;d>o-4?v=Bd[d-o+4-1]:d===0&&(v=0),c.push(v);let _=1/(p-2),f=-_,x=1+_,g=[f,f,x,f,x,x,f,f,x,x,f,x],m=6,y=6,M=3,S=2,w=1,I=new Float32Array(M*y*m),P=new Float32Array(S*y*m),B=new Float32Array(w*y*m);for(let L=0;L<m;L++){let H=L%3*2/3-1,O=L>2?0:-1,W=[H,O,0,H+2/3,O,0,H+2/3,O+1,0,H,O,0,H+2/3,O+1,0,H,O+1,0];I.set(W,M*y*L),P.set(g,S*y*L);let q=[L,L,L,L,L,L];B.set(q,w*y*L)}let k=new ut;k.setAttribute("position",new Wt(I,M)),k.setAttribute("uv",new Wt(P,S)),k.setAttribute("faceIndex",new Wt(B,w)),a.push(k),h>4&&h--}return{lodPlanes:a,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(o,a,l){let c=new Float32Array(Js),h=new R(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/a,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,ah)}_sceneToCubeUV(e,t,i,r,s){let o=new Vt(90,1,t,i),a=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(kd),c.toneMapping=si,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new Ms({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),p=new Ot(new ii,d),v=!1,_=e.background;_?_.isColor&&(d.color.copy(_),e.background=null,v=!0):(d.color.copy(kd),v=!0);for(let f=0;f<6;f++){let x=f%3;x===0?(o.up.set(0,a[f],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+l[f],s.y,s.z)):x===1?(o.up.set(0,0,a[f]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+l[f],s.z)):(o.up.set(0,a[f],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+l[f]));let g=this._cubeSize;Qo(r,x*g,f>2?g:0,g,g),c.setRenderTarget(r),v&&c.render(p,o),c.render(e,o)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=u,c.autoClear=h,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ur||e.mapping===qi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let a=this._cubeSize;Qo(t,0,0,3*a,2*a),i.setRenderTarget(t),i.render(o,ah)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=zd[(r-s-1)%zd.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ot(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,v=s/p,_=isFinite(s)?1+Math.floor(3*v):Js;_>Js&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let f=[],x=0;for(let y=0;y<Js;++y){let M=y/v,S=Math.exp(-M*M/2);f.push(S),y===0?x+=S:y<_&&(x+=2*S)}for(let y=0;y<f.length;y++)f[y]=f[y]/x;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:g}=this;u.dTheta.value=p,u.mipInt.value=g-i;let m=this._sizeLods[r];Qo(t,3*m*(r>g-4?r-g+4:0),4*(this._cubeSize-m),3*m,2*m),l.setRenderTarget(t),l.render(h,ah)}};function Gd(n,e,t){let i=new Nn(n,e,t);return i.texture.mapping=js,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Vd(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Hd(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function yh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function qf(n){let e=new WeakMap,t=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let o=e.get(s);o!==void 0&&(e.delete(s),o.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,o=s===zo||s===Go,a=s===Ur||s===qi;if(o||a){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new tl(n)),l=o?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return o&&h&&h.height>0||a&&h&&(function(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new tl(n)),l=o?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Yf(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&br("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Zf(n,e,t,i){let r={},s=new WeakMap;function o(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",o),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function a(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let _=h.array;d=h.version;for(let f=0,x=_.length;f<x;f+=3){let g=_[f+0],m=_[f+1],y=_[f+2];c.push(g,m,m,y,y,g)}}else{if(u===void 0)return;{let _=u.array;d=u.version;for(let f=0,x=_.length/3-1;f<x;f+=3){let g=f+0,m=f+1,y=f+2;c.push(g,m,m,y,y,g)}}}let p=new(th(c)?bs:Ss)(c,1);p.version=d;let v=s.get(l);v&&e.remove(v),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",o),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],n.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&a(l)}else a(l);return s.get(l)}}}function Jf(n,e,t){let i,r,s;function o(a,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,a*s,c),t.update(l,i,c))}this.setMode=function(a){i=a},this.setIndex=function(a){r=a.type,s=a.bytesPerElement},this.render=function(a,l){n.drawElements(i,l,r,a*s),t.update(l,i,1)},this.renderInstances=o,this.renderMultiDraw=function(a,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,a,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(a,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<a.length;d++)o(a[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,a,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function Kf(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function $f(n,e,t){let i=new WeakMap,r=new $e;return{update:function(s,o,a){let l=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==h){let I=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],g=0;d===!0&&(g=1),p===!0&&(g=2),v===!0&&(g=3);let m=o.attributes.position.count*g,y=1;m>e.maxTextureSize&&(y=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let M=new Float32Array(m*y*4*h),S=new xs(M,m,y,h);S.type=Mn,S.needsUpdate=!0;let w=4*g;for(let P=0;P<h;P++){let B=_[P],k=f[P],L=x[P],H=m*y*4*P;for(let O=0;O<B.count;O++){let W=O*w;d===!0&&(r.fromBufferAttribute(B,O),M[H+W+0]=r.x,M[H+W+1]=r.y,M[H+W+2]=r.z,M[H+W+3]=0),p===!0&&(r.fromBufferAttribute(k,O),M[H+W+4]=r.x,M[H+W+5]=r.y,M[H+W+6]=r.z,M[H+W+7]=0),v===!0&&(r.fromBufferAttribute(L,O),M[H+W+8]=r.x,M[H+W+9]=r.y,M[H+W+10]=r.z,M[H+W+11]=L.itemSize===4?r.w:1)}}u={count:h,texture:S,size:new le(m,y)},i.set(o,u),o.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let p=o.morphTargetsRelative?1:1-d;a.getUniforms().setValue(n,"morphTargetBaseInfluence",p),a.getUniforms().setValue(n,"morphTargetInfluences",l)}a.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function Qf(n,e,t,i){let r=new WeakMap;function s(o){let a=o.target;a.removeEventListener("dispose",s),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:function(o){let a=i.render.frame,l=o.geometry,c=e.get(o,l);if(r.get(c)!==a&&(e.update(c),r.set(c,a)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),r.get(o)!==a&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),r.set(o,a))),o.isSkinnedMesh){let h=o.skeleton;r.get(h)!==a&&(h.update(),r.set(h,a))}return c},dispose:function(){r=new WeakMap}}}var lp=new Ht,Wd=new Cs(1,1),cp=new xs,hp=new Ya,up=new Ts,Xd=[],jd=[],qd=new Float32Array(16),Yd=new Float32Array(9),Zd=new Float32Array(4);function Gr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Xd[r];if(s===void 0&&(s=new Float32Array(r),Xd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function St(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function il(n,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function em(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2fv(this.addr,e),St(t,e)}}function nm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;n.uniform3fv(this.addr,e),St(t,e)}}function im(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4fv(this.addr,e),St(t,e)}}function rm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;Zd.set(i),n.uniformMatrix2fv(this.addr,!1,Zd),St(t,i)}}function sm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;Yd.set(i),n.uniformMatrix3fv(this.addr,!1,Yd),St(t,i)}}function am(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;qd.set(i),n.uniformMatrix4fv(this.addr,!1,qd),St(t,i)}}function om(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2iv(this.addr,e),St(t,e)}}function cm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3iv(this.addr,e),St(t,e)}}function hm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4iv(this.addr,e),St(t,e)}}function um(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2uiv(this.addr,e),St(t,e)}}function pm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3uiv(this.addr,e),St(t,e)}}function fm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4uiv(this.addr,e),St(t,e)}}function mm(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),s;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(Wd.compareFunction=Qc,s=Wd):s=lp,t.setTexture2D(e||s,r)}function gm(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||hp,r)}function vm(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||up,r)}function _m(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||cp,r)}function xm(n,e){n.uniform1fv(this.addr,e)}function ym(n,e){let t=Gr(e,this.size,2);n.uniform2fv(this.addr,t)}function Mm(n,e){let t=Gr(e,this.size,3);n.uniform3fv(this.addr,t)}function Sm(n,e){let t=Gr(e,this.size,4);n.uniform4fv(this.addr,t)}function bm(n,e){let t=Gr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tm(n,e){let t=Gr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wm(n,e){let t=Gr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Em(n,e){n.uniform1iv(this.addr,e)}function Am(n,e){n.uniform2iv(this.addr,e)}function Cm(n,e){n.uniform3iv(this.addr,e)}function Rm(n,e){n.uniform4iv(this.addr,e)}function Im(n,e){n.uniform1uiv(this.addr,e)}function Pm(n,e){n.uniform2uiv(this.addr,e)}function Lm(n,e){n.uniform3uiv(this.addr,e)}function Dm(n,e){n.uniform4uiv(this.addr,e)}function Um(n,e,t){let i=this.cache,r=e.length,s=il(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||lp,s[o])}function Nm(n,e,t){let i=this.cache,r=e.length,s=il(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||hp,s[o])}function Fm(n,e,t){let i=this.cache,r=e.length,s=il(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||up,s[o])}function Om(n,e,t){let i=this.cache,r=e.length,s=il(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||cp,s[o])}var dh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return em;case 35664:return tm;case 35665:return nm;case 35666:return im;case 35674:return rm;case 35675:return sm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return dm;case 36295:return pm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return _m}})(t.type)}},ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return xm;case 35664:return ym;case 35665:return Mm;case 35666:return Sm;case 35674:return bm;case 35675:return Tm;case 35676:return wm;case 5124:case 35670:return Em;case 35667:case 35671:return Am;case 35668:case 35672:return Cm;case 35669:case 35673:return Rm;case 5125:return Im;case 36294:return Pm;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}})(t.type)}},fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Jd(n,e){n.seq.push(e),n.map[e.id]=e}function Bm(n,e,t){let i=n.name,r=i.length;for(uh.lastIndex=0;;){let s=uh.exec(i),o=uh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a|=0),c===void 0||c==="["&&o+2===r){Jd(t,c===void 0?new dh(a,n,e):new ph(a,n,e));break}{let h=t.map[a];h===void 0&&(h=new fh(a),Jd(t,h)),t=h}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r);Bm(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Kd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var km=0,$d=new Ie;function Qd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(a,l){let c=a.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let v=p+1;h.push(`${v===l?">":" "} ${v}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),o)}return r}function zm(n,e){let t=(function(i){Xe._getMatrix($d,Xe.workingColorSpace,i);let r=`mat3( ${$d.elements.map(s=>s.toFixed(4))} )`;switch(Xe.getTransfer(i)){case gs:return[r,"LinearTransferOETF"];case Ze:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gm(n,e){let t;switch(e){case cd:t="Linear";break;case hd:t="Reinhard";break;case ud:t="Cineon";break;case dd:t="ACESFilmic";break;case fd:t="AgX";break;case md:t="Neutral";break;case pd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var el=new R;function Vm(){return Xe.getLuminanceCoefficients(el),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${el.x.toFixed(4)}, ${el.y.toFixed(4)}, ${el.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ks(n){return n!==""}function ep(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hm=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(n){return n.replace(Hm,Xm)}var Wm=new Map;function Xm(n,e){let t=Fe[e];if(t===void 0){let i=Wm.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return mh(t)}var jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(n){return n.replace(jm,qm)}function qm(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ip(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ym(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=(function(k){let L="SHADOWMAP_TYPE_BASIC";return k.shadowMapType===fc?L="SHADOWMAP_TYPE_PCF":k.shadowMapType===ku?L="SHADOWMAP_TYPE_PCF_SOFT":k.shadowMapType===Fn&&(L="SHADOWMAP_TYPE_VSM"),L})(t),c=(function(k){let L="ENVMAP_TYPE_CUBE";if(k.envMap)switch(k.envMapMode){case Ur:case qi:L="ENVMAP_TYPE_CUBE";break;case js:L="ENVMAP_TYPE_CUBE_UV"}return L})(t),h=(function(k){let L="ENVMAP_MODE_REFLECTION";return k.envMap&&k.envMapMode===qi&&(L="ENVMAP_MODE_REFRACTION"),L})(t),u=(function(k){let L="ENVMAP_BLENDING_NONE";if(k.envMap)switch(k.combine){case ad:L="ENVMAP_BLENDING_MULTIPLY";break;case od:L="ENVMAP_BLENDING_MIX";break;case ld:L="ENVMAP_BLENDING_ADD"}return L})(t),d=(function(k){let L=k.envMapCubeUVHeight;if(L===null)return null;let H=Math.log2(L)-2,O=1/L;return{texelWidth:1/(3*Math.max(Math.pow(2,H),112)),texelHeight:O,maxMip:H}})(t),p=(function(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)})(t),v=(function(k){let L=[];for(let H in k){let O=k[H];O!==!1&&L.push("#define "+H+" "+O)}return L.join(`
`)})(s),_=r.createProgram(),f,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ks).join(`
`),f.length>0&&(f+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ks).join(`
`),x.length>0&&(x+=`
`)):(f=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),x=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?Fe.tonemapping_pars_fragment:"",t.toneMapping!==si?Gm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,zm("linearToOutputTexel",t.outputColorSpace),Vm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),o=mh(o),o=ep(o,t),o=tp(o,t),a=mh(a),a=ep(a,t),a=tp(a,t),o=np(o),a=np(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,x=["#define varying in",t.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let m=g+f+o,y=g+x+a,M=Kd(r,r.VERTEX_SHADER,m),S=Kd(r,r.FRAGMENT_SHADER,y);function w(k){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(_)||"",H=r.getShaderInfoLog(M)||"",O=r.getShaderInfoLog(S)||"",W=L.trim(),q=H.trim(),Y=O.trim(),j=!0,te=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,M,S);else{let ne=Qd(r,M,"vertex"),re=Qd(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+W+`
`+ne+`
`+re)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):q!==""&&Y!==""||(te=!1);te&&(k.diagnostics={runnable:j,programLog:W,vertexShader:{log:q,prefix:f},fragmentShader:{log:Y,prefix:x}})}r.deleteShader(M),r.deleteShader(S),I=new zr(r,_),P=(function(L,H){let O={},W=L.getProgramParameter(H,L.ACTIVE_ATTRIBUTES);for(let q=0;q<W;q++){let Y=L.getActiveAttrib(H,q),j=Y.name,te=1;Y.type===L.FLOAT_MAT2&&(te=2),Y.type===L.FLOAT_MAT3&&(te=3),Y.type===L.FLOAT_MAT4&&(te=4),O[j]={type:Y.type,location:L.getAttribLocation(H,j),locationSize:te}}return O})(r,_)}let I,P;r.attachShader(_,M),r.attachShader(_,S),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_),this.getUniforms=function(){return I===void 0&&w(this),I},this.getAttributes=function(){return P===void 0&&w(this),P};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(_,37297)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=km++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=S,this}var Zm=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vh(e),t.set(e,i)),i}},vh=class{constructor(e){this.id=Zm++,this.code=e,this.usedTimes=0}};function Jm(n,e,t,i,r,s,o){let a=new ys,l=new gh,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,x,g,m,y){let M=m.fog,S=y.geometry,w=f.isMeshStandardMaterial?m.environment:null,I=(f.isMeshStandardMaterial?t:e).get(f.envMap||w),P=I&&I.mapping===js?I.image.height:null,B=v[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let k=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,L=k!==void 0?k.length:0,H,O,W,q,Y=0;if(S.morphAttributes.position!==void 0&&(Y=1),S.morphAttributes.normal!==void 0&&(Y=2),S.morphAttributes.color!==void 0&&(Y=3),B){let Pt=kn[B];H=Pt.vertexShader,O=Pt.fragmentShader}else H=f.vertexShader,O=f.fragmentShader,l.update(f),W=l.getVertexShaderID(f),q=l.getFragmentShaderID(f);let j=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),ne=y.isInstancedMesh===!0,re=y.isBatchedMesh===!0,ue=!!f.map,$=!!f.matcap,ce=!!I,se=!!f.aoMap,xe=!!f.lightMap,Pe=!!f.bumpMap,E=!!f.normalMap,T=!!f.displacementMap,z=!!f.emissiveMap,U=!!f.metalnessMap,b=!!f.roughnessMap,C=f.anisotropy>0,F=f.clearcoat>0,D=f.dispersion>0,J=f.iridescence>0,G=f.sheen>0,V=f.transmission>0,ae=C&&!!f.anisotropyMap,pe=F&&!!f.clearcoatMap,oe=F&&!!f.clearcoatNormalMap,ge=F&&!!f.clearcoatRoughnessMap,ye=J&&!!f.iridescenceMap,Se=J&&!!f.iridescenceThicknessMap,Ge=G&&!!f.sheenColorMap,je=G&&!!f.sheenRoughnessMap,qe=!!f.specularMap,fe=!!f.specularColorMap,be=!!f.specularIntensityMap,ze=V&&!!f.transmissionMap,It=V&&!!f.thicknessMap,_e=!!f.gradientMap,Ye=!!f.alphaMap,Ve=f.alphaTest>0,pn=!!f.alphaHash,Xn=!!f.extensions,N=si;f.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(N=n.toneMapping));let Tt={shaderID:B,shaderType:f.type,shaderName:f.name,vertexShader:H,fragmentShader:O,defines:f.defines,customVertexShaderID:W,customFragmentShaderID:q,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:re,batchingColor:re&&y._colorsTexture!==null,instancing:ne,instancingColor:ne&&y.instanceColor!==null,instancingMorph:ne&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Gi,alphaToCoverage:!!f.alphaToCoverage,map:ue,matcap:$,envMap:ce,envMapMode:ce&&I.mapping,envMapCubeUVHeight:P,aoMap:se,lightMap:xe,bumpMap:Pe,normalMap:E,displacementMap:d&&T,emissiveMap:z,normalMapObjectSpace:E&&f.normalMapType===Sd,normalMapTangentSpace:E&&f.normalMapType===Md,metalnessMap:U,roughnessMap:b,anisotropy:C,anisotropyMap:ae,clearcoat:F,clearcoatMap:pe,clearcoatNormalMap:oe,clearcoatRoughnessMap:ge,dispersion:D,iridescence:J,iridescenceMap:ye,iridescenceThicknessMap:Se,sheen:G,sheenColorMap:Ge,sheenRoughnessMap:je,specularMap:qe,specularColorMap:fe,specularIntensityMap:be,transmission:V,transmissionMap:ze,thicknessMap:It,gradientMap:_e,opaque:f.transparent===!1&&f.blending===Ws&&f.alphaToCoverage===!1,alphaMap:Ye,alphaTest:Ve,alphaHash:pn,combine:f.combine,mapUv:ue&&_(f.map.channel),aoMapUv:se&&_(f.aoMap.channel),lightMapUv:xe&&_(f.lightMap.channel),bumpMapUv:Pe&&_(f.bumpMap.channel),normalMapUv:E&&_(f.normalMap.channel),displacementMapUv:T&&_(f.displacementMap.channel),emissiveMapUv:z&&_(f.emissiveMap.channel),metalnessMapUv:U&&_(f.metalnessMap.channel),roughnessMapUv:b&&_(f.roughnessMap.channel),anisotropyMapUv:ae&&_(f.anisotropyMap.channel),clearcoatMapUv:pe&&_(f.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&_(f.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(f.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&_(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&_(f.sheenColorMap.channel),sheenRoughnessMapUv:je&&_(f.sheenRoughnessMap.channel),specularMapUv:qe&&_(f.specularMap.channel),specularColorMapUv:fe&&_(f.specularColorMap.channel),specularIntensityMapUv:be&&_(f.specularIntensityMap.channel),transmissionMapUv:ze&&_(f.transmissionMap.channel),thicknessMapUv:It&&_(f.thicknessMap.channel),alphaMapUv:Ye&&_(f.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(E||C),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!S.attributes.uv&&(ue||Ye),fog:!!M,useFog:f.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:y.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:Y,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&g.length>0,shadowMapType:n.shadowMap.type,toneMapping:N,decodeVideoTexture:ue&&f.map.isVideoTexture===!0&&Xe.getTransfer(f.map.colorSpace)===Ze,decodeVideoTextureEmissive:z&&f.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(f.emissiveMap.colorSpace)===Ze,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===On,flipSided:f.side===rn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Xn&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xn&&f.extensions.multiDraw===!0||re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt},getProgramCacheKey:function(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let g in f.defines)x.push(g),x.push(f.defines[g]);return f.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapCubeUVHeight),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.morphAttributeCount),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(x,f),(function(g,m){a.disableAll(),m.supportsVertexTextures&&a.enable(0),m.instancing&&a.enable(1),m.instancingColor&&a.enable(2),m.instancingMorph&&a.enable(3),m.matcap&&a.enable(4),m.envMap&&a.enable(5),m.normalMapObjectSpace&&a.enable(6),m.normalMapTangentSpace&&a.enable(7),m.clearcoat&&a.enable(8),m.iridescence&&a.enable(9),m.alphaTest&&a.enable(10),m.vertexColors&&a.enable(11),m.vertexAlphas&&a.enable(12),m.vertexUv1s&&a.enable(13),m.vertexUv2s&&a.enable(14),m.vertexUv3s&&a.enable(15),m.vertexTangents&&a.enable(16),m.anisotropy&&a.enable(17),m.alphaHash&&a.enable(18),m.batching&&a.enable(19),m.dispersion&&a.enable(20),m.batchingColor&&a.enable(21),m.gradientMap&&a.enable(22),g.push(a.mask),a.disableAll(),m.fog&&a.enable(0),m.useFog&&a.enable(1),m.flatShading&&a.enable(2),m.logarithmicDepthBuffer&&a.enable(3),m.reversedDepthBuffer&&a.enable(4),m.skinning&&a.enable(5),m.morphTargets&&a.enable(6),m.morphNormals&&a.enable(7),m.morphColors&&a.enable(8),m.premultipliedAlpha&&a.enable(9),m.shadowMapEnabled&&a.enable(10),m.doubleSided&&a.enable(11),m.flipSided&&a.enable(12),m.useDepthPacking&&a.enable(13),m.dithering&&a.enable(14),m.transmission&&a.enable(15),m.sheen&&a.enable(16),m.opaque&&a.enable(17),m.pointsUvs&&a.enable(18),m.decodeVideoTexture&&a.enable(19),m.decodeVideoTextureEmissive&&a.enable(20),m.alphaToCoverage&&a.enable(21),g.push(a.mask)})(x,f),x.push(n.outputColorSpace)),x.push(f.customProgramCacheKey),x.join()},getUniforms:function(f){let x=v[f.type],g;if(x){let m=kn[x];g=Dd.clone(m.uniforms)}else g=f.uniforms;return g},acquireProgram:function(f,x){let g;for(let m=0,y=h.length;m<y;m++){let M=h[m];if(M.cacheKey===x){g=M,++g.usedTimes;break}}return g===void 0&&(g=new Ym(n,x,f,s),h.push(g)),g},releaseProgram:function(f){if(--f.usedTimes===0){let x=h.indexOf(f);h[x]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function Km(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function $m(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function rp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sp(){let n=[],e=0,t=[],i=[],r=[];function s(o,a,l,c,h,u){let d=n[e];return d===void 0?(d={id:o.id,object:o,geometry:a,material:l,groupOrder:c,renderOrder:o.renderOrder,z:h,group:u},n[e]=d):(d.id=o.id,d.object=o,d.geometry=a,d.material=l,d.groupOrder=c,d.renderOrder=o.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(o,a,l,c,h,u){let d=s(o,a,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(o,a,l,c,h,u){let d=s(o,a,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let o=e,a=n.length;o<a;o++){let l=n[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,a){t.length>1&&t.sort(o||$m),i.length>1&&i.sort(a||rp),r.length>1&&r.sort(a||rp)}}}function Qm(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new sp,n.set(e,[r])):t>=i.length?(r=new sp,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function eg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ue};break;case"SpotLight":t={position:new R,direction:new R,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new R,halfWidth:new R,halfHeight:new R}}return n[e.id]=t,t}}}var tg=0;function ng(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ig(n){let e=new eg,t=(function(){let a={};return{get:function(l){if(a[l.id]!==void 0)return a[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3}}return a[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)i.probe.push(new R);let r=new R,s=new Re,o=new Re;return{setup:function(a){let l=0,c=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let u=0,d=0,p=0,v=0,_=0,f=0,x=0,g=0,m=0,y=0,M=0;a.sort(ng);for(let w=0,I=a.length;w<I;w++){let P=a[w],B=P.color,k=P.intensity,L=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=B.r*k,c+=B.g*k,h+=B.b*k;else if(P.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(P.sh.coefficients[O],k);M++}else if(P.isDirectionalLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,q=t.get(P);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,i.directionalShadow[u]=q,i.directionalShadowMap[u]=H,i.directionalShadowMatrix[u]=P.shadow.matrix,f++}i.directional[u]=O,u++}else if(P.isSpotLight){let O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(B).multiplyScalar(k),O.distance=L,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,i.spot[p]=O;let W=P.shadow;if(P.map&&(i.spotLightMap[m]=P.map,m++,W.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[p]=W.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,i.spotShadow[p]=q,i.spotShadowMap[p]=H,g++}p++}else if(P.isRectAreaLight){let O=e.get(P);O.color.copy(B).multiplyScalar(k),O.halfWidth.set(.5*P.width,0,0),O.halfHeight.set(0,.5*P.height,0),i.rectArea[v]=O,v++}else if(P.isPointLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let W=P.shadow,q=t.get(P);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,i.pointShadow[d]=q,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=P.shadow.matrix,x++}i.point[d]=O,d++}else if(P.isHemisphereLight){let O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(k),O.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[_]=O,_++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let S=i.hash;S.directionalLength===u&&S.pointLength===d&&S.spotLength===p&&S.rectAreaLength===v&&S.hemiLength===_&&S.numDirectionalShadows===f&&S.numPointShadows===x&&S.numSpotShadows===g&&S.numSpotMaps===m&&S.numLightProbes===M||(i.directional.length=u,i.spot.length=p,i.rectArea.length=v,i.point.length=d,i.hemi.length=_,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=g+m-y,i.spotLightMap.length=m,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=M,S.directionalLength=u,S.pointLength=d,S.spotLength=p,S.rectAreaLength=v,S.hemiLength=_,S.numDirectionalShadows=f,S.numPointShadows=x,S.numSpotShadows=g,S.numSpotMaps=m,S.numLightProbes=M,i.version=tg++)},setupView:function(a,l){let c=0,h=0,u=0,d=0,p=0,v=l.matrixWorldInverse;for(let _=0,f=a.length;_<f;_++){let x=a[_];if(x.isDirectionalLight){let g=i.directional[c];g.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(v),c++}else if(x.isSpotLight){let g=i.spot[u];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),g.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(v),u++}else if(x.isRectAreaLight){let g=i.rectArea[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),o.identity(),s.copy(x.matrixWorld),s.premultiply(v),o.extractRotation(s),g.halfWidth.set(.5*x.width,0,0),g.halfHeight.set(0,.5*x.height,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),d++}else if(x.isPointLight){let g=i.point[h];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),h++}else if(x.isHemisphereLight){let g=i.hemi[p];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(v),p++}}},state:i}}function ap(n){let e=new ig(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function rg(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),s;return r===void 0?(s=new ap(n),e.set(t,[s])):i>=r.length?(s=new ap(n),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}function sg(n,e,t){let i=new Mi,r=new le,s=new le,o=new $e,a=new Mo({depthPacking:yd}),l=new So,c={},h=t.maxTextureSize,u={[Lr]:rn,[rn]:Lr,[On]:On},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new ut;v.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ot(v,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let x=this.type;function g(S,w){let I=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Nn(r.x,r.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,I,d,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,I,p,_,null)}function m(S,w,I,P){let B=null,k=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)B=k;else if(B=I.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let L=B.uuid,H=w.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let W=O[H];W===void 0&&(W=B.clone(),O[H]=W,w.addEventListener("dispose",M)),B=W}return B.visible=w.visible,B.wireframe=w.wireframe,B.side=P===Fn?w.shadowSide!==null?w.shadowSide:w.side:w.shadowSide!==null?w.shadowSide:u[w.side],B.alphaMap=w.alphaMap,B.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,B.map=w.map,B.clipShadows=w.clipShadows,B.clippingPlanes=w.clippingPlanes,B.clipIntersection=w.clipIntersection,B.displacementMap=w.displacementMap,B.displacementScale=w.displacementScale,B.displacementBias=w.displacementBias,B.wireframeLinewidth=w.wireframeLinewidth,B.linewidth=w.linewidth,I.isPointLight===!0&&B.isMeshDistanceMaterial===!0&&(n.properties.get(B).light=I),B}function y(S,w,I,P,B){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===Fn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let L=e.update(S),H=S.material;if(Array.isArray(H)){let O=L.groups;for(let W=0,q=O.length;W<q;W++){let Y=O[W],j=H[Y.materialIndex];if(j&&j.visible){let te=m(S,j,P,B);S.onBeforeShadow(n,S,w,I,L,te,Y),n.renderBufferDirect(I,null,L,te,S,Y),S.onAfterShadow(n,S,w,I,L,te,Y)}}}else if(H.visible){let O=m(S,H,P,B);S.onBeforeShadow(n,S,w,I,L,O,null),n.renderBufferDirect(I,null,L,O,S,null),S.onAfterShadow(n,S,w,I,L,O,null)}}let k=S.children;for(let L=0,H=k.length;L<H;L++)y(k[L],w,I,P,B)}function M(S){S.target.removeEventListener("dispose",M);for(let w in c){let I=c[w],P=S.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}this.render=function(S,w,I){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;let P=n.getRenderTarget(),B=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),L=n.state;L.setBlending(bi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let H=x!==Fn&&this.type===Fn,O=x===Fn&&this.type!==Fn;for(let W=0,q=S.length;W<q;W++){let Y=S[W],j=Y.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let te=j.getFrameExtents();if(r.multiply(te),s.copy(j.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/te.x),r.x=s.x*te.x,j.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/te.y),r.y=s.y*te.y,j.mapSize.y=s.y)),j.map===null||H===!0||O===!0){let re=this.type!==Fn?{minFilter:Dn,magFilter:Dn}:{};j.map!==null&&j.map.dispose(),j.map=new Nn(r.x,r.y,re),j.map.texture.name=Y.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let ne=j.getViewportCount();for(let re=0;re<ne;re++){let ue=j.getViewport(re);o.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),L.viewport(o),j.updateMatrices(Y,re),i=j.getFrustum(),y(w,I,j.camera,Y,this.type)}j.isPointLightShadow!==!0&&this.type===Fn&&g(j,I),j.needsUpdate=!1}x=this.type,f.needsUpdate=!1,n.setRenderTarget(P,B,k)}}var ag={[Do]:Uo,[No]:Bo,[Fo]:ko,[Xs]:Oo,[Uo]:Do,[Bo]:No,[ko]:Fo,[Oo]:Xs};function og(n,e){let t=new function(){let b=!1,C=new $e,F=null,D=new $e(0,0,0,0);return{setMask:function(J){F===J||b||(n.colorMask(J,J,J,J),F=J)},setLocked:function(J){b=J},setClear:function(J,G,V,ae,pe){pe===!0&&(J*=ae,G*=ae,V*=ae),C.set(J,G,V,ae),D.equals(C)===!1&&(n.clearColor(J,G,V,ae),D.copy(C))},reset:function(){b=!1,F=null,D.set(-1,0,0,0)}}},i=new function(){let b=!1,C=!1,F=null,D=null,J=null;return{setReversed:function(G){if(C!==G){let V=e.get("EXT_clip_control");G?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT),C=G;let ae=J;J=null,this.setClear(ae)}},getReversed:function(){return C},setTest:function(G){G?ce(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(G){F===G||b||(n.depthMask(G),F=G)},setFunc:function(G){if(C&&(G=ag[G]),D!==G){switch(G){case Do:n.depthFunc(n.NEVER);break;case Uo:n.depthFunc(n.ALWAYS);break;case No:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case Fo:n.depthFunc(n.EQUAL);break;case Oo:n.depthFunc(n.GEQUAL);break;case Bo:n.depthFunc(n.GREATER);break;case ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}D=G}},setLocked:function(G){b=G},setClear:function(G){J!==G&&(C&&(G=1-G),n.clearDepth(G),J=G)},reset:function(){b=!1,F=null,D=null,J=null,C=!1}}},r=new function(){let b=!1,C=null,F=null,D=null,J=null,G=null,V=null,ae=null,pe=null;return{setTest:function(oe){b||(oe?ce(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(oe){C===oe||b||(n.stencilMask(oe),C=oe)},setFunc:function(oe,ge,ye){F===oe&&D===ge&&J===ye||(n.stencilFunc(oe,ge,ye),F=oe,D=ge,J=ye)},setOp:function(oe,ge,ye){G===oe&&V===ge&&ae===ye||(n.stencilOp(oe,ge,ye),G=oe,V=ge,ae=ye)},setLocked:function(oe){b=oe},setClear:function(oe){pe!==oe&&(n.clearStencil(oe),pe=oe)},reset:function(){b=!1,C=null,F=null,D=null,J=null,G=null,V=null,ae=null,pe=null}}},s=new WeakMap,o=new WeakMap,a={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,v=null,_=null,f=null,x=null,g=null,m=null,y=new Ue(0,0,0),M=0,S=!1,w=null,I=null,P=null,B=null,k=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,O=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=O>=1):W.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=O>=2);let q=null,Y={},j=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),ne=new $e().fromArray(j),re=new $e().fromArray(te);function ue(b,C,F,D){let J=new Uint8Array(4),G=n.createTexture();n.bindTexture(b,G),n.texParameteri(b,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(b,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let V=0;V<F;V++)b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?n.texImage3D(C,0,n.RGBA,1,1,D,0,n.RGBA,n.UNSIGNED_BYTE,J):n.texImage2D(C+V,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,J);return G}let $={};function ce(b){a[b]!==!0&&(n.enable(b),a[b]=!0)}function se(b){a[b]!==!1&&(n.disable(b),a[b]=!1)}$[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),ce(n.DEPTH_TEST),i.setFunc(Xs),T(!1),z(pc),ce(n.CULL_FACE),E(bi);let xe={[Dr]:n.FUNC_ADD,[Gu]:n.FUNC_SUBTRACT,[Vu]:n.FUNC_REVERSE_SUBTRACT};xe[Hu]=n.MIN,xe[Wu]=n.MAX;let Pe={[Xu]:n.ZERO,[ju]:n.ONE,[qu]:n.SRC_COLOR,[Zu]:n.SRC_ALPHA,[td]:n.SRC_ALPHA_SATURATE,[Qu]:n.DST_COLOR,[Ku]:n.DST_ALPHA,[Yu]:n.ONE_MINUS_SRC_COLOR,[Ju]:n.ONE_MINUS_SRC_ALPHA,[ed]:n.ONE_MINUS_DST_COLOR,[$u]:n.ONE_MINUS_DST_ALPHA,[nd]:n.CONSTANT_COLOR,[id]:n.ONE_MINUS_CONSTANT_COLOR,[rd]:n.CONSTANT_ALPHA,[sd]:n.ONE_MINUS_CONSTANT_ALPHA};function E(b,C,F,D,J,G,V,ae,pe,oe){if(b!==bi){if(d===!1&&(ce(n.BLEND),d=!0),b===zu)J=J||C,G=G||F,V=V||D,C===v&&J===x||(n.blendEquationSeparate(xe[C],xe[J]),v=C,x=J),F===_&&D===f&&G===g&&V===m||(n.blendFuncSeparate(Pe[F],Pe[D],Pe[G],Pe[V]),_=F,f=D,g=G,m=V),ae.equals(y)!==!1&&pe===M||(n.blendColor(ae.r,ae.g,ae.b,pe),y.copy(ae),M=pe),p=b,S=!1;else if(b!==p||oe!==S){if(v===Dr&&x===Dr||(n.blendEquation(n.FUNC_ADD),v=Dr,x=Dr),oe)switch(b){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mc:n.blendFunc(n.ONE,n.ONE);break;case gc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}_=null,f=null,g=null,m=null,y.set(0,0,0),M=0,p=b,S=oe}}else d===!0&&(se(n.BLEND),d=!1)}function T(b){w!==b&&(b?n.frontFace(n.CW):n.frontFace(n.CCW),w=b)}function z(b){b!==Ou?(ce(n.CULL_FACE),b!==I&&(b===pc?n.cullFace(n.BACK):b===Bu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),I=b}function U(b,C,F){b?(ce(n.POLYGON_OFFSET_FILL),B===C&&k===F||(n.polygonOffset(C,F),B=C,k=F)):se(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:ce,disable:se,bindFramebuffer:function(b,C){return l[b]!==C&&(n.bindFramebuffer(b,C),l[b]=C,b===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=C),b===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=C),!0)},drawBuffers:function(b,C){let F=h,D=!1;if(b){F=c.get(C),F===void 0&&(F=[],c.set(C,F));let J=b.textures;if(F.length!==J.length||F[0]!==n.COLOR_ATTACHMENT0){for(let G=0,V=J.length;G<V;G++)F[G]=n.COLOR_ATTACHMENT0+G;F.length=J.length,D=!0}}else F[0]!==n.BACK&&(F[0]=n.BACK,D=!0);D&&n.drawBuffers(F)},useProgram:function(b){return u!==b&&(n.useProgram(b),u=b,!0)},setBlending:E,setMaterial:function(b,C){b.side===On?se(n.CULL_FACE):ce(n.CULL_FACE);let F=b.side===rn;C&&(F=!F),T(F),b.blending===Ws&&b.transparent===!1?E(bi):E(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),i.setFunc(b.depthFunc),i.setTest(b.depthTest),i.setMask(b.depthWrite),t.setMask(b.colorWrite);let D=b.stencilWrite;r.setTest(D),D&&(r.setMask(b.stencilWriteMask),r.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),r.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),U(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:T,setCullFace:z,setLineWidth:function(b){b!==P&&(H&&n.lineWidth(b),P=b)},setPolygonOffset:U,setScissorTest:function(b){b?ce(n.SCISSOR_TEST):se(n.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=n.TEXTURE0+L-1),q!==b&&(n.activeTexture(b),q=b)},bindTexture:function(b,C,F){F===void 0&&(F=q===null?n.TEXTURE0+L-1:q);let D=Y[F];D===void 0&&(D={type:void 0,texture:void 0},Y[F]=D),D.type===b&&D.texture===C||(q!==F&&(n.activeTexture(F),q=F),n.bindTexture(b,C||$[b]),D.type=b,D.texture=C)},unbindTexture:function(){let b=Y[q];b!==void 0&&b.type!==void 0&&(n.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{n.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{n.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{n.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,C){let F=o.get(C);F===void 0&&(F=new WeakMap,o.set(C,F));let D=F.get(b);D===void 0&&(D=n.getUniformBlockIndex(C,b.name),F.set(b,D))},uniformBlockBinding:function(b,C){let F=o.get(C).get(b);s.get(C)!==F&&(n.uniformBlockBinding(C,F,b.__bindingPointIndex),s.set(C,F))},texStorage2D:function(){try{n.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{n.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{n.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{n.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){ne.equals(b)===!1&&(n.scissor(b.x,b.y,b.z,b.w),ne.copy(b))},viewport:function(b){re.equals(b)===!1&&(n.viewport(b.x,b.y,b.z,b.w),re.copy(b))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),a={},q=null,Y={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,v=null,_=null,f=null,x=null,g=null,m=null,y=new Ue(0,0,0),M=0,S=!1,w=null,I=null,P=null,B=null,k=null,ne.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function lg(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,T){return p?new OffscreenCanvas(E,T):_s("canvas")}function _(E,T,z){let U=1,b=Pe(E);if((b.width>z||b.height>z)&&(U=z/Math.max(b.width,b.height)),U<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let C=Math.floor(U*b.width),F=Math.floor(U*b.height);u===void 0&&(u=v(C,F));let D=T?v(C,F):u;return D.width=C,D.height=F,D.getContext("2d").drawImage(E,0,0,C,F),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+C+"x"+F+")."),D}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),E}return E}function f(E){return E.generateMipmaps}function x(E){n.generateMipmap(E)}function g(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function m(E,T,z,U,b=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let C=T;if(T===n.RED&&(z===n.FLOAT&&(C=n.R32F),z===n.HALF_FLOAT&&(C=n.R16F),z===n.UNSIGNED_BYTE&&(C=n.R8)),T===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(C=n.R8UI),z===n.UNSIGNED_SHORT&&(C=n.R16UI),z===n.UNSIGNED_INT&&(C=n.R32UI),z===n.BYTE&&(C=n.R8I),z===n.SHORT&&(C=n.R16I),z===n.INT&&(C=n.R32I)),T===n.RG&&(z===n.FLOAT&&(C=n.RG32F),z===n.HALF_FLOAT&&(C=n.RG16F),z===n.UNSIGNED_BYTE&&(C=n.RG8)),T===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(C=n.RG8UI),z===n.UNSIGNED_SHORT&&(C=n.RG16UI),z===n.UNSIGNED_INT&&(C=n.RG32UI),z===n.BYTE&&(C=n.RG8I),z===n.SHORT&&(C=n.RG16I),z===n.INT&&(C=n.RG32I)),T===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(C=n.RGB8UI),z===n.UNSIGNED_SHORT&&(C=n.RGB16UI),z===n.UNSIGNED_INT&&(C=n.RGB32UI),z===n.BYTE&&(C=n.RGB8I),z===n.SHORT&&(C=n.RGB16I),z===n.INT&&(C=n.RGB32I)),T===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(C=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(C=n.RGBA16UI),z===n.UNSIGNED_INT&&(C=n.RGBA32UI),z===n.BYTE&&(C=n.RGBA8I),z===n.SHORT&&(C=n.RGBA16I),z===n.INT&&(C=n.RGBA32I)),T===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(C=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(C=n.R11F_G11F_B10F)),T===n.RGBA){let F=b?gs:Xe.getTransfer(U);z===n.FLOAT&&(C=n.RGBA32F),z===n.HALF_FLOAT&&(C=n.RGBA16F),z===n.UNSIGNED_BYTE&&(C=F===Ze?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(C=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(C=n.RGB5_A1)}return C!==n.R16F&&C!==n.R32F&&C!==n.RG16F&&C!==n.RG32F&&C!==n.RGBA16F&&C!==n.RGBA32F||e.get("EXT_color_buffer_float"),C}function y(E,T){let z;return E?T===null||T===Zi||T===Or?z=n.DEPTH24_STENCIL8:T===Mn?z=n.DEPTH32F_STENCIL8:T===Nr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zi||T===Or?z=n.DEPTH_COMPONENT24:T===Mn?z=n.DEPTH_COMPONENT32F:T===Nr&&(z=n.DEPTH_COMPONENT16),z}function M(E,T){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==Dn&&E.minFilter!==Un?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function S(E){let T=E.target;T.removeEventListener("dispose",S),(function(z){let U=i.get(z);if(U.__webglInit===void 0)return;let b=z.source,C=d.get(b);if(C){let F=C[U.__cacheKey];F.usedTimes--,F.usedTimes===0&&I(z),Object.keys(C).length===0&&d.delete(b)}i.remove(z)})(T),T.isVideoTexture&&h.delete(T)}function w(E){let T=E.target;T.removeEventListener("dispose",w),(function(z){let U=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(U.__webglFramebuffer[C]))for(let F=0;F<U.__webglFramebuffer[C].length;F++)n.deleteFramebuffer(U.__webglFramebuffer[C][F]);else n.deleteFramebuffer(U.__webglFramebuffer[C]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[C])}else{if(Array.isArray(U.__webglFramebuffer))for(let C=0;C<U.__webglFramebuffer.length;C++)n.deleteFramebuffer(U.__webglFramebuffer[C]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let C=0;C<U.__webglColorRenderbuffer.length;C++)U.__webglColorRenderbuffer[C]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[C]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let b=z.textures;for(let C=0,F=b.length;C<F;C++){let D=i.get(b[C]);D.__webglTexture&&(n.deleteTexture(D.__webglTexture),o.memory.textures--),i.remove(b[C])}i.remove(z)})(T)}function I(E){let T=i.get(E);n.deleteTexture(T.__webglTexture);let z=E.source;delete d.get(z)[T.__cacheKey],o.memory.textures--}let P=0;function B(E,T){let z=i.get(E);if(E.isVideoTexture&&(function(U){let b=o.render.frame;h.get(U)!==b&&(h.set(U,b),U.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let U=E.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(U.complete!==!1)return void Y(z,E,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+T)}let k={[Va]:n.REPEAT,[Sr]:n.CLAMP_TO_EDGE,[Ha]:n.MIRRORED_REPEAT},L={[Dn]:n.NEAREST,[gd]:n.NEAREST_MIPMAP_NEAREST,[qs]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[Vo]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},H={[bd]:n.NEVER,[Rd]:n.ALWAYS,[Td]:n.LESS,[Qc]:n.LEQUAL,[wd]:n.EQUAL,[Cd]:n.GEQUAL,[Ed]:n.GREATER,[Ad]:n.NOTEQUAL};function O(E,T){if(T.type!==Mn||e.has("OES_texture_float_linear")!==!1||T.magFilter!==Un&&T.magFilter!==Vo&&T.magFilter!==qs&&T.magFilter!==Yi&&T.minFilter!==Un&&T.minFilter!==Vo&&T.minFilter!==qs&&T.minFilter!==Yi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,k[T.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,k[T.wrapT]),E!==n.TEXTURE_3D&&E!==n.TEXTURE_2D_ARRAY||n.texParameteri(E,n.TEXTURE_WRAP_R,k[T.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,L[T.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,L[T.minFilter]),T.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,H[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Dn||T.minFilter!==qs&&T.minFilter!==Yi||T.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function W(E,T){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",S));let U=T.source,b=d.get(U);b===void 0&&(b={},d.set(U,b));let C=(function(F){let D=[];return D.push(F.wrapS),D.push(F.wrapT),D.push(F.wrapR||0),D.push(F.magFilter),D.push(F.minFilter),D.push(F.anisotropy),D.push(F.internalFormat),D.push(F.format),D.push(F.type),D.push(F.generateMipmaps),D.push(F.premultiplyAlpha),D.push(F.flipY),D.push(F.unpackAlignment),D.push(F.colorSpace),D.join()})(T);if(C!==E.__cacheKey){b[C]===void 0&&(b[C]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),b[C].usedTimes++;let F=b[E.__cacheKey];F!==void 0&&(b[E.__cacheKey].usedTimes--,F.usedTimes===0&&I(T)),E.__cacheKey=C,E.__webglTexture=b[C].texture}return z}function q(E,T,z){return Math.floor(Math.floor(E/z)/T)}function Y(E,T,z){let U=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(U=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(U=n.TEXTURE_3D);let b=W(E,T),C=T.source;t.bindTexture(U,E.__webglTexture,n.TEXTURE0+z);let F=i.get(C);if(C.version!==F.__version||b===!0){t.activeTexture(n.TEXTURE0+z);let D=Xe.getPrimaries(Xe.workingColorSpace),J=T.colorSpace===Ji?null:Xe.getPrimaries(T.colorSpace),G=T.colorSpace===Ji||D===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let V=_(T.image,!1,r.maxTextureSize);V=xe(T,V);let ae=s.convert(T.format,T.colorSpace),pe=s.convert(T.type),oe,ge=m(T.internalFormat,ae,pe,T.colorSpace,T.isVideoTexture);O(U,T);let ye=T.mipmaps,Se=T.isVideoTexture!==!0,Ge=F.__version===void 0||b===!0,je=C.dataReady,qe=M(T,V);if(T.isDepthTexture)ge=y(T.format===Zs,T.type),Ge&&(Se?t.texStorage2D(n.TEXTURE_2D,1,ge,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,ge,V.width,V.height,0,ae,pe,null));else if(T.isDataTexture)if(ye.length>0){Se&&Ge&&t.texStorage2D(n.TEXTURE_2D,qe,ge,ye[0].width,ye[0].height);for(let fe=0,be=ye.length;fe<be;fe++)oe=ye[fe],Se?je&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,oe.width,oe.height,ae,pe,oe.data):t.texImage2D(n.TEXTURE_2D,fe,ge,oe.width,oe.height,0,ae,pe,oe.data);T.generateMipmaps=!1}else Se?(Ge&&t.texStorage2D(n.TEXTURE_2D,qe,ge,V.width,V.height),je&&(function(fe,be,ze,It){let _e=fe.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,ze,It,be.data);else{_e.sort((N,Tt)=>N.start-Tt.start);let Ye=0;for(let N=1;N<_e.length;N++){let Tt=_e[Ye],Pt=_e[N],at=Tt.start+Tt.count,Ii=q(Pt.start,be.width,4),Pi=q(Tt.start,be.width,4);Pt.start<=at+1&&Ii===Pi&&q(Pt.start+Pt.count-1,be.width,4)===Ii?Tt.count=Math.max(Tt.count,Pt.start+Pt.count-Tt.start):(++Ye,_e[Ye]=Pt)}_e.length=Ye+1;let Ve=n.getParameter(n.UNPACK_ROW_LENGTH),pn=n.getParameter(n.UNPACK_SKIP_PIXELS),Xn=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,be.width);for(let N=0,Tt=_e.length;N<Tt;N++){let Pt=_e[N],at=Math.floor(Pt.start/4),Ii=Math.ceil(Pt.count/4),Pi=at%be.width,$r=Math.floor(at/be.width),sa=Ii;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pi),n.pixelStorei(n.UNPACK_SKIP_ROWS,$r),t.texSubImage2D(n.TEXTURE_2D,0,Pi,$r,sa,1,ze,It,be.data)}fe.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ve),n.pixelStorei(n.UNPACK_SKIP_PIXELS,pn),n.pixelStorei(n.UNPACK_SKIP_ROWS,Xn)}})(T,V,ae,pe)):t.texImage2D(n.TEXTURE_2D,0,ge,V.width,V.height,0,ae,pe,V.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,ge,ye[0].width,ye[0].height,V.depth);for(let fe=0,be=ye.length;fe<be;fe++)if(oe=ye[fe],T.format!==Sn)if(ae!==null)if(Se){if(je)if(T.layerUpdates.size>0){let ze=sh(oe.width,oe.height,T.format,T.type);for(let It of T.layerUpdates){let _e=oe.data.subarray(It*ze/oe.data.BYTES_PER_ELEMENT,(It+1)*ze/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,It,oe.width,oe.height,1,ae,_e)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,oe.width,oe.height,V.depth,ae,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,ge,oe.width,oe.height,V.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?je&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,oe.width,oe.height,V.depth,ae,pe,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,ge,oe.width,oe.height,V.depth,0,ae,pe,oe.data)}else{Se&&Ge&&t.texStorage2D(n.TEXTURE_2D,qe,ge,ye[0].width,ye[0].height);for(let fe=0,be=ye.length;fe<be;fe++)oe=ye[fe],T.format!==Sn?ae!==null?Se?je&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,oe.width,oe.height,ae,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,ge,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?je&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,oe.width,oe.height,ae,pe,oe.data):t.texImage2D(n.TEXTURE_2D,fe,ge,oe.width,oe.height,0,ae,pe,oe.data)}else if(T.isDataArrayTexture)if(Se){if(Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,ge,V.width,V.height,V.depth),je)if(T.layerUpdates.size>0){let fe=sh(V.width,V.height,T.format,T.type);for(let be of T.layerUpdates){let ze=V.data.subarray(be*fe/V.data.BYTES_PER_ELEMENT,(be+1)*fe/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,V.width,V.height,1,ae,pe,ze)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ae,pe,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ge,V.width,V.height,V.depth,0,ae,pe,V.data);else if(T.isData3DTexture)Se?(Ge&&t.texStorage3D(n.TEXTURE_3D,qe,ge,V.width,V.height,V.depth),je&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ae,pe,V.data)):t.texImage3D(n.TEXTURE_3D,0,ge,V.width,V.height,V.depth,0,ae,pe,V.data);else if(T.isFramebufferTexture){if(Ge)if(Se)t.texStorage2D(n.TEXTURE_2D,qe,ge,V.width,V.height);else{let fe=V.width,be=V.height;for(let ze=0;ze<qe;ze++)t.texImage2D(n.TEXTURE_2D,ze,ge,fe,be,0,ae,pe,null),fe>>=1,be>>=1}}else if(ye.length>0){if(Se&&Ge){let fe=Pe(ye[0]);t.texStorage2D(n.TEXTURE_2D,qe,ge,fe.width,fe.height)}for(let fe=0,be=ye.length;fe<be;fe++)oe=ye[fe],Se?je&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ae,pe,oe):t.texImage2D(n.TEXTURE_2D,fe,ge,ae,pe,oe);T.generateMipmaps=!1}else if(Se){if(Ge){let fe=Pe(V);t.texStorage2D(n.TEXTURE_2D,qe,ge,fe.width,fe.height)}je&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,pe,V)}else t.texImage2D(n.TEXTURE_2D,0,ge,ae,pe,V);f(T)&&x(U),F.__version=C.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function j(E,T,z,U,b,C){let F=s.convert(z.format,z.colorSpace),D=s.convert(z.type),J=m(z.internalFormat,F,D,z.colorSpace),G=i.get(T),V=i.get(z);if(V.__renderTarget=T,!G.__hasExternalTextures){let ae=Math.max(1,T.width>>C),pe=Math.max(1,T.height>>C);b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?t.texImage3D(b,C,J,ae,pe,T.depth,0,F,D,null):t.texImage2D(b,C,J,ae,pe,0,F,D,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),se(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,U,b,V.__webglTexture,0,ce(T)):(b===n.TEXTURE_2D||b>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,U,b,V.__webglTexture,C),t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(E,T,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),T.depthBuffer){let U=T.depthTexture,b=U&&U.isDepthTexture?U.type:null,C=y(T.stencilBuffer,b),F=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=ce(T);se(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,D,C,T.width,T.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,D,C,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,C,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,E)}else{let U=T.textures;for(let b=0;b<U.length;b++){let C=U[b],F=s.convert(C.format,C.colorSpace),D=s.convert(C.type),J=m(C.internalFormat,F,D,C.colorSpace),G=ce(T);z&&se(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,G,J,T.width,T.height):se(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,G,J,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,J,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ne(E,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(T.depthTexture);z.__renderTarget=T,z.__webglTexture&&T.depthTexture.image.width===T.width&&T.depthTexture.image.height===T.height||(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let U=z.__webglTexture,b=ce(T);if(T.depthTexture.format===Ys)se(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,U,0,b):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,U,0);else{if(T.depthTexture.format!==Zs)throw new Error("Unknown depthTexture format");se(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,U,0,b):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,U,0)}}function re(E){let T=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let U=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),U){let b=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,U.removeEventListener("dispose",b)};U.addEventListener("dispose",b),T.__depthDisposeCallback=b}T.__boundDepthTexture=U}if(E.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let U=E.texture.mipmaps;U&&U.length>0?ne(T.__webglFramebuffer[0],E):ne(T.__webglFramebuffer,E)}else if(z){T.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[U]),T.__webglDepthbuffer[U]===void 0)T.__webglDepthbuffer[U]=n.createRenderbuffer(),te(T.__webglDepthbuffer[U],E,!1);else{let b=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=T.__webglDepthbuffer[U];n.bindRenderbuffer(n.RENDERBUFFER,C),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,C)}}else{let U=E.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),te(T.__webglDepthbuffer,E,!1);else{let b=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,C),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,C)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ue=[],$=[];function ce(E){return Math.min(r.maxSamples,E.samples)}function se(E){let T=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xe(E,T){let z=E.colorSpace,U=E.format,b=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Gi&&z!==Ji&&(Xe.getTransfer(z)===Ze?U===Sn&&b===Bn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function Pe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=P;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),P+=1,E},this.resetTextureUnits=function(){P=0},this.setTexture2D=B,this.setTexture2DArray=function(E,T){let z=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version?Y(z,E,T):t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+T)},this.setTexture3D=function(E,T){let z=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version?Y(z,E,T):t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+T)},this.setTextureCube=function(E,T){let z=i.get(E);E.version>0&&z.__version!==E.version?(function(U,b,C){if(b.image.length!==6)return;let F=W(U,b),D=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+C);let J=i.get(D);if(D.version!==J.__version||F===!0){t.activeTexture(n.TEXTURE0+C);let G=Xe.getPrimaries(Xe.workingColorSpace),V=b.colorSpace===Ji?null:Xe.getPrimaries(b.colorSpace),ae=b.colorSpace===Ji||G===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let pe=b.isCompressedTexture||b.image[0].isCompressedTexture,oe=b.image[0]&&b.image[0].isDataTexture,ge=[];for(let _e=0;_e<6;_e++)ge[_e]=pe||oe?oe?b.image[_e].image:b.image[_e]:_(b.image[_e],!0,r.maxCubemapSize),ge[_e]=xe(b,ge[_e]);let ye=ge[0],Se=s.convert(b.format,b.colorSpace),Ge=s.convert(b.type),je=m(b.internalFormat,Se,Ge,b.colorSpace),qe=b.isVideoTexture!==!0,fe=J.__version===void 0||F===!0,be=D.dataReady,ze,It=M(b,ye);if(O(n.TEXTURE_CUBE_MAP,b),pe){qe&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,It,je,ye.width,ye.height);for(let _e=0;_e<6;_e++){ze=ge[_e].mipmaps;for(let Ye=0;Ye<ze.length;Ye++){let Ve=ze[Ye];b.format!==Sn?Se!==null?qe?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,0,0,Ve.width,Ve.height,Se,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,je,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,0,0,Ve.width,Ve.height,Se,Ge,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,je,Ve.width,Ve.height,0,Se,Ge,Ve.data)}}}else{if(ze=b.mipmaps,qe&&fe){ze.length>0&&It++;let _e=Pe(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,It,je,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(oe){qe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ge[_e].width,ge[_e].height,Se,Ge,ge[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,je,ge[_e].width,ge[_e].height,0,Se,Ge,ge[_e].data);for(let Ye=0;Ye<ze.length;Ye++){let Ve=ze[Ye].image[_e].image;qe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,0,0,Ve.width,Ve.height,Se,Ge,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,je,Ve.width,Ve.height,0,Se,Ge,Ve.data)}}else{qe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Se,Ge,ge[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,je,Se,Ge,ge[_e]);for(let Ye=0;Ye<ze.length;Ye++){let Ve=ze[Ye];qe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,0,0,Se,Ge,Ve.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,je,Se,Ge,Ve.image[_e])}}}f(b)&&x(n.TEXTURE_CUBE_MAP),J.__version=D.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version})(z,E,T):t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+T)},this.rebindTextures=function(E,T,z){let U=i.get(E);T!==void 0&&j(U.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&re(E)},this.setupRenderTarget=function(E){let T=E.texture,z=i.get(E),U=i.get(T);E.addEventListener("dispose",w);let b=E.textures,C=E.isWebGLCubeRenderTarget===!0,F=b.length>1;if(F||(U.__webglTexture===void 0&&(U.__webglTexture=n.createTexture()),U.__version=T.version,o.memory.textures++),C){z.__webglFramebuffer=[];for(let D=0;D<6;D++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[D]=[];for(let J=0;J<T.mipmaps.length;J++)z.__webglFramebuffer[D][J]=n.createFramebuffer()}else z.__webglFramebuffer[D]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let D=0;D<T.mipmaps.length;D++)z.__webglFramebuffer[D]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(F)for(let D=0,J=b.length;D<J;D++){let G=i.get(b[D]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&se(E)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let D=0;D<b.length;D++){let J=b[D];z.__webglColorRenderbuffer[D]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[D]);let G=s.convert(J.format,J.colorSpace),V=s.convert(J.type),ae=m(J.internalFormat,G,V,J.colorSpace,E.isXRRenderTarget===!0),pe=ce(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,ae,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.RENDERBUFFER,z.__webglColorRenderbuffer[D])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),te(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(C){t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture),O(n.TEXTURE_CUBE_MAP,T);for(let D=0;D<6;D++)if(T.mipmaps&&T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)j(z.__webglFramebuffer[D][J],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,J);else j(z.__webglFramebuffer[D],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);f(T)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(F){for(let D=0,J=b.length;D<J;D++){let G=b[D],V=i.get(G),ae=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ae=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,V.__webglTexture),O(ae,G),j(z.__webglFramebuffer,E,G,n.COLOR_ATTACHMENT0+D,ae,0),f(G)&&x(ae)}t.unbindTexture()}else{let D=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(D=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,U.__webglTexture),O(D,T),T.mipmaps&&T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)j(z.__webglFramebuffer[J],E,T,n.COLOR_ATTACHMENT0,D,J);else j(z.__webglFramebuffer,E,T,n.COLOR_ATTACHMENT0,D,0);f(T)&&x(D),t.unbindTexture()}E.depthBuffer&&re(E)},this.updateRenderTargetMipmap=function(E){let T=E.textures;for(let z=0,U=T.length;z<U;z++){let b=T[z];if(f(b)){let C=g(E),F=i.get(b).__webglTexture;t.bindTexture(C,F),x(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(se(E)===!1){let T=E.textures,z=E.width,U=E.height,b=n.COLOR_BUFFER_BIT,C=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=i.get(E),D=T.length>1;if(D)for(let G=0;G<T.length;G++)t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer);let J=E.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let G=0;G<T.length;G++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(b|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(b|=n.STENCIL_BUFFER_BIT)),D){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,F.__webglColorRenderbuffer[G]);let V=i.get(T[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,V,0)}n.blitFramebuffer(0,0,z,U,0,0,z,U,b,n.NEAREST),l===!0&&(ue.length=0,$.length=0,ue.push(n.COLOR_ATTACHMENT0+G),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ue.push(C),$.push(C),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),D)for(let G=0;G<T.length;G++){t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,F.__webglColorRenderbuffer[G]);let V=i.get(T[G]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,V,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let T=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=j,this.useMultisampledRTT=se}function cg(n,e){return{convert:function(t,i=Ji){let r,s=Xe.getTransfer(i);if(t===Bn)return n.UNSIGNED_BYTE;if(t===Wo)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Xo)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Mc)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Sc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===xc)return n.BYTE;if(t===yc)return n.SHORT;if(t===Nr)return n.UNSIGNED_SHORT;if(t===Ho)return n.INT;if(t===Zi)return n.UNSIGNED_INT;if(t===Mn)return n.FLOAT;if(t===Fr)return n.HALF_FLOAT;if(t===vd)return n.ALPHA;if(t===_d)return n.RGB;if(t===Sn)return n.RGBA;if(t===Ys)return n.DEPTH_COMPONENT;if(t===Zs)return n.DEPTH_STENCIL;if(t===jo)return n.RED;if(t===qo)return n.RED_INTEGER;if(t===xd)return n.RG;if(t===bc)return n.RG_INTEGER;if(t===Tc)return n.RGBA_INTEGER;if(t===Yo||t===Zo||t===Jo||t===Ko)if(s===Ze){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===wc||t===Ec||t===Ac||t===Cc){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Rc||t===Ic||t===Pc){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Rc||t===Ic)return s===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Pc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Lc||t===Dc||t===Uc||t===Nc||t===Fc||t===Oc||t===Bc||t===kc||t===zc||t===Gc||t===Vc||t===Hc||t===Wc||t===Xc){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Lc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Dc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Uc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Nc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Fc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Oc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Bc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===kc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===zc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Gc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Vc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Hc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Wc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Xc)return s===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===jc||t===qc||t===Yc){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===jc)return s===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Zc||t===Jc||t===Kc||t===$c){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Or?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var _h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Rs(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends ni{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,v=null,_=typeof XRWebGLBinding<"u",f=new _h,x={},g=t.getContextAttributes(),m=null,y=null,M=[],S=[],w=new le,I=null,P=new Vt;P.viewport=new $e;let B=new Vt;B.viewport=new $e;let k=[P,B],L=new Lo,H=null,O=null;function W($){let ce=S.indexOf($.inputSource);if(ce===-1)return;let se=M[ce];se!==void 0&&(se.update($.inputSource,$.frame,c||o),se.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",Y);for(let $=0;$<M.length;$++){let ce=S[$];ce!==null&&(S[$]=null,M[$].disconnect(ce))}H=null,O=null,f.reset();for(let $ in x)delete x[$];e.setRenderTarget(m),p=null,d=null,u=null,r=null,y=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}function Y($){for(let ce=0;ce<$.removed.length;ce++){let se=$.removed[ce],xe=S.indexOf(se);xe>=0&&(S[xe]=null,M[xe].disconnect(se))}for(let ce=0;ce<$.added.length;ce++){let se=$.added[ce],xe=S.indexOf(se);if(xe===-1){for(let E=0;E<M.length;E++){if(E>=S.length){S.push(se),xe=E;break}if(S[E]===null){S[E]=se,xe=E;break}}if(xe===-1)break}let Pe=M[xe];Pe&&Pe.connect(se)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ce=M[$];return ce===void 0&&(ce=new Er,M[$]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function($){let ce=M[$];return ce===void 0&&(ce=new Er,M[$]=ce),ce.getGripSpace()},this.getHand=function($){let ce=M[$];return ce===void 0&&(ce=new Er,M[$]=ce),ce.getHandSpace()},this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",q),r.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,se=null,xe=null;g.depth&&(xe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=g.stencil?Zs:Ys,se=g.stencil?Or:Zi);let Pe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Nn(d.textureWidth,d.textureHeight,{format:Sn,type:Bn,depthTexture:new Cs(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ce={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Nn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ue.setContext(r),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let j=new R,te=new R;function ne($,ce){ce===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ce.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ce=$.near,se=$.far;f.texture!==null&&(f.depthNear>0&&(ce=f.depthNear),f.depthFar>0&&(se=f.depthFar)),L.near=B.near=P.near=ce,L.far=B.far=P.far=se,H===L.near&&O===L.far||(r.updateRenderState({depthNear:L.near,depthFar:L.far}),H=L.near,O=L.far),L.layers.mask=6|$.layers.mask,P.layers.mask=3&L.layers.mask,B.layers.mask=5&L.layers.mask;let xe=$.parent,Pe=L.cameras;ne(L,xe);for(let E=0;E<Pe.length;E++)ne(Pe[E],xe);Pe.length===2?(function(E,T,z){j.setFromMatrixPosition(T.matrixWorld),te.setFromMatrixPosition(z.matrixWorld);let U=j.distanceTo(te),b=T.projectionMatrix.elements,C=z.projectionMatrix.elements,F=b[14]/(b[10]-1),D=b[14]/(b[10]+1),J=(b[9]+1)/b[5],G=(b[9]-1)/b[5],V=(b[8]-1)/b[0],ae=(C[8]+1)/C[0],pe=F*V,oe=F*ae,ge=U/(-V+ae),ye=ge*-V;if(T.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(ye),E.translateZ(ge),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),b[10]===-1)E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let Se=F+ge,Ge=D+ge,je=pe-ye,qe=oe+(U-ye),fe=J*D/Ge*Se,be=G*D/Ge*Se;E.projectionMatrix.makePerspective(je,qe,fe,be,Se,Ge),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(L,P,B):L.projectionMatrix.copy(P.projectionMatrix),(function(E,T,z){z===null?E.matrix.copy(T.matrixWorld):(E.matrix.copy(z.matrixWorld),E.matrix.invert(),E.matrix.multiply(T.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*Xa*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})($,L,xe)},this.getCamera=function(){return L},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function($){return x[$]};let re=null,ue=new op;ue.setAnimationLoop(function($,ce){if(h=ce.getViewerPose(c||o),v=ce,h!==null){let se=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let xe=!1;se.length!==L.cameras.length&&(L.cameras.length=0,xe=!0);for(let E=0;E<se.length;E++){let T=se[E],z=null;if(p!==null)z=p.getViewport(T);else{let b=u.getViewSubImage(d,T);z=b.viewport,E===0&&(e.setRenderTargetTextures(y,b.colorTexture,b.depthStencilTexture),e.setRenderTarget(y))}let U=k[E];U===void 0&&(U=new Vt,U.layers.enable(E),U.viewport=new $e,k[E]=U),U.matrix.fromArray(T.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(T.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(z.x,z.y,z.width,z.height),E===0&&(L.matrix.copy(U.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),xe===!0&&L.cameras.push(U)}let Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let E=u.getDepthInformation(se[0]);E&&E.isValid&&E.texture&&f.init(E,r.renderState)}if(Pe&&Pe.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let E=0;E<se.length;E++){let T=se[E].camera;if(T){let z=x[T];z||(z=new Rs,x[T]=z);let U=u.getCameraImage(T);z.sourceTexture=U}}}}for(let se=0;se<M.length;se++){let xe=S[se],Pe=M[se];xe!==null&&Pe!==void 0&&Pe.update(xe,ce,c||o)}re&&re($,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),v=null}),this.setAnimationLoop=function($){re=$},this.dispose=function(){}}},Qi=new Xt,hg=new Re;function ug(n,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===rn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===rn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let o=e.get(s),a=o.envMap,l=o.envMapRotation;a&&(r.envMap.value=a,Qi.copy(l),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),r.envMapRotation.value.setFromMatrix4(hg.makeRotationFromEuler(Qi)),r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,nh(n)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,o,a,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===rn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,o,a):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function dg(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,v){let _=u.value,f=d+"_"+p;if(v[f]===void 0)return v[f]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let x=v[f];if(typeof _=="number"||typeof _=="boolean"){if(x!==_)return v[f]=_,!0}else if(x.equals(_)===!1)return x.copy(_),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=o.indexOf(d.__bindingPointIndex);o.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(f){let x=f.uniforms,g=0,m=16;for(let M=0,S=x.length;M<S;M++){let w=Array.isArray(x[M])?x[M]:[x[M]];for(let I=0,P=w.length;I<P;I++){let B=w[I],k=Array.isArray(B.value)?B.value:[B.value];for(let L=0,H=k.length;L<H;L++){let O=c(k[L]),W=g%m,q=W%O.boundary,Y=W+q;g+=q,Y!==0&&m-Y<O.storage&&(g+=m-Y),B.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=g,g+=O.storage}}}let y=g%m;y>0&&(g+=m-y),f.__size=g,f.__cache={}})(u),p=(function(f){let x=(function(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=x;let g=n.createBuffer(),m=f.__size,y=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,m,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,g),g})(u),r[u.id]=p,u.addEventListener("dispose",h));let v=d.program;i.updateUBOMapping(u,v);let _=e.render.frame;s[u.id]!==_&&((function(f){let x=r[f.id],g=f.uniforms,m=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let y=0,M=g.length;y<M;y++){let S=Array.isArray(g[y])?g[y]:[g[y]];for(let w=0,I=S.length;w<I;w++){let P=S[w];if(l(P,y,w,m)===!0){let B=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],L=0;for(let H=0;H<k.length;H++){let O=k[H],W=c(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,B+L,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,L),L+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),s[u.id]=_)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);o=[],r={},s={}}}}var nl=class{constructor(e={}){let{canvas:t=Id(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=new Uint32Array(4),_=new Int32Array(4),f=null,x=null,g=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Qt;let S=0,w=0,I=null,P=-1,B=null,k=new $e,L=new $e,H=null,O=new Ue(0),W=0,q=t.width,Y=t.height,j=1,te=null,ne=null,re=new $e(0,0,q,Y),ue=new $e(0,0,q,Y),$=!1,ce=new Mi,se=!1,xe=!1,Pe=new Re,E=new R,T=new $e,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},U=!1;function b(){return I===null?j:1}let C,F,D,J,G,V,ae,pe,oe,ge,ye,Se,Ge,je,qe,fe,be,ze,It,_e,Ye,Ve,pn,Xn,N=i;function Tt(A,X){return t.getContext(A,X)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ii,!1),t.addEventListener("webglcontextrestored",Pi,!1),t.addEventListener("webglcontextcreationerror",$r,!1),N===null){let X="webgl2";if(N=Tt(X,A),N===null)throw Tt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function Pt(){C=new Yf(N),C.init(),Ve=new cg(N,C),F=new Hf(N,C,e,Ve),D=new og(N,C),F.reversedDepthBuffer&&d&&D.buffers.depth.setReversed(!0),J=new Kf(N),G=new Km,V=new lg(N,C,D,G,F,Ve,J),ae=new Xf(y),pe=new qf(y),oe=new Bf(N),pn=new Gf(N,oe),ge=new Zf(N,oe,J,pn),ye=new Qf(N,ge,oe,J),It=new $f(N,F,V),fe=new Wf(G),Se=new Jm(y,ae,pe,C,F,pn,fe),Ge=new ug(y,G),je=new Qm,qe=new rg(C),ze=new zf(y,ae,pe,D,ye,p,l),be=new sg(y,ye,F),Xn=new dg(N,J,F,D),_e=new Vf(N,C,J),Ye=new Jf(N,C,J),J.programs=Se.programs,y.capabilities=F,y.extensions=C,y.properties=G,y.renderLists=je,y.shadowMap=be,y.state=D,y.info=J}Pt();let at=new xh(y,N);function Ii(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Pi(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=J.autoReset,X=be.enabled,K=be.autoUpdate,ee=be.needsUpdate,Z=be.type;Pt(),J.autoReset=A,be.enabled=X,be.autoUpdate=K,be.needsUpdate=ee,be.type=Z}function $r(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function sa(A){let X=A.target;X.removeEventListener("dispose",sa),(function(K){(function(ee){let Z=G.get(ee).programs;Z!==void 0&&(Z.forEach(function(ie){Se.releaseProgram(ie)}),ee.isShaderMaterial&&Se.releaseShaderCache(ee))})(K),G.remove(K)})(X)}function vl(A,X,K){A.transparent===!0&&A.side===On&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,oa(A,X,K),A.side=Lr,A.needsUpdate=!0,oa(A,X,K),A.side=On):oa(A,X,K)}this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=C.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=C.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(q,Y,!1))},this.getSize=function(A){return A.set(q,Y)},this.setSize=function(A,X,K=!0){at.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(q=A,Y=X,t.width=Math.floor(A*j),t.height=Math.floor(X*j),K===!0&&(t.style.width=A+"px",t.style.height=X+"px"),this.setViewport(0,0,A,X))},this.getDrawingBufferSize=function(A){return A.set(q*j,Y*j).floor()},this.setDrawingBufferSize=function(A,X,K){q=A,Y=X,j=K,t.width=Math.floor(A*K),t.height=Math.floor(X*K),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(k)},this.getViewport=function(A){return A.copy(re)},this.setViewport=function(A,X,K,ee){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,X,K,ee),D.viewport(k.copy(re).multiplyScalar(j).round())},this.getScissor=function(A){return A.copy(ue)},this.setScissor=function(A,X,K,ee){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,X,K,ee),D.scissor(L.copy(ue).multiplyScalar(j).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(A){D.setScissorTest($=A)},this.setOpaqueSort=function(A){te=A},this.setTransparentSort=function(A){ne=A},this.getClearColor=function(A){return A.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,K=!0){let ee=0;if(A){let Z=!1;if(I!==null){let ie=I.texture.format;Z=ie===Tc||ie===bc||ie===qo}if(Z){let ie=I.texture.type,me=ie===Bn||ie===Zi||ie===Nr||ie===Or||ie===Wo||ie===Xo,ve=ze.getClearColor(),Me=ze.getClearAlpha(),Ee=ve.r,Ce=ve.g,Ae=ve.b;me?(v[0]=Ee,v[1]=Ce,v[2]=Ae,v[3]=Me,N.clearBufferuiv(N.COLOR,0,v)):(_[0]=Ee,_[1]=Ce,_[2]=Ae,_[3]=Me,N.clearBufferiv(N.COLOR,0,_))}else ee|=N.COLOR_BUFFER_BIT}X&&(ee|=N.DEPTH_BUFFER_BIT),K&&(ee|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ii,!1),t.removeEventListener("webglcontextrestored",Pi,!1),t.removeEventListener("webglcontextcreationerror",$r,!1),ze.dispose(),je.dispose(),qe.dispose(),G.dispose(),ae.dispose(),pe.dispose(),ye.dispose(),pn.dispose(),Xn.dispose(),Se.dispose(),at.dispose(),at.removeEventListener("sessionstart",Nh),at.removeEventListener("sessionend",Fh),Li.stop()},this.renderBufferDirect=function(A,X,K,ee,Z,ie){X===null&&(X=z);let me=Z.isMesh&&Z.matrixWorld.determinant()<0,ve=(function(He,ot,At,Be,Le){ot.isScene!==!0&&(ot=z),V.resetTextureUnits();let fn=ot.fog,yl=Be.isMeshStandardMaterial?ot.environment:null,la=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Gi,ci=(Be.isMeshStandardMaterial?pe:ae).get(Be.envMap||yl),An=Be.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,ar=!!At.attributes.tangent&&(!!Be.normalMap||Be.anisotropy>0),jn=!!At.morphAttributes.position,Ml=!!At.morphAttributes.normal,or=!!At.morphAttributes.color,Vh=si;Be.toneMapped&&(I!==null&&I.isXRRenderTarget!==!0||(Vh=y.toneMapping));let Hh=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,Vp=Hh!==void 0?Hh.length:0,We=G.get(Be),Hp=x.state.lights;if(se===!0&&(xe===!0||He!==B)){let on=He===B&&Be.id===P;fe.setState(Be,He,on)}let mn=!1;Be.version===We.__version?We.needsLights&&We.lightsStateVersion!==Hp.state.version||We.outputColorSpace!==la||Le.isBatchedMesh&&We.batching===!1?mn=!0:Le.isBatchedMesh||We.batching!==!0?Le.isBatchedMesh&&We.batchingColor===!0&&Le.colorTexture===null||Le.isBatchedMesh&&We.batchingColor===!1&&Le.colorTexture!==null||Le.isInstancedMesh&&We.instancing===!1?mn=!0:Le.isInstancedMesh||We.instancing!==!0?Le.isSkinnedMesh&&We.skinning===!1?mn=!0:Le.isSkinnedMesh||We.skinning!==!0?Le.isInstancedMesh&&We.instancingColor===!0&&Le.instanceColor===null||Le.isInstancedMesh&&We.instancingColor===!1&&Le.instanceColor!==null||Le.isInstancedMesh&&We.instancingMorph===!0&&Le.morphTexture===null||Le.isInstancedMesh&&We.instancingMorph===!1&&Le.morphTexture!==null||We.envMap!==ci||Be.fog===!0&&We.fog!==fn?mn=!0:We.numClippingPlanes===void 0||We.numClippingPlanes===fe.numPlanes&&We.numIntersection===fe.numIntersection?(We.vertexAlphas!==An||We.vertexTangents!==ar||We.morphTargets!==jn||We.morphNormals!==Ml||We.morphColors!==or||We.toneMapping!==Vh||We.morphTargetsCount!==Vp)&&(mn=!0):mn=!0:mn=!0:mn=!0:mn=!0:(mn=!0,We.__version=Be.version);let Di=We.currentProgram;mn===!0&&(Di=oa(Be,ot,Le));let Wh=!1,Qr=!1,Sl=!1,mt=Di.getUniforms(),hi=We.uniforms;if(D.useProgram(Di.program)&&(Wh=!0,Qr=!0,Sl=!0),Be.id!==P&&(P=Be.id,Qr=!0),Wh||B!==He){D.buffers.depth.getReversed()&&He.reversedDepth!==!0&&(He._reversedDepth=!0,He.updateProjectionMatrix()),mt.setValue(N,"projectionMatrix",He.projectionMatrix),mt.setValue(N,"viewMatrix",He.matrixWorldInverse);let on=mt.map.cameraPosition;on!==void 0&&on.setValue(N,E.setFromMatrixPosition(He.matrixWorld)),F.logarithmicDepthBuffer&&mt.setValue(N,"logDepthBufFC",2/(Math.log(He.far+1)/Math.LN2)),(Be.isMeshPhongMaterial||Be.isMeshToonMaterial||Be.isMeshLambertMaterial||Be.isMeshBasicMaterial||Be.isMeshStandardMaterial||Be.isShaderMaterial)&&mt.setValue(N,"isOrthographic",He.isOrthographicCamera===!0),B!==He&&(B=He,Qr=!0,Sl=!0)}if(Le.isSkinnedMesh){mt.setOptional(N,Le,"bindMatrix"),mt.setOptional(N,Le,"bindMatrixInverse");let on=Le.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),mt.setValue(N,"boneTexture",on.boneTexture,V))}Le.isBatchedMesh&&(mt.setOptional(N,Le,"batchingTexture"),mt.setValue(N,"batchingTexture",Le._matricesTexture,V),mt.setOptional(N,Le,"batchingIdTexture"),mt.setValue(N,"batchingIdTexture",Le._indirectTexture,V),mt.setOptional(N,Le,"batchingColorTexture"),Le._colorsTexture!==null&&mt.setValue(N,"batchingColorTexture",Le._colorsTexture,V));let bl=At.morphAttributes;bl.position===void 0&&bl.normal===void 0&&bl.color===void 0||It.update(Le,At,Di),(Qr||We.receiveShadow!==Le.receiveShadow)&&(We.receiveShadow=Le.receiveShadow,mt.setValue(N,"receiveShadow",Le.receiveShadow)),Be.isMeshGouraudMaterial&&Be.envMap!==null&&(hi.envMap.value=ci,hi.flipEnvMap.value=ci.isCubeTexture&&ci.isRenderTargetTexture===!1?-1:1),Be.isMeshStandardMaterial&&Be.envMap===null&&ot.environment!==null&&(hi.envMapIntensity.value=ot.environmentIntensity),Qr&&(mt.setValue(N,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&(gn=Sl,(Cn=hi).ambientLightColor.needsUpdate=gn,Cn.lightProbe.needsUpdate=gn,Cn.directionalLights.needsUpdate=gn,Cn.directionalLightShadows.needsUpdate=gn,Cn.pointLights.needsUpdate=gn,Cn.pointLightShadows.needsUpdate=gn,Cn.spotLights.needsUpdate=gn,Cn.spotLightShadows.needsUpdate=gn,Cn.rectAreaLights.needsUpdate=gn,Cn.hemisphereLights.needsUpdate=gn),fn&&Be.fog===!0&&Ge.refreshFogUniforms(hi,fn),Ge.refreshMaterialUniforms(hi,Be,j,Y,x.state.transmissionRenderTarget[He.id]),zr.upload(N,zh(We),hi,V));var Cn,gn;if(Be.isShaderMaterial&&Be.uniformsNeedUpdate===!0&&(zr.upload(N,zh(We),hi,V),Be.uniformsNeedUpdate=!1),Be.isSpriteMaterial&&mt.setValue(N,"center",Le.center),mt.setValue(N,"modelViewMatrix",Le.modelViewMatrix),mt.setValue(N,"normalMatrix",Le.normalMatrix),mt.setValue(N,"modelMatrix",Le.matrixWorld),Be.isShaderMaterial||Be.isRawShaderMaterial){let on=Be.uniformsGroups;for(let Tl=0,Wp=on.length;Tl<Wp;Tl++){let Xh=on[Tl];Xn.update(Xh,Di),Xn.bind(Xh,Di)}}return Di})(A,X,K,ee,Z);D.setMaterial(ee,me);let Me=K.index,Ee=1;if(ee.wireframe===!0){if(Me=ge.getWireframeAttribute(K),Me===void 0)return;Ee=2}let Ce=K.drawRange,Ae=K.attributes.position,Oe=Ce.start*Ee,it=(Ce.start+Ce.count)*Ee;ie!==null&&(Oe=Math.max(Oe,ie.start*Ee),it=Math.min(it,(ie.start+ie.count)*Ee)),Me!==null?(Oe=Math.max(Oe,0),it=Math.min(it,Me.count)):Ae!=null&&(Oe=Math.max(Oe,0),it=Math.min(it,Ae.count));let ht=it-Oe;if(ht<0||ht===1/0)return;let ft;pn.setup(Z,ee,ve,K,Me);let rt=_e;if(Me!==null&&(ft=oe.get(Me),rt=Ye,rt.setIndex(ft)),Z.isMesh)ee.wireframe===!0?(D.setLineWidth(ee.wireframeLinewidth*b()),rt.setMode(N.LINES)):rt.setMode(N.TRIANGLES);else if(Z.isLine){let He=ee.linewidth;He===void 0&&(He=1),D.setLineWidth(He*b()),Z.isLineSegments?rt.setMode(N.LINES):Z.isLineLoop?rt.setMode(N.LINE_LOOP):rt.setMode(N.LINE_STRIP)}else Z.isPoints?rt.setMode(N.POINTS):Z.isSprite&&rt.setMode(N.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(C.get("WEBGL_multi_draw"))rt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let He=Z._multiDrawStarts,ot=Z._multiDrawCounts,At=Z._multiDrawCount,Be=Me?oe.get(Me).bytesPerElement:1,Le=G.get(ee).currentProgram.getUniforms();for(let fn=0;fn<At;fn++)Le.setValue(N,"_gl_DrawID",fn),rt.render(He[fn]/Be,ot[fn])}else if(Z.isInstancedMesh)rt.renderInstances(Oe,ht,Z.count);else if(K.isInstancedBufferGeometry){let He=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ot=Math.min(K.instanceCount,He);rt.renderInstances(Oe,ht,ot)}else rt.render(Oe,ht)},this.compile=function(A,X,K=null){K===null&&(K=A),x=qe.get(K),x.init(X),m.push(x),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),A!==K&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),x.setupLights();let ee=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ie=Z.material;if(ie)if(Array.isArray(ie))for(let me=0;me<ie.length;me++){let ve=ie[me];vl(ve,K,Z),ee.add(ve)}else vl(ie,K,Z),ee.add(ie)}),x=m.pop(),ee},this.compileAsync=function(A,X,K=null){let ee=this.compile(A,X,K);return new Promise(Z=>{function ie(){ee.forEach(function(me){G.get(me).currentProgram.isReady()&&ee.delete(me)}),ee.size!==0?setTimeout(ie,10):Z(A)}C.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let _l=null;function Nh(){Li.stop()}function Fh(){Li.start()}let Li=new op;function xl(A,X,K,ee){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)x.pushLight(A),A.castShadow&&x.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ce.intersectsSprite(A)){ee&&T.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pe);let ie=ye.update(A),me=A.material;me.visible&&f.push(A,ie,me,K,T.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ce.intersectsObject(A))){let ie=ye.update(A),me=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),T.copy(A.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),T.copy(ie.boundingSphere.center)),T.applyMatrix4(A.matrixWorld).applyMatrix4(Pe)),Array.isArray(me)){let ve=ie.groups;for(let Me=0,Ee=ve.length;Me<Ee;Me++){let Ce=ve[Me],Ae=me[Ce.materialIndex];Ae&&Ae.visible&&f.push(A,ie,Ae,K,T.z,Ce)}}else me.visible&&f.push(A,ie,me,K,T.z,null)}}let Z=A.children;for(let ie=0,me=Z.length;ie<me;ie++)xl(Z[ie],X,K,ee)}function Oh(A,X,K,ee){let Z=A.opaque,ie=A.transmissive,me=A.transparent;x.setupLightsView(K),se===!0&&fe.setGlobalState(y.clippingPlanes,K),ee&&D.viewport(k.copy(ee)),Z.length>0&&aa(Z,X,K),ie.length>0&&aa(ie,X,K),me.length>0&&aa(me,X,K),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function Bh(A,X,K,ee){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ee.id]===void 0&&(x.state.transmissionRenderTarget[ee.id]=new Nn(1,1,{generateMipmaps:!0,type:C.has("EXT_color_buffer_half_float")||C.has("EXT_color_buffer_float")?Fr:Bn,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let Z=x.state.transmissionRenderTarget[ee.id],ie=ee.viewport||k;Z.setSize(ie.z*y.transmissionResolutionScale,ie.w*y.transmissionResolutionScale);let me=y.getRenderTarget(),ve=y.getActiveCubeFace(),Me=y.getActiveMipmapLevel();y.setRenderTarget(Z),y.getClearColor(O),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),U&&ze.render(K);let Ee=y.toneMapping;y.toneMapping=si;let Ce=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),x.setupLightsView(ee),se===!0&&fe.setGlobalState(y.clippingPlanes,ee),aa(A,K,ee),V.updateMultisampleRenderTarget(Z),V.updateRenderTargetMipmap(Z),C.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Oe=0,it=X.length;Oe<it;Oe++){let ht=X[Oe],ft=ht.object,rt=ht.geometry,He=ht.material,ot=ht.group;if(He.side===On&&ft.layers.test(ee.layers)){let At=He.side;He.side=rn,He.needsUpdate=!0,kh(ft,K,ee,rt,He,ot),He.side=At,He.needsUpdate=!0,Ae=!0}}Ae===!0&&(V.updateMultisampleRenderTarget(Z),V.updateRenderTargetMipmap(Z))}y.setRenderTarget(me,ve,Me),y.setClearColor(O,W),Ce!==void 0&&(ee.viewport=Ce),y.toneMapping=Ee}function aa(A,X,K){let ee=X.isScene===!0?X.overrideMaterial:null;for(let Z=0,ie=A.length;Z<ie;Z++){let me=A[Z],ve=me.object,Me=me.geometry,Ee=me.group,Ce=me.material;Ce.allowOverride===!0&&ee!==null&&(Ce=ee),ve.layers.test(K.layers)&&kh(ve,X,K,Me,Ce,Ee)}}function kh(A,X,K,ee,Z,ie){A.onBeforeRender(y,X,K,ee,Z,ie),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(y,X,K,ee,A,ie),Z.transparent===!0&&Z.side===On&&Z.forceSinglePass===!1?(Z.side=rn,Z.needsUpdate=!0,y.renderBufferDirect(K,X,ee,Z,A,ie),Z.side=Lr,Z.needsUpdate=!0,y.renderBufferDirect(K,X,ee,Z,A,ie),Z.side=On):y.renderBufferDirect(K,X,ee,Z,A,ie),A.onAfterRender(y,X,K,ee,Z,ie)}function oa(A,X,K){X.isScene!==!0&&(X=z);let ee=G.get(A),Z=x.state.lights,ie=x.state.shadowsArray,me=Z.state.version,ve=Se.getParameters(A,Z.state,ie,X,K),Me=Se.getProgramCacheKey(ve),Ee=ee.programs;ee.environment=A.isMeshStandardMaterial?X.environment:null,ee.fog=X.fog,ee.envMap=(A.isMeshStandardMaterial?pe:ae).get(A.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Ee===void 0&&(A.addEventListener("dispose",sa),Ee=new Map,ee.programs=Ee);let Ce=Ee.get(Me);if(Ce!==void 0){if(ee.currentProgram===Ce&&ee.lightsStateVersion===me)return Gh(A,ve),Ce}else ve.uniforms=Se.getUniforms(A),A.onBeforeCompile(ve,y),Ce=Se.acquireProgram(ve,Me),Ee.set(Me,Ce),ee.uniforms=ve.uniforms;let Ae=ee.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Ae.clippingPlanes=fe.uniform),Gh(A,ve),ee.needsLights=(function(Oe){return Oe.isMeshLambertMaterial||Oe.isMeshToonMaterial||Oe.isMeshPhongMaterial||Oe.isMeshStandardMaterial||Oe.isShadowMaterial||Oe.isShaderMaterial&&Oe.lights===!0})(A),ee.lightsStateVersion=me,ee.needsLights&&(Ae.ambientLightColor.value=Z.state.ambient,Ae.lightProbe.value=Z.state.probe,Ae.directionalLights.value=Z.state.directional,Ae.directionalLightShadows.value=Z.state.directionalShadow,Ae.spotLights.value=Z.state.spot,Ae.spotLightShadows.value=Z.state.spotShadow,Ae.rectAreaLights.value=Z.state.rectArea,Ae.ltc_1.value=Z.state.rectAreaLTC1,Ae.ltc_2.value=Z.state.rectAreaLTC2,Ae.pointLights.value=Z.state.point,Ae.pointLightShadows.value=Z.state.pointShadow,Ae.hemisphereLights.value=Z.state.hemi,Ae.directionalShadowMap.value=Z.state.directionalShadowMap,Ae.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ae.spotShadowMap.value=Z.state.spotShadowMap,Ae.spotLightMatrix.value=Z.state.spotLightMatrix,Ae.spotLightMap.value=Z.state.spotLightMap,Ae.pointShadowMap.value=Z.state.pointShadowMap,Ae.pointShadowMatrix.value=Z.state.pointShadowMatrix),ee.currentProgram=Ce,ee.uniformsList=null,Ce}function zh(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=zr.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Gh(A,X){let K=G.get(A);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.batchingColor=X.batchingColor,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.instancingMorph=X.instancingMorph,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}Li.setAnimationLoop(function(A){_l&&_l(A)}),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(A){_l=A,at.setAnimationLoop(A),A===null?Li.stop():Li.start()},at.addEventListener("sessionstart",Nh),at.addEventListener("sessionend",Fh),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(X),X=at.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,X,I),x=qe.get(A,m.length),x.init(X),m.push(x),Pe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ce.setFromProjectionMatrix(Pe,ti,X.reversedDepth),xe=this.localClippingEnabled,se=fe.init(this.clippingPlanes,xe),f=je.get(A,g.length),f.init(),g.push(f),at.enabled===!0&&at.isPresenting===!0){let ie=y.xr.getDepthSensingMesh();ie!==null&&xl(ie,X,-1/0,y.sortObjects)}xl(A,X,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(te,ne),U=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,U&&ze.addToRenderList(f,A),this.info.render.frame++,se===!0&&fe.beginShadows();let K=x.state.shadowsArray;be.render(K,A,X),se===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=f.opaque,Z=f.transmissive;if(x.setupLights(),X.isArrayCamera){let ie=X.cameras;if(Z.length>0)for(let me=0,ve=ie.length;me<ve;me++)Bh(ee,Z,A,ie[me]);U&&ze.render(A);for(let me=0,ve=ie.length;me<ve;me++){let Me=ie[me];Oh(f,A,Me,Me.viewport)}}else Z.length>0&&Bh(ee,Z,A,X),U&&ze.render(A),Oh(f,A,X);I!==null&&w===0&&(V.updateMultisampleRenderTarget(I),V.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(y,A,X),pn.resetDefaultState(),P=-1,B=null,m.pop(),m.length>0?(x=m[m.length-1],se===!0&&fe.setGlobalState(y.clippingPlanes,x.state.camera)):x=null,g.pop(),f=g.length>0?g[g.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,X,K){let ee=G.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),G.get(A.texture).__webglTexture=X,G.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:K,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){let K=G.get(A);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0};let kp=N.createFramebuffer();this.setRenderTarget=function(A,X=0,K=0){I=A,S=X,w=K;let ee=!0,Z=null,ie=!1,me=!1;if(A){let ve=G.get(A);if(ve.__useDefaultFramebuffer!==void 0)D.bindFramebuffer(N.FRAMEBUFFER,null),ee=!1;else if(ve.__webglFramebuffer===void 0)V.setupRenderTarget(A);else if(ve.__hasExternalTextures)V.rebindTextures(A,G.get(A.texture).__webglTexture,G.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ce=A.depthTexture;if(ve.__boundDepthTexture!==Ce){if(Ce!==null&&G.has(Ce)&&(A.width!==Ce.image.width||A.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(A)}}let Me=A.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(me=!0);let Ee=G.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Z=Array.isArray(Ee[X])?Ee[X][K]:Ee[X],ie=!0):Z=A.samples>0&&V.useMultisampledRTT(A)===!1?G.get(A).__webglMultisampledFramebuffer:Array.isArray(Ee)?Ee[K]:Ee,k.copy(A.viewport),L.copy(A.scissor),H=A.scissorTest}else k.copy(re).multiplyScalar(j).floor(),L.copy(ue).multiplyScalar(j).floor(),H=$;if(K!==0&&(Z=kp),D.bindFramebuffer(N.FRAMEBUFFER,Z)&&ee&&D.drawBuffers(A,Z),D.viewport(k),D.scissor(L),D.setScissorTest(H),ie){let ve=G.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve.__webglTexture,K)}else if(me){let ve=X;for(let Me=0;Me<A.textures.length;Me++){let Ee=G.get(A.textures[Me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Me,Ee.__webglTexture,K,ve)}}else if(A!==null&&K!==0){let ve=G.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ve.__webglTexture,K)}P=-1},this.readRenderTargetPixels=function(A,X,K,ee,Z,ie,me,ve=0){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=G.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me){D.bindFramebuffer(N.FRAMEBUFFER,Me);try{let Ee=A.textures[ve],Ce=Ee.format,Ae=Ee.type;if(!F.textureFormatReadable(Ce))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(Ae))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");X>=0&&X<=A.width-ee&&K>=0&&K<=A.height-Z&&(A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ve),N.readPixels(X,K,ee,Z,Ve.convert(Ce),Ve.convert(Ae),ie))}finally{let Ee=I!==null?G.get(I).__webglFramebuffer:null;D.bindFramebuffer(N.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(A,X,K,ee,Z,ie,me,ve=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=G.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me){if(X>=0&&X<=A.width-ee&&K>=0&&K<=A.height-Z){D.bindFramebuffer(N.FRAMEBUFFER,Me);let Ee=A.textures[ve],Ce=Ee.format,Ae=Ee.type;if(!F.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Oe),N.bufferData(N.PIXEL_PACK_BUFFER,ie.byteLength,N.STREAM_READ),A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ve),N.readPixels(X,K,ee,Z,Ve.convert(Ce),Ve.convert(Ae),0);let it=I!==null?G.get(I).__webglFramebuffer:null;D.bindFramebuffer(N.FRAMEBUFFER,it);let ht=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Pd(N,ht,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Oe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ie),N.deleteBuffer(Oe),N.deleteSync(ht),ie}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,X=null,K=0){let ee=Math.pow(2,-K),Z=Math.floor(A.image.width*ee),ie=Math.floor(A.image.height*ee),me=X!==null?X.x:0,ve=X!==null?X.y:0;V.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,me,ve,Z,ie),D.unbindTexture()};let zp=N.createFramebuffer(),Gp=N.createFramebuffer();this.copyTextureToTexture=function(A,X,K=null,ee=null,Z=0,ie=null){let me,ve,Me,Ee,Ce,Ae,Oe,it,ht;ie===null&&(Z!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=Z,Z=0):ie=0);let ft=A.isCompressedTexture?A.mipmaps[ie]:A.image;if(K!==null)me=K.max.x-K.min.x,ve=K.max.y-K.min.y,Me=K.isBox3?K.max.z-K.min.z:1,Ee=K.min.x,Ce=K.min.y,Ae=K.isBox3?K.min.z:0;else{let An=Math.pow(2,-Z);me=Math.floor(ft.width*An),ve=Math.floor(ft.height*An),Me=A.isDataArrayTexture?ft.depth:A.isData3DTexture?Math.floor(ft.depth*An):1,Ee=0,Ce=0,Ae=0}ee!==null?(Oe=ee.x,it=ee.y,ht=ee.z):(Oe=0,it=0,ht=0);let rt=Ve.convert(X.format),He=Ve.convert(X.type),ot;X.isData3DTexture?(V.setTexture3D(X,0),ot=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(V.setTexture2DArray(X,0),ot=N.TEXTURE_2D_ARRAY):(V.setTexture2D(X,0),ot=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);let At=N.getParameter(N.UNPACK_ROW_LENGTH),Be=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Le=N.getParameter(N.UNPACK_SKIP_PIXELS),fn=N.getParameter(N.UNPACK_SKIP_ROWS),yl=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ft.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ee),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ce),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ae);let la=A.isDataArrayTexture||A.isData3DTexture,ci=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let An=G.get(A),ar=G.get(X),jn=G.get(An.__renderTarget),Ml=G.get(ar.__renderTarget);D.bindFramebuffer(N.READ_FRAMEBUFFER,jn.__webglFramebuffer),D.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let or=0;or<Me;or++)la&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,G.get(A).__webglTexture,Z,Ae+or),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,G.get(X).__webglTexture,ie,ht+or)),N.blitFramebuffer(Ee,Ce,me,ve,Oe,it,me,ve,N.DEPTH_BUFFER_BIT,N.NEAREST);D.bindFramebuffer(N.READ_FRAMEBUFFER,null),D.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||G.has(A)){let An=G.get(A),ar=G.get(X);D.bindFramebuffer(N.READ_FRAMEBUFFER,zp),D.bindFramebuffer(N.DRAW_FRAMEBUFFER,Gp);for(let jn=0;jn<Me;jn++)la?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,An.__webglTexture,Z,Ae+jn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,An.__webglTexture,Z),ci?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ar.__webglTexture,ie,ht+jn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ar.__webglTexture,ie),Z!==0?N.blitFramebuffer(Ee,Ce,me,ve,Oe,it,me,ve,N.COLOR_BUFFER_BIT,N.NEAREST):ci?N.copyTexSubImage3D(ot,ie,Oe,it,ht+jn,Ee,Ce,me,ve):N.copyTexSubImage2D(ot,ie,Oe,it,Ee,Ce,me,ve);D.bindFramebuffer(N.READ_FRAMEBUFFER,null),D.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ci?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(ot,ie,Oe,it,ht,me,ve,Me,rt,He,ft.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(ot,ie,Oe,it,ht,me,ve,Me,rt,ft.data):N.texSubImage3D(ot,ie,Oe,it,ht,me,ve,Me,rt,He,ft):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ie,Oe,it,me,ve,rt,He,ft.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ie,Oe,it,ft.width,ft.height,rt,ft.data):N.texSubImage2D(N.TEXTURE_2D,ie,Oe,it,me,ve,rt,He,ft);N.pixelStorei(N.UNPACK_ROW_LENGTH,At),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Be),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Le),N.pixelStorei(N.UNPACK_SKIP_ROWS,fn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,yl),ie===0&&X.generateMipmaps&&N.generateMipmap(ot),D.unbindTexture()},this.initRenderTarget=function(A){G.get(A).__webglFramebuffer===void 0&&V.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?V.setTextureCube(A,0):A.isData3DTexture?V.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?V.setTexture2DArray(A,0):V.setTexture2D(A,0),D.unbindTexture()},this.resetState=function(){S=0,w=0,I=null,D.reset(),pn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var{PI:Mh,sin:Vr,cos:rl}=Math,Bt="#352336",jt="#764126",bn="#be6634",xt="#ffebbb",pt="#ffc350",fg="#44906c",sl=[["#c63037","#902836","#295b59"],["#087d83","#1c5262","#ce5731"],["#e89328","#ac4022","#386067"],["#6c5eae","#453761","#a44543"],["#417c35","#204e44","#cb633c"],["#b1396b","#70254e","#256b67"]],mg=["#eda474","#ffcc95","#975330","#c37b54","#f1b17a","#96503d"],Sh=["#432842","#983924","#3b242b","#371f27","#7c3d29","#282030"],gg=new Ue("#fff6e9"),vg=["dog","duck","pigeon","moth","bee","owl","goat"],dp=new Map,ai,bh,Ti=3;function _g(){let n=new Map,e=new Map,t;function i(_,f,x,g,m,y,M,S,w,I=0,P=0,B=0){n.has(_)||n.set(_,f());let k=new Re().compose(new R(g,m,y),new tn().setFromEuler(new Xt(I,P,B,"ZXY")),new R(M,S,w));e.has(_)||e.set(_,[]),e.get(_).push([t.clone().multiply(k),new Ue(x)])}let r=(_,f,x,g,m,y,M,...S)=>i("cube",()=>new ii,M,_,f,x,g,m,y,...S),s=(_,f,x,g,m,y,M,...S)=>i("egg",()=>new Wi(.5,14,10),M,_,f,x,g,m,y,...S),o=(_,f,x,g,m)=>i("dot",()=>new Wi(.5,8,6),m,_,f,x,g,g,g),a=(_,f,x,g,m,y,M,...S)=>i("barrel",()=>new ri(.5,.5,1,18),M,_,f,x,g,m,y,...S),l=(_,f,x,g,m,y,M,...S)=>i("taper",()=>new ri(.31,.5,1,16),M,_,f,x,g,m,y,...S),c=(_,f,x,g,m)=>i("ring",()=>new Ir(.427,.073,7,28),m,_,f,x,g,g,g),h=(_,f,x,g)=>i("vault",()=>new ri(.5,.5,1,32,1,!0,-.1,Math.PI+.2),g,_,53,0,2*x,f,2*x,0,0,Math.PI/2),u=0,d=0,p=0;function v(_,f,x,g,m,y){u+f>680&&(u=0,d+=p+2,p=0);let M=u,S=d;dp.set(_,{x:M,y:S,w:f,h:x,base:g}),t=new Re().makeRotationFromEuler(new Xt(y,m,0)),t.setPosition(M+f/2,-S-g,0),p=Math.max(x,p),u+=f+2}for(let _=0;_<sl.length;_++){let[f,x,g]=sl[_];v("cart"+_,152,150,122,-.51,.36),r(0,18,0,107,9,66,Bt),r(0,22,0,109,4,66,bn),r(0,38,0,97,33,57,jt);for(let m=-4;m<=4;m++)r(m*10,39,28.8,9.6,31,1.5,g);for(let m of[-1,1]){r(m*47,38,29,4,32,4,pt);for(let y=-2;y<=2;y++)r(m*49,48,y*10,1,47,9.6,bn);a(m*48.8,53,0,63,2,63,bn,0,0,Math.PI/2);for(let y=0;y<24;y++){let M=Math.PI*(y+.5)/24;r(m*54,53+32*Vr(M),32*rl(M),5,4.7,7.6,x,-M)}a(m*50,51,0,31,2,31,Bt,0,0,Math.PI/2),r(m*50,38,0,2,27,31,Bt),r(m*51,39,0,2,28,24,x),a(m*51,51,0,24,2,24,x,0,0,Math.PI/2),a(m*52.3,53,0,17,2,17,pt,0,0,Math.PI/2),a(m*53.4,53,0,13,2,13,xt,0,0,Math.PI/2),o(m*53,34,8,4,pt);for(let y of[-1,1]){let M=m*33,S=34*y;for(let w=0;w<Math.PI;w+=Math.PI/5)r(M,15,S,27,2.6,3,"#b07738",0,0,w);c(M,15,S,31,Bt),c(M,15,S+y*1.5,26,jt),c(M,15,S+y*2,21,bn),a(M,15,S+y*3,9,6,9,pt,Math.PI/2),o(M,15,S+y*6,5,jt)}}for(let m of[-20,20])r(m,40,30,30,20,3,Bt),r(m,40,32,26,17,1,pt),r(m,41.8,33,23,13,1,"#fff69e"),r(m,40,34,2,19,1,jt),r(m,40,34,26,2,1,jt),r(m,29,33,31,3,7,bn);r(0,24,32,105,2,3,pt),h(0,110,34,x);for(let m=-4;m<=4;m++){let y=_===2?m%2===0?f:x:_===3?Math.abs(m)===2?xt:m%2?x:f:_===4?Math.abs(m)===1?xt:f:_===5?Math.abs(m)===3?x:m%2?pt:f:m%2===0?f:xt;h(m*12,12,35,y),s(m*12,51.5,34,12,11,5,y),m%2===0&&o(m*12,48,36,2.6,pt),(_===2||_===4)&&h(m*12-5,1.2,35.25,_===2?pt:x)}if(_===3||_===4||_===5)for(let m of _===4?[-42,0,42]:_===5?[-25,0,25]:[-42,-12,12,42])for(let y of[.55,1.12,1.69]){let M=53+Vr(y)*35.25,S=rl(y)*35.25;if(_===3)r(m,M,S,4.8,4.8,.56,pt,-y,0,Mh/4);else if(_===4){for(let w=0;w<4;w++){let I=y+Vr(w*Mh/2)*.09;o(m+3.2*rl(w*Mh/2),53+35*Vr(I),35*rl(I),4.7,xt)}o(m,M,S,4.7,pt)}else o(m,M,S,5,xt)}if(_===0)for(let m of[-48,-24,0,24,48])h(m,1.35,35.19,pt);for(let m of[-54,-31,31,54])h(m,m===54||m===-54?4:2,36,m===54||m===-54?x:jt);for(let m of[-54,54])h(m,1,36.6,pt);a(-32,92,-7,9,22,9,Bt),a(-32,99,-7,12,3,12,bn),l(-32,104,-7,17,6,17,x),o(-32,108,-7,5,pt),r(-45,44,34,3,13,4,Bt),a(-45,36,35,9,11,9,"#fff789"),l(-45,43,35,14,5,14,jt),a(-45,30,35,11,3,11,Bt),r(3,28,35,22,7,8,bn);for(let m=0;m<6;m++)s(m*4-7,33,36,5,9,6,fg,0,0,Vr(m)*.7),o(m*4-7,35+Vr(m*2)*2,39,4,m%2?xt:"#f2664f");r(53,20,0,12,3,34,bn),r(58,15,0,11,3,33,jt)}for(let _=0;_<sl.length;_++)for(let f=0;f<4;f++){let[x,g,m]=sl[_],y=mg[_];v("keeper"+_+f,68,88,75,.26,.19),r(0,25,-12,25,30,11,jt),a(0,41,-13,10,27,10,xt,0,0,Math.PI/2);for(let S of[-1,1]){f!==3&&(a(6*S,11,0,9,17,8,Bt),s(6*S,4,2,11,9,16,jt),a(6*S,9,0,10,3,9,bn));let w=S===-1&&f<3?f:0,I=[13,20,19][w],P=[22,30,40][w],B=S*[.35,1.5,2.42][w];s(S*I,P,2,11,23,12,g,0,0,B),o(S*[16,29,26][w],[13,29,47][w],4,10,y)}l(0,24,0,30,26,27,x),l(0,14,0,31,4,27,xt),r(-3,25,12,3,23,2,jt,0,0,-.72),r(6,21,11,12,10,6,bn),o(6,21,15,3,pt),s(0,36,3,30,11,28,xt);let M=48+f%3*.9;s(0,M+2,-2,37,33,33,Sh[_]),s(0,M,4,33,29,28,y);for(let S of[-1,1])s(S*7,M+1,16,4.1,6,3,Bt),o(S*7+.4,M+2.5,17.4,1.35,xt),s(S*11,M-3,14.5,5,3,2,"#df7652"),s(S*14,M+5,9,7,15,8,Sh[_],0,0,S*.3);s(0,M-4,17,4,2.2,2,jt),s(-5,M+10,12,20,8,10,Sh[_],0,0,.25),_%2?(a(0,M+11,0,46,4,46,pt,-.16,0,.06),l(0,M+17,0,34,11,34,"#f8c766",-.17,0,.06),a(0,M+14,0,34,3,34,g,-.16,0,.06)):(s(1,M+14,-2,44,18,40,m,-.2,0,.16),s(0,M+10,8,38,6,28,g,-.18),o(3,M+23,-4,6,pt)),o(-14,M+15,12,7,xt),o(-14,M+15,15,4,pt)}for(let _ of vg)for(let f of[0,1,-1]){let x=_==="duck",g=x||_==="pigeon",m=_==="bee"||_==="moth",y={dog:"#c16b31",duck:"#ffd63e",pigeon:"#7798b1",goat:xt,owl:jt,bee:pt,moth:"#ffc4c8"}[_];v(_+(f===0?"":f>0?"A":"B"),62,60,50,-.25,.2),s(-4,13,0,27,22,27,y);for(let M of[-1,1]){let S=M*f,w=S>0?4:0;m?s(M*(16+f*2),22-f*4,-7,17,30,7,_==="bee"?"#cdf7ed":xt,0,0,-M*(.65+f*.45)):s(M*6+S*3,3+w,3+S*3,8,6,12,g?"#df7930":Bt,0,0,S*.27),_==="dog"&&s(-5+M*9+3*S,7+w,7,7,9,9,xt,0,0,S*.3),_==="goat"&&l(M*9+1,38,1,7,13,7,pt,0,0,-M*.4),(g||_==="owl")&&s(-4+M*(12+f*3),16+f*3,-1,9,15,17,x?xt:_==="owl"?bn:"#335461",-.4,0,M*(-.3+f*.72))}_==="bee"&&a(-4,13,0,28,6,28,Bt),_==="dog"&&s(-19-f*2,16-f*2,-5,7,21,9,xt,0,0,.66+.41*f),s(2,24,6,30,26,26,y);for(let M of[-1,1])(_==="dog"||_==="goat")&&s(2+M*14,26+f*2,5,10,19,10,jt,0,0,M*(.34+f*.24)),_==="owl"&&s(2+M*7,26,15,15,17,7,xt),s(2+M*6,26,18,4,6,4,Bt),o(2+M*6,27,19.5,1.4,xt),m&&o(2+M*6,37,3,5,Bt);g||_==="owl"?s(2,21,20,11,6,8,"#ee7821"):(s(2,20,18,13,9,8,xt),s(2,22,22,6,4,4,Bt)),m||(s(0,13,6,26,6,22,"#c64230"),o(3,12,16,5,pt))}return{w:680,h:d+p,batches:e,geos:n}}function xg(n,e){let t=n.canvas.width,i=n.canvas.height,r=n.createImageData(t,i),s=new Float32Array(t*i);s.fill(-1/0);let o=new Ie,a=new R(-.4,.7,.56).normalize(),l=new R,c=new R,h=[],u=[];for(let[d,p]of e.batches){let v=e.geos.get(d),_=v.attributes,f=v.index.array;for(let[x,g]of p){let m=g.clone().convertLinearToSRGB();o.getNormalMatrix(x);for(let y=0;y<_.position.count;y++)l.fromBufferAttribute(_.position,y).applyMatrix4(x),c.fromBufferAttribute(_.normal,y).applyNormalMatrix(o),h[3*y]=l.x*Ti,h[3*y+1]=-l.y*Ti,h[3*y+2]=l.z,u[y]=173+18*c.y+86*Math.max(0,c.dot(a));for(let y=0;y<f.length;y+=3){let M=f[y],S=f[y+1],w=f[y+2],I=h[3*M],P=h[3*M+1],B=h[3*S]-I,k=h[3*S+1]-P,L=h[3*w]-I,H=h[3*w+1]-P,O=B*H-L*k;if(O>-.001)continue;let W=Math.max(0,Math.ceil(I+Math.min(0,B,L))),q=Math.min(t-1,I+Math.max(0,B,L)),Y=Math.max(0,Math.ceil(P+Math.min(0,k,H))),j=Math.min(i-1,P+Math.max(0,k,H));for(let te=Y;te<=j;te++)for(let ne=W;ne<=q;ne++){let re=((ne-I)*H-(te-P)*L)/O,ue=((te-P)*B-(ne-I)*k)/O,$=1-re-ue;if(re<-1e-4||ue<-1e-4||$<-1e-4)continue;let ce=te*t+ne,se=$*h[3*M+2]+re*h[3*S+2]+ue*h[3*w+2];if(se<=s[ce])continue;let xe=$*u[M]+re*u[S]+ue*u[w];s[ce]=se,r.data[ce*4]=m.r*xe,r.data[ce*4+1]=m.g*xe,r.data[ce*4+2]=m.b*xe,r.data[ce*4+3]=255}}}}n.putImageData(r,0,0)}function pp(){let n=_g(),{w:e,h:t,batches:i,geos:r}=n;ai=document.createElement("canvas"),ai.width=e*Ti,ai.height=t*Ti;let s=ai.getContext("2d"),o=document.createElement("canvas"),a=new ws,l=new zs({color:gg}),c;try{let h=o.getContext("webgl2",{antialias:!0,alpha:!0});if(!h)throw new Error("WebGL unavailable");c=new nl({canvas:o,context:h,alpha:!0,antialias:!0}),c.setSize(ai.width,ai.height,!1);let u=new ji(0,e,0,-t,1,1200);u.position.z=550,a.add(new Hs("#fffbf6","#e7bbca",1.8));let d=new Pr("#fff4d5",2.4);d.position.set(-.55,.75,.65),a.add(d);let p=new Pr("#ffd495",1.25);p.position.set(.5,.7,-.4),a.add(p);for(let[v,_]of i){let f=new As(r.get(v),l,_.length);_.forEach(([x,g],m)=>{f.setMatrixAt(m,x),f.setColorAt(m,g)}),f.frustumCulled=!1,a.add(f)}if(c.render(a,u),h.isContextLost())throw new Error("WebGL interrupted");s.drawImage(o,0,0),bh="three"}catch{xg(s,n),bh="canvas"}finally{for(let h of a.children)h.isInstancedMesh&&h.dispose();for(let h of r.values())h.dispose();l.dispose(),c?.dispose(),c?.forceContextLoss()}}function Th(){return ai||pp(),bh}function Tn(n,e,t,i,r=1){ai||pp();let s=dp.get(e);s&&n.drawImage(ai,s.x*Ti,s.y*Ti,s.w*Ti,s.h*Ti,t-s.w*r/2,i-s.base*r,s.w*r,s.h*r)}function al(n,e){return(e===1?.691:.5)+Math.sin(n*8.6-.8)*(e>40?.024:.063)}function ol(n){return n===1?.19:n>65?.061:n>32?.095:.147}function wi(n,e,t,i,r){return(t===3?.887+.039*Math.sin(e*10)+(r>0?.28:0):al(e,i)+r*ol(i)/2)*n+Math.sin(e*47+r)*3}var Hr=5,tr=(n,e,t)=>Math.min(t,Math.max(e,n));function wn(n,e){return n.y+n.sway*Math.sin(n.phase+e*n.freq)}function fp(n,e,t,i,r,s,o){let a=o*.14+10,l=s<0?0:e,c=s<0?e:0;for(let h=0;h<15;h++){let u=(l+c)*.5,d=wn(n,u)+Hr,p=1/0;for(let v of[-.05,0,.05])p=Math.min(p,s*(u-wi(e,(d+o*v)/t,i,r,s)));p>=a?l=u:c=u}return l}function mp(n,e,t,i=1){let r=t.length,s=e>n;if(!r)return[];let o=r>32,a=i===1,l=Math.min(s?9:11,Math.ceil(Math.sqrt(r*(s?.61:1.23))),r);a&&r>2&&l%2===1&&l<(s?9:11)&&l++,(r===3||r===4)&&(l=2);let c=Math.ceil(r/l),h=e*.696/c,u=Math.floor(h*Math.max(.76,Math.min(.965,80/h))),d=o?21:Math.min(42,Math.floor(u*.235)),p=[],v=0;for(let _=0;_<c;_++){let f=Math.ceil((r-v)/(c-_)),x=e*.192+(_+.5)*h,g=Math.min((u-d-3)/.78,r===1?596:430),m=x-d*.48+.33*Math.min(g,n*.78/f),y=al(m/e,r),M=f===1?1:tr(Math.round(f*y),1,f-1),S=[];for(let L=0;L<f;L++){let H=.016,O=.984,W=L,q=f,Y=0;if(a){let $=ol(r)/2;L<M?(q=M,O=y-$,Y=-1):(q=f-M,W-=M,H=y+$,Y=1)}else i===3?(O=wi(n,m/e,3,r,-1)/n,Y=-1):i===2&&(H+=_%2?.072:0,O-=_%2?0:.072);let j=(O-H)*n/q,te=t[v++].n,ne=Math.floor(j*(o?.966:.9)),re=H*n+(W+.5)*j+(j-ne)*(Y===-1&&q===1?-.39:.37*Math.cos(te*4.3+i)),ue=Y===-1?W===q-1:Y===1&&W===0;S.push({n:te,x:re,w:ne,h:u,label:d,dense:o,road:_,lane:_,side:Y,pier:ue})}let w=Math.floor(Math.min(g,...S.map(L=>L.w*(o?.79:.81)))),I={y:x-d*.48+w*57/194,sway:Math.min((h-u)*.42,w*.085),phase:_*2.85+i*1.35,freq:Math.min(8/n,.36/w)},P=Math.max(22,w*.16),B=a||i===3?fp(I,n,e,i,r,-1,w):n-P,k=a?fp(I,n,e,i,r,1,w):P;for(let L of S)L.body=w,L.street=I,L.y=wn(I,L.x+w*54/194)-w*57/194+d*.48,L.left=L.side===1?k:P,L.right=L.side===-1?B:n-P,p.push(L)}return p}function $s(n,e){let t=tr(e,n.left,n.right);return{x:t-n.x-54*n.body/194,y:wn(n.street,t)-n.y+n.label*.48-57*n.body/194}}function gp(n,e,t,i,r,s,o){let a=tr(t.x+54*t.body/194,t.left,t.right),l=tr(s/o,0,1),c=Math.min(1,l/.36,(1-l)/.36),h=c*c*(3-2*c),u=Math.min(t.w*1.45,Math.max(t.body*1.35,n*.18)),d=t.x-t.body*.57;if((r==="row"||r==="fish")&&t.side){let f=t.side===1?t.left:t.right;d=t.pier?f:a+tr((f-a)*.52,-u,u)}else r==="trail"?d=a+(t.n%2?1:-1)*u:r==="plant"||r==="fish"?d=a+t.w*.52:r==="forage"&&(d=a-t.w*.85);r!=="row"&&r!=="fish"&&Math.abs(a-tr(d,t.left,t.right))<t.body*.3&&(d=a+(a-d));let p=tr(d,t.left,t.right),v=p-a;return{...$s(t,a+v*h),walk:c<1&&Math.abs(v)>1,heading:(v>=0?1:-1)*(l>.64?-1:1),distance:Math.abs(v)*(l>.64?2-h:h),tx:p,ty:wn(t.street,p),progress:h}}var{PI:Xr,sin:we,cos:kt,min:sn,max:jr,abs:bt,floor:nr}=Math,Gn=Xr*2,Rt="#382638",De="#713c2c",qt="#b36532",Vn="#e5aa57",zt="#ffe4a6",st="#fff5c9",yp=[null,{land:["#65855c","#adbc64","#bed077","#618c5a"],beach:"#dbb36a",dirt:"#edc987",lake:["#407b7a","#6cbdb1","#94d8bb"],deep:"#285f53"},{land:["#587748","#b5bc55","#d5c568","#779242"],beach:"#c18f4e",dirt:"#f1cb86",lake:["#7c974c","#b8b753","#b9c757"],deep:"#566a36"},{land:["#a87058","#e3aa53","#eab974","#ad7455"],beach:"#b7704b",dirt:"#fed789",lake:["#716482","#d38986","#f9b786"],deep:"#894644"},{land:["#193d4c","#426b69","#557264","#193547"],beach:"#5b5661",dirt:"#ab8163",lake:["#252e59","#375882","#567e8b"],deep:"#182e41"}],Ct=[["#154b44","#336443","#68903b","#9fb83e","#c7de69"],["#65392c","#b7592c","#e48826","#ffbc3d","#ffdb73"],["#6f2d36","#a83b2c","#d25721","#f5732a","#ffb14c"],["#204736","#347442","#85a526","#b7ce3f","#f1ed81"],["#17243c","#1b3842","#275c54","#398565","#87a358"]];function vp(n){let e=n|0;return()=>((e=Math.imul(e,1664525)+1013904223|0)>>>0)/4294967296}function Q(n,e,t,i,r,s,o=0){n.beginPath(),n.ellipse(e,t,i,r,o,0,Gn),n.fillStyle=s,n.fill()}function he(n,e,t,i,r,s){n.fillStyle=s,n.fillRect(e,t,i,r)}function ct(n,e,...t){n.beginPath(),n.moveTo(t[0],t[1]);for(let i=2;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fillStyle=e,n.fill()}function Qe(n,e,t,...i){n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(i[0],i[1]);for(let r=2;r<i.length;r+=2)n.lineTo(i[r],i[r+1]);n.strokeStyle=e,n.lineWidth=t,n.stroke()}function wh(n,e,t,i){let r=n.createLinearGradient(0,e,0,e+t);return i.forEach((s,o)=>r.addColorStop(o/(i.length-1),s)),r}function an(n,e,t,i,r){let s=n.createRadialGradient(e,t,0,e,t,i);s.addColorStop(0,r),s.addColorStop(1,r.slice(0,7)+"00"),he(n,e-i,t-i,i*2,i*2,s)}function dn(n,e,t,i,r){Q(n,e+3,t,i,r,"#28213924"),Q(n,e,t,i*.79,r*.75,"#24162225"),Q(n,e,t,i*.51,r*.58,"#31142543")}function dt(n,e,t,i=1){n.save(),n.translate(e,t),n.scale(i,i)}function Mp(n,e,t,i,r,s){dt(n,e,t,i),dn(n,1,0,39,7);for(let a of[-26,22])he(n,a,-12,4,14,De),he(n,a,-11,1,11,Vn);let o=["#b6372d","#196666","#c54b2a"][r%3];he(n,-34,-18,68,14,o);for(let a=0;a<7;a++)he(n,10*a-34,-18,5,14,"#fff6d680"),he(n,10*a-34,-9,5,4,zt);he(n,-34,-14,68,4,"#fff6d675"),ct(n,ul,-34,-18,-28,-29,28,-29,34,-18),Qe(n,st,1.5,-34,-18,34,-18);for(let a of[-20,18])Q(n,a,-22,10,4,Rt),Q(n,a,-24,10,4,st),Q(n,a,-24,8,2.8,"#e3ab6c");if(Qe(n,Rt,2,-31,-19,-31,-51,-22,-51),an(n,-24,-42,22,"#ffab39a5"),Q(n,-23,-43,5,7,"#fe922e"),Q(n,-23,-43,3.5,7,st),he(n,-26,-37,6,2,Rt),he(n,-26,-51,6,2,Rt),Q(n,0,-24,14,6,De),Q(n,0,-28,13,6,st),r%3===1){Q(n,0,-31,11,7,"#cf5820"),Q(n,0,-32,10,5,"#ef8833");for(let a of[-5,0,5])Q(n,a,-34,1.4,3,zt,.6)}else if(r%3===2)for(let[a,l]of[[-6,-31],[6,-31],[0,-36]])Q(n,a,l,5,5,"#bb292a"),Q(n,a-1,l-1,3,3,"#ff6534"),Q(n,a+1,l-5,3,1.4,"#509741",-.65);else he(n,-9,-35,18,7,"#a33b23"),Q(n,0,-35,9,4,zt),Q(n,0,-35,7,3,"#d16122"),Q(n,-1,-36,3,1,"#589041");he(n,15,-32,6,8,"#7a4531"),Q(n,18,-32,4,2,En);for(let a=0;a<2;a++){let l=(s*.56+a*.5+r*.031)%1;Q(n,18+we(s*3+a)*1.7,-36-l*10,1+l,2.5,"#fff8d383",-.3)}n.restore()}function yg(n,e){dt(n,-41,43,.83),dn(n,0,10,19,5),he(n,-13,-8,26,17,De),he(n,-12,-7,24,13,qt),he(n,-14,-12,28,10,ul),he(n,-9,-16,18,4,De),he(n,-6,-15,12,3,st);for(let i of[-8,7])he(n,i-2,-12,4,19,De),he(n,i-3,-4,6,4,En);n.restore(),dt(n,-26,-33,1),n.rotate(.15+.05*we(2*e));let t="#133e3c";he(n,-13,-11,26,21,t),ct(n,t,-13,10,13,10,0,18),n.setLineDash([2,2]),Qe(n,st,1,-11,-9,11,-9,11,9,0,15,-11,9,-11,-9),n.setLineDash([]),Ph(n,0,1,8+we(e*4)),n.restore()}function Mg(n,e,t,i,r,s){if(dt(n,e*.5,t*.184,i),s){let o=we(r*4)>.35?2:1;an(n,0,-39,89,"#ffc551c1"),Tn(n,"keeper4"+o,0,-2,.89),dt(n,0,-60+we(r*4)*.8,.95),he(n,-15,-9,30,12,zt),he(n,-13,-10,26,9,st);for(let a=-1;a<=1;a++)Q(n,a*10,-13+bt(a)*3,10,10,zt),Q(n,a*10-1,-14+bt(a)*3,9,9,st);he(n,-15,0,30,2,En),n.restore()}for(let o=-1;o<=1;o++)Mp(n,o*68,0,1,o+4,r);n.restore()}function Sg(n,e,t,i){let r=e>t?31:19;for(let s=0;s<r;s++){let o=(s/r+i*.014)%1,a=o*e*1.06-e*.03,l=t*.193+we(o*4*Xr+i*.7)*t*.005;dt(n,a,l,.88+.1*kt(o*8.4+i)),an(n,0,-6,27,"#ffab4275"),Q(n,0,-5,7,10,"#f48128"),Q(n,0,-5,4,10,"#fff2a8"),he(n,-4,-16,8,3,De),he(n,-4,4,8,2,De),Qe(n,En,2,0,7,kt(o*18+i)*2,11),n.restore()}}function bg(n,e,t,i){dt(n,0,0),n.scale(i,1);for(let r of[-1,1]){let s=(t+(r===1?.5:0))%1,o=jr(0,(s-.5)*2),a=we(Xr*o)*7,l=s<.5?10-40*s:-10+20*o*o*(3-2*o),c=r*7+l,h=-4-a;Qe(n,r===1?"#5b3342":Rt,10,r*7,-20,c,h),Q(n,c+2,h,8,5,De),Q(n,c+4,h-2,5,2,qt)}n.translate(1,-2.8*bt(we(t*Gn))),n.rotate(.033*kt(t*Gn)),Tn(n,"keeper"+e+"3",0,0,1.31),n.restore()}function Tg(n){return(n*5+nr(n/6)*2+2)%6}function Rh(n,e,t,i,{n:r=1,time:s=0,finale:o,active:a,parked:l,rescued:c,guest:h,gift:u,working:d,found:p,personOffset:v,rescueAt:_,plot:f,layer:x="all"}={}){if(!(i>0))return;let g=s*.001,m=g+r*1.89,y=Tg(r),M=i/194;dt(n,e,t,M),l&&(n.globalAlpha*=.59),x!=="walker"&&wg(n,y,g,m,r,i,l,a,u,d,o,c,p),x!=="camp"&&Eg(n,y,g,m,r,s,l,d,o,c,h,v,_,M,f),n.restore()}function wg(n,e,t,i,r,s,o,a,l,c,h,u,d){if((a&&c||h)&&an(n,-9,0,93,h?"#ffba467e":"#fff2a995"),dn(n,-13,36,76,23),Tn(n,"cart"+e,-16,36),s>118&&!o){for(let p=0;p<3;p++){let v=(t*.56+r*.25+p/3)%1;n.globalAlpha=(1-v)*.54,Q(n,-40+v*21+we(i*1.7+p)*2,-62-v*11,3+v*5,2+v*3,st)}n.globalAlpha=1}if((c||l||h)&&(an(n,-72,9,16,"#ffcf4aad"),an(n,3,4,23,"#ffcd537f"),s>100||a)){Qe(n,De,2,39,-1,39,-56);let p=we(i*3)*3;ct(n,h?"#ffd060":u?"#228677":"#dd5330",40,-56,66,-51+p,57,-46+p,66,-39+p,40,-37),Q(n,39,-58,3,3,"#ffe391"),ct(n,st,46,-52,51,-48,46,-42,42,-48)}h?Mp(n,-56,59,.99,r,t):d&&yg(n,i)}function Eg(n,e,t,i,r,s,o,a,l,c,h,u,d,p,v){let _=(u?.x||0)/p,f=(u?.y||0)/p,x=!o&&(u?.walk??bt(_)+bt(f)>.1),g=Number.isFinite(u?.distance)?bt(u.distance)/(40*p):t*1.7+r*.25,m=(u?.heading??_)<0?-1:1,y=(e+nr((r-1)/6))%6,M=(t*.66+r*.31)%4,S=o?0:a||l?1+ +(we(i*6)>-.2):M<.52?M>.1&&M<.39?2:1:0,w=o?0:we(i*2.8)*.014;if(dn(n,54+_,57+f,28,9),dt(n,54+_,57+f),x?bg(n,y,g,m):(n.scale(1-w*.35,1+w),Tn(n,"keeper"+y+S,0,0,1.31)),n.restore(),h&&(!l||c)){let I=h==="moth"||h==="bee",P=I?21+we(i*4)*6:0,B=c&&s&&Number.isFinite(d)&&!l?sn(1,jr(0,(s-d)/950)):1,k=B*B*(3-2*B),L=c&&(x||k<1),H=L?k<1?k*Gn*1.7:(g-.18)*Gn:i*(I?8:2.1),O=o?0:L?bt(we(H))*5:Math.pow(jr(0,we(i*2.3)),6)*(c?4:1.8),W=v?.side===1?48:-48,q=c?-60+(114+W+_)*k+(L?3*we(H):0):-60,Y=v&&$s(v,v.x+q*p),j=Y?54+Y.x/p:q,te=Y?57+Y.y/p:59+(c?f*k:0);dn(n,j,te,24,8),c||(n.globalAlpha*=.8);let ne=o?0:we(H),re=bt(ne)<(L||I?.28:.91)?"":ne>0?"A":"B";Tn(n,h+re,j,te-P-O,1.22)}}function Ag(n,e,t,i,r){for(let s=0;s<1900;s++){let o=i()*e,a=t*(.13+i()*.86),l=1+i()*3;Q(n,o,a,l*9,l*2.9,i()>.48?"#3751350d":"#fff5970e",i()*.2-.1)}for(let s=0;s<4750;s++){let o=i()*e,a=t*(.14+i()*.84),l=.8+i()*2;s%3===0?(ct(n,"#204d3028",o-2*l,a,o-3*l,a-2*l,o-l,a-l,o,a-3*l,o+l,a-l,o+3*l,a-1.6*l,o+2*l,a),Qe(n,"#ffed8e54",l*.55,o,a-l,o+.4*l,a-2.7*l)):Q(n,o,a,1.4*l,l*.52,i()>.6?"#fffda73e":"#3c502027",i()*.8-.4)}for(let s=0;s<174;s++){let o=i()*e,a=t*(.175+i()*.765),l=.44+i()*.75;ir(n,o,a,l,i,r)}}function ir(n,e,t,i,r,s=!1){let o=s?"#d1dd9a":[st,"#f3a83c","#ee7344","#fff4d6"][nr(r()*4)];Q(n,e,t,13*i,4*i,"#35411830");for(let a=0;a<5;a++){let l=e+(r()-.5)*19*i,c=t-(1+7*r())*i;Q(n,l,c,i*2,i*4.2,a%2?"#607b31":"#7d9a37",we(a)*.9),!(a%2)&&(Q(n,l,c-4*i,i*3,i*2.3,o),Q(n,l,c-5*i,i*1.8,i*2,o),Q(n,l+.4*i,c-4*i,i,i,"#cd6728"))}}function zn(n,e,t,i,r,s,o){Q(n,e,t+5*i,33*i,22*i,r[0]);for(let a=0;a<24;a++){let l=a*2.4,c=30*Math.sqrt((24-a)/24),h=e+kt(l)*c*i,u=t+we(l)*c*.69*i,d=(8+s()*7)*i,p=we(l)*c+kt(l)*c*.6,v=p>16?0:p>-5?1:2;Q(n,h,u,d,d*.9,r[v]),Q(n,h-d*.19,u-d*.34,d*.86,d*.68,r[v+1]),a%2===0&&Q(n,h-d*.33,u-d*.74,d*.44,d*.3,r[v+2],-.25)}for(let a=0;a<48;a++){let l=s()*Gn,c=s()*32,h=e+kt(l)*c*i,u=t+we(l)*c*.76*i,d=u>t+6*i?1:h>e-2*i?2:3;Q(n,h,u,(1+s()*3)*i,1.6*i,r[d+ +(s()>.5)],l),o&&a%6===1&&(Q(n,h+1,u+1,i*5.5,i*5,"#57301e6e"),Q(n,h,u,i*4.3,i*4.8,"#d63323"),Q(n,h-i,u-2*i,i*2,i*2,"#ffae45"),Q(n,h+i,u-5*i,i*3.6,i*1.4,"#3d592e",-.35))}}function Ei(n,e,t,i,r,s,o=!1){dt(n,e,t,i),dn(n,11,0,63,20),ct(n,"#503128",-15,0,-7,-12,-5,-39,-33,-67,-9,-55,1,-73,8,-41,34,-64,26,-45,8,-32,8,-7,17,2),ct(n,"#9b5831",-9,-3,-4,-28,-6,-43,0,-35,1,-12),Qe(n,"#ba7540",2,-3,-13,0,-18,1,-26);for(let[a,l,c]of[[-27,-61,.83],[26,-62,.8],[10,-88,1],[-13,-79,.75]])zn(n,a,l,c,r,s,o);ir(n,-8,4,1,s),n.restore()}function Sp(n,e,t,i){dt(n,e,t,i),dn(n,1,0,10,4),he(n,-4,-26,9,26,De),he(n,-3,-26,4,24,qt),Q(n,0,-26,4.8,2.3,zt),n.restore()}function Qs(n,e,t,i,r){dt(n,e,t,i),Qe(n,"#35241c3b",6,0,3,r*36,3);for(let s of[-7,-18])he(n,0,s,36*r,6,De),he(n,0,s,36*r,4,qt),he(n,0,s,36*r,1.6,zt);for(let s=0;s<=r;s++)Sp(n,s*36,0,1.1);n.restore()}function hl(n,e,t,i){for(let r=0;r<7;r++){let s=i()*9+4,o=e+24*i()-12,a=t+10*i()-5;Q(n,o+1,a+1,s,s*.67,"#855d41"),Q(n,o,a,s,s*.63,"#bfa082"),Q(n,o-2,a-2,s*.77,s*.35,"#ead497")}}function Wr(n,e,t,i){return t*(.159+.012*we(n/e*Gn*3.5+i)+.006*we(n/e*Gn*7))}function Cg(n,e,t,i,r){let s=yp[i],o=i===4;if(he(n,0,0,e,t,wh(n,t*.15,t*.8,s.land)),Ag(n,e,t,r,o),i===2){he(n,0,0,e,.14*t,wh(n,0,t*.14,["#274f4a","#c0bb5f"]));for(let a=0;a<e;a+=65)Ei(n,a,.115*t,.8+r()*.3,Ct[a%2?0:3],r,!0);return}n.save(),n.beginPath(),n.moveTo(0,0);for(let a=0;a<=e+6;a+=6)n.lineTo(a,Wr(a,e,t,i));n.lineTo(e,0),n.closePath(),n.fillStyle=wh(n,0,t*.18,s.lake),n.fill();for(let[a,l]of[[s.deep,17],[s.beach,12],[zt,3]])n.strokeStyle=a,n.lineWidth=l,n.stroke();n.clip();for(let a=0;a<900;a++){let l=r()*t*.18,c=r()*e;Q(n,c,l,2+r()*24,.4+r()*2,a%2?"#ffffcb34":"#13578124",r()*.08-.04)}for(let a=0;a<e;a+=32){let l=a+10*r(),c=.34+r()*.5;a%7===0&&hl(n,l,Wr(l,e,t,i)-7,r),!(r()<.53)&&(Q(n,l,Wr(l,e,t,i)-13*c,12*c,6*c,"#355e49"),Q(n,l,Wr(l,e,t,i)-15*c,12*c,5*c,"#849b47"))}n.restore()}function Ih(n,e,t,i,r){he(n,e-2,t-2,i+4,r+4,De),he(n,e,t,i,r,"#f3a438"),he(n,e+1,t+1,i-2,r*.57,st),he(n,e+i*.46,t,1.5,r,De),he(n,e,t+r*.55,i,1.4,De)}function Eh(n,e,t,i){he(n,e,t,i,12,"#532d24");for(let r=0;r<i;r+=12)ct(n,qt,e+r,t,e+r-10,t-13,e+r+1,t-13,e+r+11,t),Qe(n,Vn,1,e+r+2,t-1,e+r-7,t-12),he(n,e+r,t,11,7,De);for(let r=0;r<=i;r+=i/3)Sp(n,e+r,t+10,.85)}function cl(n,e,t,i,r,s,o){ct(n,Rt,e-9,t+5,e+7,t-r,e+i*.85,t-r,e+i+8,t+5),ct(n,s,e-8,t,e+7,t-r,e+i*.85,t-r,e+i+7,t);for(let a=0;a<4;a++){let l=t-r*(.75-a*.25),c=e+3-a*3.6,h=e+i*.9+a*(i*.04+2);Qe(n,"#32263876",2,c,l,h,l),Qe(n,o,1.3,c+1,l-2,h-1,l-2);for(let u=c+5+a%2*5;u<h-2;u+=11)Qe(n,"#3226384a",1.7,u,l,u+2,l-r/4)}Qe(n,o,3,e+7,t-r,e+i*.85,t-r)}function ll(n,e,t,i=1,r=!1){dt(n,e,t,i),dn(n,0,0,67,12),he(n,-46,-48,92,50,De),he(n,-43,-47,86,45,zt);for(let s=-41;s<=42;s+=21)he(n,s-1,-47,3,47,qt);he(n,-44,-7,86,6,De),he(n,-11,-28,22,28,De),he(n,-8,-25,16,25,"#32634e"),Q(n,4,-10,2,2,En);for(let s of[-32,18])Ih(n,s,-31,14,17);if(he(n,19,-81,10,28,De),he(n,16,-85,16,6,qt),cl(n,-46,-43,92,29,r?"#3f3655":"#8c3426",r?"#bb7383":"#f48b3b"),r)for(let s of[-26,24])an(n,s,-20,24,"#ffd45d8f");n.restore()}var En="#ffca47";function Rg(n,e){n.save(),n.rotate(e*.28),Q(n,0,0,25,25,De),Q(n,0,0,20,20,"#283d3d");for(let t=0;t<10;t++)n.rotate(Gn/10),he(n,-2,0,4,24,qt),he(n,-7,22,14,5,De),he(n,-7,21,14,3,Vn);Q(n,0,0,8,8,De),Q(n,0,0,5,5,En),n.restore()}function Ig(n,e,t,i,r){dt(n,e,t+we(r*1.4)*2,i),Q(n,1,4,82,7,"#193e4457"),ct(n,De,-77,-19,78,-22,52,1,-51,1),ct(n,qt,-82,-21,82,-24,69,-14,-77,-12),ct(n,"#264d50",-77,-13,71,-15,56,-4,-57,-3),Qe(n,zt,3,-80,-20,80,-23);for(let s=-45;s<=45;s+=19)Q(n,s,-10,3,3,En);he(n,-20,-80,4,53,De),ct(n,"#cb3f2b",-15,-82,14,-79,6,-74,14,-69,-16,-70),he(n,-44,-55,92,33,ul);for(let s=-39;s<=33;s+=18)Ih(n,s,-44,12,16);cl(n,-46,-51,94,12,"#116667","#87c6ac");for(let s of[-1,1])he(n,s*54,-42,3,20,De),an(n,s*54,-39,14,"#ffea7bb5"),Q(n,s*54,-39,5,6,st);n.restore()}var ul="#efc179";function Pg(n,e,t,i){dt(n,e,t,i),dn(n,0,0,48,10),he(n,-36,-19,8,21,De),he(n,27,-19,8,21,De),he(n,-44,-19,88,9,qt);for(let r=0;r<7;r++){let s=-22-r*8,o=Math.sqrt(1-r*r/49)*36;Q(n,0,s,o,14,"#9c5623"),Q(n,0,s-4,o,13,"#dd7c1d"),Q(n,-3,s-7,o*.9,12,"#ffbc40"),Q(n,-o*.58,s-6,o*.22,4,"#ffdf75",.18)}Q(n,0,-30,10,11,Rt),he(n,-10,-30,20,7,Rt),he(n,-11,-23,22,4,Vn),n.restore()}function Lg(n,e,t,i,r,s,o){if(dt(n,r,s,i),e===1)t===0&&(Eh(n,-92,0,182),ll(n,-5,-6,.97),Qs(n,-84,3,.57,1)),t===1&&(Q(n,0,2,117,17,"#3f62524a"),Q(n,0,-1,113,16,"#7d5c3a"),Q(n,-2,-6,113,16,"#9dab45"),Ei(n,0,0,1,Ct[1],o),Qs(n,38,0,.79,2),zn(n,-64,-19,.8,Ct[0],o),ir(n,46,-5,1,o)),t===2&&Eh(n,39,1,91);else if(e===2){if(t===0){Qs(n,-138,0,1.08,7);for(let a of[-48,48])he(n,a-6,-72,12,72,De),he(n,a-4,-71,6,69,Vn),Qe(n,qt,7,a,-34,a*.47,-60),he(n,a-10,-8,20,10,"#83715a");he(n,-64,-70,128,12,De),cl(n,-65,-67,130,20,"#873327","#e35c27"),n.beginPath(),n.moveTo(-48,-61),n.quadraticCurveTo(0,-9,48,-61),n.strokeStyle=De,n.lineWidth=2,n.stroke();for(let a=-3;a<=3;a++){let l=-35-a*a*1.6;ct(n,a%2?"#ce3930":st,a*12-6,l,a*12+5,l,a*12,l+14)}for(let a of[-65,63])zn(n,a,-18,.65,Ct[0],o,!0)}if(t===1){for(let a of[-92,86])Ei(n,a,-12,.76,Ct[3],o,!0);Pg(n,0,-4,1);for(let a of[-58,-46,44,62])ir(n,a,0,.9+o(),o)}if(t===2){dn(n,0,2,53,12);for(let a=0;a<4;a++){Q(n,0,-a*6,38,12,"#57484a"),Q(n,0,-a*6-4,38,12,"#af9982"),Q(n,-7,-a*6-4,29,10,"#d9c2a0");for(let l=.3+a%2*.3;l<Xr;l+=.7)Qe(n,"#695045",2,kt(l)*38,-a*6+we(l)*12-3,kt(l)*38,-a*6+we(l)*12)}Q(n,0,-22,29,9,"#235e68");for(let a of[-28,24])he(n,a,-65,5,48,De);Qe(n,qt,7,-34,-48,37,-48),Qe(n,De,2,-5,-49,-5,-23),he(n,-12,-32,13,12,Vn),he(n,-12,-28,13,3,De),cl(n,-34,-62,68,24,"#69402d","#de9555")}}else if(e===3){if(t===0){Q(n,0,-6,103,16,"#655054");for(let a=0;a<12;a++){let l=a/11*Xr;Q(n,kt(l)*53,-we(l)*39-10,30,35,"#67424a",l),Q(n,kt(l)*54-5,-we(l)*44-16,29,29,"#926152",l),Q(n,kt(l)*54-10,-we(l)*44-25,24,21,"#bc8360",l)}Q(n,0,-19,36,31,"#332337"),Q(n,0,-2,54,9,"#d7a366"),zn(n,-71,-17,.55,Ct[2],o),hl(n,53,-6,o)}if(t===1){Q(n,0,-3,83,10,"#693d44"),Q(n,-5,-7,84,13,"#c67938"),ll(n,35,-9,.61),ct(n,ul,-42,-4,-32,-83,0,-83,11,-4),ct(n,st,-42,-4,-32,-83,-10,-83,-9,-4);for(let a of[-20,-57])ct(n,"#b82e23",-41-a*.13,a,-40-a*.13,a-15,7+a*.13,a-15,9+a*.13,a);he(n,-23,-22,13,18,De),Ih(n,-21,-68,8,11),he(n,-43,-82,54,7,Rt),he(n,-34,-99,36,18,st);for(let a of[-35,-25,-5,1])he(n,a,-99,3,18,Rt);ct(n,"#a13322",-43,-98,-17,-112,10,-98),Qe(n,De,3,-17,-112,-17,-123)}if(t===2){Eh(n,-87,0,166);for(let a of[-26,0,26])Qe(n,De,5,0,-45,a,-4);n.save(),n.translate(-6,-49),n.rotate(-.4),he(n,-30,-6,64,12,De),he(n,-17,-8,45,16,"#ef9b40"),he(n,6,-12,35,24,"#29626c");for(let a of[5,32])he(n,a,-15,6,30,En);n.restore(),Ph(n,60,-86,14)}}else{for(let a=-1;a<=1;a+=2)Ei(n,a*97,-10,.75,Ct[4],o);if(t!==1)ll(n,0,-10,.9,!0);else{dn(n,2,1,111,15);for(let a of[-85,76])he(n,a,-24,7,27,De);he(n,-110,-30,220,16,"#ae3944");for(let a=-5;a<=5;a++)he(n,a*20-10,-30,10,16,st);Q(n,0,-30,115,13,zt);for(let a=-3;a<=3;a++)Q(n,a*29,-28,14,5,st),Q(n,a*29,-34,9,7,a%2?qt:"#e05225"),a%2===0&&Q(n,a*29-3,-40,4,2,"#649344",.5)}for(let a of[-76,67])Qe(n,De,4,a,-75,a,-3),Q(n,a,-77,8,12,En),an(n,a,-77,28,"#ffbb43c2")}n.restore()}function Ph(n,e,t,i){dt(n,e,t,i),ct(n,st,0,-1,.2,-.18,1,0,.2,.18,0,1,-.2,.18,-1,0,-.2,-.18),n.restore()}function Dg(n,e,t,i,r){let s=.099*t,o=sn(e/1080,t/1080),a=e*.32;for(let l=0;l<2;l++){let c=e*(.18+l*.32);n.beginPath(),n.moveTo(c,s),n.quadraticCurveTo(c+a*.5,s+t*.071,c+a,s),n.strokeStyle="#281722",n.lineWidth=3,n.stroke();for(let h=0;h<11;h++){let u=(h+.5)/11,d=c+u*a,p=s+2*t*.071*u*(1-u);dt(n,d,p,o),n.rotate(we(h+i+l)*.18),an(n,0,10,30,h%2?"#ff94327a":"#ffdc6792"),Q(n,0,12,9,12,h%2?"#fc753d":"#ffb528"),Q(n,0,12,5,11,h%2?"#ffbf59":st),he(n,-4,0,8,3,Rt),he(n,-4,22,8,3,Rt),n.restore()}}}function Ch(n,e,t,i,r=1){dt(n,e,t,r),dn(n,0,0,11,5);let s=i===4;he(n,-2,-31,5,32,Rt),he(n,-7,-47,15,18,De),s&&an(n,0,-41,50,"#ffad337e"),he(n,-5,-45,11,14,s?"#fff9a1":En),he(n,-1,-46,3,16,Vn),ct(n,Rt,-11,-46,0,-57,11,-46),Q(n,0,-55,2,2,zt),n.restore()}function Ug(n,e,t,i,r){let s=i===2,o=i===4;for(let a=-1;a<19;a++){let l=e*a/17;if([.18,.5,.82].some(h=>bt(h*e-l)<85))continue;let c=.32+r()*.58;s||r()<.5?Ei(n,l,Math.max(t*.153,Wr(l,e,t,i)+9),c,Ct[o?4:(i+a+6)%3],r,s):zn(n,l,t*.145,c,Ct[o?4:i%3],r)}for(let a=0;a<3;a++)(!o||a!==1)&&Lg(n,i,a,sn(t/1080,e/1130),e*(.18+.32*a),t*.14,r);for(let a=0;a<28;a++){let l=e*r(),c=Wr(l,e,t,i)+22;[.18,.5,.82].some(h=>bt(h*e-l)<68)||(a%4===0?hl(n,l,c,r):ir(n,l,c,.8+r()*.75,r,o))}}function _p(n,e,t,i,r,s,o){let a=yp[o],l=r[0],c=r[r.length-1];for(let[u,d]of[[16,"#48302b0e"],[7,"#47342716"],[0,a.beach],[-5,a.dirt]]){n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(l.x,l.y);for(let p=1;p<r.length-1;p++){let v=r[p],_=r[p+1];n.quadraticCurveTo(v.x,v.y,(v.x+_.x)*.5,(v.y+_.y)*.5)}n.lineTo(c.x,c.y),n.lineWidth=jr(2,s+u),n.strokeStyle=d,n.stroke()}let h=bt(c.x-l.x)>bt(c.y-l.y);for(let u=1;u<r.length;u++){let d=r[u-1],p=r[u],v=Math.hypot(p.x-d.x,p.y-d.y);for(let _=0;_<v*.6;_++){let f=i(),x=d.x+f*(p.x-d.x),g=d.y+f*(p.y-d.y),m=(i()-.5)*s,y=.6+i()*(bt(m)>.37*s?7.2:3);Q(n,x+(h?0:m),g+(h?m:0),y,y*.47,i()>.5?"#57271720":"#ffefae62",i()*.38-.2)}}}function Ng(n,e,t,i,r,s){if(dt(n,e,t,i),Q(n,1,0,47,9,"#362e2a23"),zn(n,-21,-10,.49,Ct[r===4?4:3],s,r===2),ir(n,2,3,1.36,s,r===4),r===1){he(n,5,-15,27,17,De),he(n,7,-14,23,14,qt),Qe(n,De,3,14,-15,14,-20,22,-20,22,-15);for(let o of[11,24])he(n,o,-16,3,16,Vn);he(n,5,-11,27,2,zt)}else if(r===2){ct(n,De,5,-12,36,-12,32,1,9,1);for(let o=0;o<3;o++)he(n,6+o,-12+o*4,29-o*2,3,Vn);for(let o=0;o<5;o++){let a=10+o%3*10+(o>2?5:0),l=-13-(o>2?7:0);Q(n,a,l,5,5,"#bc241c"),Q(n,a-1,l-1,3,3,"#ee6222"),Q(n,a+2,l-5,4,1.5,"#688934",-.7)}}else if(r===3)for(let o=0;o<3;o++){let a=10+o*9,l=-14-o%2*10;Qe(n,zt,6,a,1,a,l),Q(n,a,l,9,7,"#be3524"),Q(n,a-2,l-3,2,2,st),Q(n,a+4,l,2,2,st)}else Ch(n,18,-1,r,.8);n.restore()}function Fg(n,e,t,i,r,s){let o=r.length>32,a=r.length<=3,l=i===4,c=new Map;for(let g of r){let m=g.lane??g.y;c.has(m)||c.set(m,[]),c.get(m).push(g)}let h=[...c.values()].map(g=>g.sort((m,y)=>m.x-y.x)).sort((g,m)=>g[0].y-m[0].y),u=h.map(g=>g.reduce((m,y)=>m+y.y,0)/g.length),d=r[0]?.h||160,p=sn(112,jr(22,d*.29)),v=d*.14,_=r[0]?.body||150;_p(n,e,t,s,[{x:e*.5,y:t*.186},...u.map((g,m)=>({x:e*(.51+.034*kt(m*3)),y:g+v})),{x:e*.46,y:t*.95}],p*.76,i);for(let[g,m]of u.entries()){let y=h[g],M=p*.3,S=[];for(let w=0;w<=30;w++){let I=e*w/30,P=y[0].street?wn(y[0].street,I):m+v;S.push({x:I,y:P+M*(we(w*.43+g*5)+s()*.45-.25)})}_p(n,e,t,s,S,p,i)}let f=(g,m,y,M)=>{if(i!==1&&i!==3)return!0;let S=i===1&&g>wi(e,m/t,1,r.length,1)?1:-1;for(let w=-M;w<=22;w+=8){let I=wi(e,(m+w+Hr)/t,i,r.length,S);if((g-I)*S<y+12)return!1}return!0},x=(g,m,y,M)=>f(g,m,y,M)&&!h.some(([S])=>S.street&&bt(m-wn(S.street,g))<S.body*.055+sn(M,y*.45)+9)&&!r.some(S=>bt(S.x-g)<sn(S.w*.5,S.body*.47)+y&&m>S.y-S.body*.37-S.label*.52&&m-M<S.y+S.body*.31+S.label);for(let[g,m]of u.entries()){let y=jr(3,Math.ceil(e/(_+45)));for(let M=0;M<y;M++){let S=e*(M+.5)/y+(s()-.5)*26,w=o?.43:sn(1,d/200),I=m+v-p*.69;x(S,I,20*w,31*w)&&((g+M)%5===0?Qs(n,S-30*w,I,w,2):(g+M)%4===0?Ch(n,S,I,i,w*1.1):(g+M)%3===0?zn(n,S,I-7*w,w*.53,Ct[l?4:0],s):ir(n,S,I,w*1.6,s,l))}}if(r.length>=4&&r.length<=40)for(let g of h)for(let m=1;m<g.length;m++){let y=g[m-1],M=g[m],S=M.x-y.x-(y.body+M.body)*.5;if(S<68||s()<.17)continue;let w=(M.x+y.x)*.5,I=(M.y+y.y)*.5-sn(36,d*.18);if(bt(w/e-.5)<.09)continue;let P=sn(1.26,S/125,d/140);x(w,I,38*P,35*P)&&(S>130&&s()<.34?Ei(n,w,I+13*P,.73*P,Ct[l?4:nr(s()*4)],s,i===2):Ng(n,w,I,P,i,s))}if(r.length<17){let g=a?sn(1.75,e/770):.96;for(let m of[-1,1]){let y=m>0?e*.85:e*.15;for(let M=0;M<9;M++){let S=y+(s()-.5)*.14*e,w=t*(.33+.069*M);x(S,w,84*g,130*g)&&(a&&M%4===1||((M===2||M===6)&&a?ll(n,S,w,g*1.15,l):Ei(n,S,w,g*(.7+s()*.48),Ct[l?4:nr(s()*4)],s,i===2),M%3===0?Qs(n,S-44*g,w+16*g,.82*g,3):Ch(n,S+46*g,w+26*g,i,g)))}}for(let m=0;m<28;m++){let y=e*s(),M=t*(.23+.64*s()),S=.4+s()*.6;!x(y,M,35,35)||bt(y-e*.5)<e*.13||(m%4===0?hl(n,y,M,s):zn(n,y,M,S,Ct[l?4:nr(s()*4)],s,i===2))}}for(let g of[-1,1]){let m=o?.45:a?1.36:.76;for(let y=0;y<18/m;y++){let M=g>0?e+16*m:0-16*m,S=.22*t+42*m*y*(t/1080);y%3===1?Ei(n,M,S,m,Ct[l?4:(g+y+4)%4],s,i===2):zn(n,M,S,m,Ct[l?4:(g+y+4)%4],s)}}for(let g=0;g<e/47+1;g++)zn(n,g*47,t*.94+s()*24,.7+s()*.6,Ct[l?4:nr(s()*3)],s)}var Ah;function Og(n,e,t,i){if(!Ah){let r=document.createElement("canvas");r.width=r.height=196;let s=r.getContext("2d"),o=s.createImageData(196,196);for(let a=0;a<o.data.length;a+=4){let l=i()<.5?255:0;o.data[a]=l,o.data[a+1]=l,o.data[a+2]=l,o.data[a+3]=i()*12}s.putImageData(o,0,0),Ah=r}n.fillStyle=n.createPattern(Ah,"repeat"),n.fillRect(0,0,e,t)}var xp=new WeakMap;function Bg(n,e,t,i,r){let s=e+","+t+","+i,o=xp.get(n.canvas);if(o?.key!==s){let l=document.createElement("canvas");l.width=e,l.height=t;let c=l.getContext("2d",{alpha:!1}),h=vp(401+12*i);Cg(c,e,t,i,h),Ug(c,e,t,i,h);let u=document.createElement("canvas");u.width=e,u.height=t,o={key:s,base:l,stage:u},xp.set(n.canvas,o)}let a=r.length+":"+r[0]?.w+":"+r[0]?.h+":"+r[0]?.x+":"+r[0]?.y;if(o.layout!==a){let l=o.stage.getContext("2d",{alpha:!1}),c=vp(3077+i*97);l.drawImage(o.base,0,0),Fg(l,e,t,i,r,c);let h=l.createRadialGradient(e*.48,t*.5,sn(t,e)*.19,e*.5,t*.5,Math.hypot(e,t)*.52);h.addColorStop(0,"#ffee940e"),h.addColorStop(.7,"#56314b09"),h.addColorStop(1,"#3121325e"),he(l,0,0,e,t,h),Og(l,e,t,c),o.layout=a}n.drawImage(o.stage,0,0)}function kg(n,e,t,i,r,s){if(i===1){let o=(r*.017+.24)%1*(e+180)-64,a=t*.088+8*we(2*r);for(let l=0;l<4;l++){let c=o-l*31,h=a+l*4+we(r*2+l*2)*4,u=l?.38:.66;Q(n,c,h,29*u,6*u,"#ccfff078"),Q(n,c,h-1,22*u,5*u,"#448f8c"),Tn(n,"duck",c,h+3,u)}}for(let o=0;o<(s>32?4:10);o++){let a=e*(o%2?.84:.16)+(we(r*.72+o*4)+kt(1.7*r+o)*.3)*e*.105,l=t*(.25+.58*(o*.611%1))+we(r*1.7+o*3)*17,c=(i===2?1.1:.78)*(s>32?.74:1);dt(n,a,l,c),n.rotate(.37*we(r*3.8+o)),n.scale(.25+.8*bt(kt(r*7+o)),1);for(let h of[-1,1])Q(n,h*5,-2,6,4,Rt,-h*.6),Q(n,h*5,-2,5,3,o%2?st:"#ffb331",-h*.6),Q(n,h*3,3,3,3,o%2?zt:Vn);Qe(n,Rt,1.8,0,-3,0,4),n.restore()}}function bp(n,e,t,{stop:i=1,finale:r=!1,time:s=0,plots:o=[],light:a=0,won:l=!1}={}){let c=r?4:i,h=s*.001,u=sn(t/1080,e/1130);if(Bg(n,e,t,c,o),c===1||c===3)for(let d=0;d<46;d++){let p=e*(d*.3701%1)+we(2*h+d)*6,v=t*(.062+.083*(d*.561%1));Q(n,p,v,bt(we(h+2.7*d))*13+.4,.9,"#fff8b478")}if(r||kg(n,e,t,c,h,o.length),c===1&&(dt(n,e*.18-44*u,t*.14-21*u,u),Rg(n,h),n.restore(),Ig(n,e*.82+we(h*.5)*7,t*.14-7*u,u,h)),c===2)for(let d=0;d<7;d++){let p=e*.5+kt(h*1.15+d*2.3)*u*(64+d*3),v=t*.14-52*u+we(2*h+d)*u*16;Q(n,p,v,5,3,Rt),Q(n,p+1,v,2,3,En),Q(n,p,v-4,3,3,"#fbf5b9ce",h*10)}if(c===3){let d=e*.5-u*16,p=t*.14-91*u;n.save(),n.translate(d,p),n.scale(we(h*.74),1),ct(n,"#ffffc861",0,-5,e*.31,-57,e*.31,51,0,6),n.restore(),an(n,d,p,45,"#ffdb57e6");for(let v=0;v<4;v++)Ph(n,e*.82+we(2+v)*79,t*.14-v*19-18,3+we(h+v))}c===4&&(Dg(n,e,t,h,c),l&&Sg(n,e,t,h),Mg(n,e,t,sn(1.43,t/1080),h,a===3));for(let d=0;d<(r?52+a*6:38);d++){let p=(d*.619+h*(.029+d%3*.009))%1,v=d*.4117%1*e+47*we(p*Gn+d),_=r?t*(.96-p*.92):t*(.15+.78*p),f=we(p*Xr);r?(an(n,v,_,18,"#ffbf4353"),Q(n,v,_,(l?3:1.5)*f,(l?5:3)*f,st)):d%3===0?Q(n,v,_,(4.8+1.6*we(d))*f,1.9,d%2?"#c26131ab":"#ffdd66c9",we(p*13+d)):Q(n,v,_,1.9*f,1.9*f,"#fffdcfa1")}}var{sin:Je,cos:qr,PI:ea,abs:zg,min:Yt,max:Ai}=Math,Gg=ea*2,pl="#30263947",oi="#563424",ta="#b36d3e",Ci="#ffdb8b",Yr="#397040",na="#e0ffefaa";function Ne(n,e,t,i,r,s,o=0){n.fillStyle=s,n.beginPath(),n.ellipse(e,t,i,r,o,0,Gg),n.fill()}function et(n,e,t,...i){n.strokeStyle=e,n.lineWidth=t,n.lineJoin=n.lineCap="round",n.beginPath(),n.moveTo(i[0],i[1]);for(let r=2;r<i.length;r+=2)n.lineTo(i[r],i[r+1]);n.stroke()}function dl(n,e,...t){n.fillStyle=e,n.beginPath(),n.moveTo(t[0],t[1]);for(let i=2;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fill()}function Tp(n,e,t,i,r,s,o=1){n.save(),n.translate(e,t),n.scale(i/104*o,i/104);let a=Je(r*3.7);n.rotate(a*.037),Ne(n,0,13,48,10,pl),Ne(n,0,13,53,12,"#d1ffeb44"),dl(n,"#8b482c",-49,-6,49,-6,35,13,12,19,-31,14),et(n,oi,3,-49,-7,-32,14,13,19,35,14,49,-6),Ne(n,0,-5,50,9,"#e8a34f"),Ne(n,1,-5,44,6,oi),s?Tn(n,s,0,-3,.93):(et(n,ta,4,-8,-6,-8,-67),dl(n,"#fff1ba",-5,-63,30,-12,-5,-12),dl(n,"#ed7241",-14,-53,-38,-14,-14,-14)),et(n,Ci,4,-46,-3,0,4,46,-3),et(n,"#71412c",4,0,-5,29+a*13,24+a*3),et(n,"#f8cf74",7,26+a*13,21+a*3,37+a*13,28+a*3),et(n,na,2,-58,10,-46,14,-30,17),n.restore()}function Vg(n,e,t,i,r){n.save(),n.translate(e,t),n.scale(r*i,i),n.fillStyle=pl,n.fillRect(-5,-6,45,26);for(let s=0;s<6;s++)n.fillStyle=s%2?"#bb7242":"#d08b52",n.fillRect(s*7-4,-11,6.8,24),et(n,"#f8c275",1,s*7-3,-11,s*7-3,12);for(let s of[-11,11])for(let o of[2,33])et(n,oi,6,o,s+4,o,s-10),Ne(n,o,s-10,3,2,Ci);n.restore()}function Hg(n,e,t,i,r,s,o){let a=i.phase==="gift"?Ai(0,s*1e3-i.elapsedMs):0,l=r.length,c=ol(l)*e,h=g=>e*(o?.887+.039*Je(g*10):al(g,l)),u=o?e*.28:c,d=(g,m)=>wi(e,g,i.stop,l,m),p=t*(o?.11:.154);function v(g,m,y){n.beginPath();for(let M=0;M<=100;M++){let S=M/100,w=p+(t-p)*S;n.lineTo(d(w/t,-1)-m,w+y)}for(let M=100;M>=0;M--){let S=M/100,w=p+(t-p)*S;n.lineTo(d(w/t,1)+m,w+y)}n.fillStyle=g,n.fill()}let _=n.createLinearGradient(0,0,0,t);if(_.addColorStop(0,o?"#bc8584":"#54928b"),_.addColorStop(.55,o?"#537a91":"#388893"),_.addColorStop(1,o?"#344d67":"#67b8a4"),v("#67533c6e",14,7),v(o?"#774b41":"#855334",11,0),v("#ffcf85",9,-4),v("#a6d2a2",3,3),v(_,0,-Hr),!o){let g=h(p/t),m=u+32,y=Math.ceil(m/13),M=m/y;for(let S=0;S<y;S++){let w=g-m/2+M*S,I=p+7-11*Je(ea*S/y);n.fillStyle="#70462b",n.fillRect(w,I-6,M+1,22),n.fillStyle=S%3?"#df9e54":"#c58347",n.fillRect(w,I-8,M-1,17),et(n,"#ffda86",2,w,I-6,w,I+6),S%4===0&&(et(n,oi,6,w,I+10,w,I-17),Ne(n,w,I-17,4,2,Ci))}for(let S of[-1,1]){let w=g+S*m*.47;Ne(n,w,p+12,10,6,"#50422c"),Ne(n,w-3,p+2,10,8,Yr),Ne(n,w,p,7,6,"#9dae4a")}}for(let g=0;g<112;g++){let m=(g*.619+s*(o?.007:.022))%1,y=.135+m*.87,M=d(y,-1)+(.08+.81*(g*.353%1))*u,S=(5+6*(g%4))*Je(ea*m);et(n,g%4===0?"#16495f4d":"#d9ffe07d",1+g%2,M-S*.5,y*t,M+S*.12,y*t+1,M+S*.6,y*t-1)}for(let g=0;g<42;g++){let m=.152+g*.02,y=o||g%2?-1:1,M=d(m,y)+y*9;if(o)Ne(n,M+10,m*t,13,7,"#795568"),Ne(n,M+9,m*t-4,11,6,"#cb9079"),et(n,na,2,M+12,m*t+6,M+20+Je(s+g)*7,m*t+3);else{Ne(n,M,m*t,8,4,"#305d42");for(let S=-1;S<=1;S++)et(n,S===1?"#a1b843":Yr,3,M,m*t,M+S*8+Je(s+g)*3,m*t-15-5*S);g%3===1&&(Ne(n,M-y*18,m*t+4,10,5,"#5b995a"),Ne(n,M-y*17,m*t,4,3,"#ffcfb2"))}}let f=new Map;for(let g of r)g.side===-1&&!f.has(g.lane)&&f.set(g.lane,wn(g.street,g.right));if(f.forEach(g=>Vg(n,d(g/t,-1)-9,g,Yt(1.6,u/128),1)),!o){let g=(.19+s*.031%1*.85)*t;Tp(n,h(g/t),g,Yt(c*.6,90),s);for(let m=0;m<4;m++){let y=.96-(s*.024+.059*m)%.76;Tn(n,"duck",h(y)+c*.24+Je(s+m)*5,t*y,Yt(.87,c/170))}}let x=i.seats.filter(g=>g.task==="rowing"||g.rescued&&i.elapsedMs-g.rescueAt<3200&&g.taskAt===null);for(let g of x.slice(-10)){let m=r[g.n-1];if(!m)continue;let y=g.task==="rowing"?Yt(1,1-(g.taskMs-a)/7e3):Yt(1,(i.elapsedMs+a-g.rescueAt)/3200),M=m.x<h(m.y/t)?1:-1,S=(m.y+Je(y*ea)*m.h*.16)/t;Tp(n,h(S)+M*(y-.5)*c*.73,t*S,Yt(110,m.h*.58,c*.75),s+g.n,g.guest,M)}}function Wg(n,e,t,i,r,s){n.save(),n.translate(e,t),n.scale(i,i),Ne(n,0,3,41,10,pl),et(n,oi,12,0,0,-3,-26,5,-54),et(n,ta,5,3,-3,1,-25,8,-51),et(n,oi,5,0,-24,-25,-49),et(n,ta,6,1,-18,22,-40),n.rotate(Je(r*1.7+e)*.033);for(let o=0;o<7;o++){let a=o*.92,l=qr(a)*24,c=-55+Je(a)*17;Ne(n,l,c,21,22,Yr),Ne(n,l,c-6,21,18,o%3?"#659543":"#7cab3f"),Ne(n,l-5,c-14,12,6,"#a7c850",-.22);let h=Ai(.08,s);Ne(n,l-3,c+3,7*h,8*h,"#992d2b"),Ne(n,l-4,c+1,6*h,6*h,"#f45c33"),Ne(n,l-6,c-1,2*h,2*h,"#fff2a3")}n.restore()}function Lh(n,e,t,i,r,s,o){if(n.save(),n.translate(e,t),n.scale(i,i),Ne(n,0,2,41,12,pl),r==="pond"){Ne(n,0,0,42,14,"#f4c673"),Ne(n,0,-2,39,13,"#378d95"),Ne(n,-3,-3,31,8,"#77dbcd");for(let a=0;a<3;a++)et(n,Yr,4,27,1,20+9*a,-19-a*4);et(n,na,2,-24,0,-6,0)}else if(r==="nest"){et(n,oi,6,0,0,0,-30),Ne(n,0,-24,27,12,ta);for(let a=0;a<5;a++)Ne(n,a*9-18,-28,8,3,Ci,a*.2)}else for(let a=0;a<7;a++){let l=(a-3)*10,c=-10-a%3*6;et(n,Yr,4,l,1,l+Je(s+a)*3,c),Ne(n,l+Je(s+a)*3,c,6,5,a%2?"#fff0c7":"#ea635c"),Ne(n,l+Je(s+a)*3,c,3,3,Ci)}o&&Tn(n,o,qr(s*1.25)*15,(r==="pond"?0:r==="nest"?-26:-39)+Je(s*3)*3,.8),n.restore()}function wp(n,e,t,i,r,s){let o=s/1e3;if(i.stop!==2)Hg(n,e,t,i,r,o,i.stop===3);else for(let a=0;a<16;a++){let l=(.22+(a*.216+o*.038)%.68)*t,c=(a*.147+o*.033)%1*e;Ne(n,c,l,4,2,"#fff2b8cc",Je(a+o)),Ne(n,c+8,l+8,3,1.5,"#ffd8e0cc",o)}for(let a=0;a<4;a++){let l=(o*.031+a*.026)%1*e,c=t*(.113+.025*Je(o*.62+a*.4));et(n,"#352d3caa",2,l-10,c+4*Je(o*5+a),l,c+3,l+10,c+4*Je(o*5+a))}}var Xg=n=>n*n*(3-2*n);function Ep(n,e,t,i,r,s,o){let a=e.body/194,l=r*.001,c=l+t.n*2.39,h=e.y-e.label*.48,u=e.x,d=t.nature,p=d?.action,v=!r||t.parked,_=i.phase==="travel",f=8+t.n%4*1.2,x=(l+t.n*3.43)%f/f,g=x<.32||x>.61&&x<.93,m=x<.32?x/.32:x<=.61?1:x<.93?1-(x-.61)/.32:0,y=p?Ai(0,(s-d.start)/1e3):0,M=p||(t.task==="rowing"?"row":t.task==="beaming"?"beam":["growing","queued"].includes(t.task)?"water":t.foundAt!=null&&s-t.foundAt<5600?"trail":null),S=p?s-d.start:M==="trail"?s-t.foundAt:s-t.taskAt,w=p?6e3:M==="row"?7e3:M==="trail"?5600:M==="beam"?4e3:6e3,I=!v&&M?gp(n.canvas.width,n.canvas.height,e,i,M,S,w):null,P=v?0:_?Je(l*1.5)*.12:.034*Je(c*.7)-.25*Xg(m),B=I||{...$s(e,u+54*a+P*e.body),walk:!v&&(_||g),heading:_?qr(l*1.5):x<.4?-1:1,distance:l*e.body*.21},k=e.side===1?e.left:e.right,L=p==="fish"&&e.side&&I&&zg(I.tx-k)<1,H=I?.tx??u+54*a,O=L?wi(n.canvas.width,(I.ty+Hr)/n.canvas.height,i.stop,i.seats.length,e.side)-e.side*Yt(48*a,n.canvas.width*.032):Ai(e.left,Yt(e.right,H+(H>u?1:-1)*a*32)),W=L?I.ty+Yt(33,a*25):wn(e.street,O)-a*31;if(!t.parked){if(i.stop===2){let Y=t.task==="growing"||t.task==="queued"?1-Ai(0,t.taskMs-o)/6e3:t.task==="ripe"?1:t.gift?.1:.48;Wg(n,u-Yt(.43*e.w,.61*e.body),h+21*a,a*(.69+Y*.35),l,Y);for(let j=0;j<3;j++){let te=c*1.65+j*2;Ne(n,u-(94+qr(te)*33)*a,h-(40+Je(te)*29)*a,4*a,3*a,Ci)}}if(i.stop===3){let Y=u-Yt(.39*e.w,.55*e.body),j=h+13*a;n.fillStyle=ta,n.fillRect(Y-5*a,j-45*a,10*a,45*a);let te=t.task==="beaming",ne=i.sites.findIndex(re=>re.place===t.signal);if(te&&ne>=0){let ue=n.canvas.width*(.18+ne*.32),$=n.canvas.height*.135;dl(n,"#fff19677",Y,j-44*a,ue-28,$,ue+28,$),et(n,"#fffacada",3,Y,j-44*a,ue,$)}Ne(n,Y,j-47*a,15*a,15*a,oi),Ne(n,Y,j-47*a,(10+Je(c*4))*a,10*a,te?"#fffbbe":Ci)}if((d?.homes||[]).forEach((Y,j)=>{let te=.51-j*.43,ne=Ai(e.left,Yt(e.right,u+te*e.body));Lh(n,ne,wn(e.street,ne)-(.17+.14*j)*e.body,Yt(a*1.06,e.w/215),Y,c+j,d.visitors?.[j])}),p&&(!I||I.progress>.24)){let Y=u+54*a+B.x,j=h+B.y;if(p==="fish")L?(Ne(n,O,W,21*a,5*a,"#71bfc7"),Ne(n,O,W,14*a,2*a,na)):Lh(n,O,W,a*.76,"pond",l),et(n,oi,Ai(1,2.3*a),Y,j+24*a,O+14*a,W-68*a),et(n,na,Ai(1,a),O+14*a,W-68*a,O+10*a,W),Ne(n,O+10*a,W+Je(l*7)*3*a,4*a,4*a,"#ff5a3a");else if(p==="forage")for(let te=0;te<6;te++){let ne=O+Je(te*1.4)*20*a,re=W-(14+qr(te*1.1)*9)*a;Ne(n,ne,re,13*a,13*a,Yr),Ne(n,ne,re-2*a,5*a,5*a,"#f94b45")}else Lh(n,O,W,a*Yt(.9,.4+y*.09),"garden",l)}if(p==="plant"||t.task==="growing"||t.task==="queued")for(let Y=0;Y<9;Y++){let j=(l*1.45+.41*Y)%1,te=t.task?u-.48*e.body:O;Ne(n,O+(te-O)*j+a*Y,W-Je(j*ea)*44*a,3*a,4*a,"#c5f8ff")}if(t.rescueAt!=null&&s-t.rescueAt<2200&&r){let Y=(s-t.rescueAt)/2200;for(let j=0;j<7;j++){let te=j*.9+c;Ne(n,u+qr(te)*Y*e.body*.52,h+Je(te)*Y*e.body*.34,5*a*(1-Y),4*a*(1-Y),Ci)}}}return B}var Wn="#173732",Ri="#fff3ce",rr="#ffd478",jg="#873d38",Cp="#0b5f54",Zr=n=>String(n).padStart(2,"0"),ia=n=>n[0].toUpperCase()+n.slice(1);function sr(n,e,t,i,r,s=Wn,o=null,a=r*.37){n.beginPath(),n.roundRect(e-i/2,t-r/2,i,r,a),n.fillStyle=s,n.fill(),o&&(n.lineWidth=2,n.strokeStyle=o,n.stroke())}function Hn(n,e,t,i,r,s,o=Ri,a="700",l="Segoe UI, sans-serif"){n.font=a+" "+r+"px "+l,n.textAlign="center",n.textBaseline="middle",n.fillStyle=o,n.fillText(e,t,i,s)}var Ap={lamp:"M-3 -7 Q0 -13 3 -7 M-6 -4 L-4 -7 H4 L6 -4 Z M-5 -2 H5 L4 5 H-4 Z M-6 7 H6",bell:"M-7 4 Q-4 1 -5 -2 A5 5 0 0 1 5 -2 Q4 1 7 4 Z M-2 7 H2 M0 -8 V-9",kite:"M0 -9 L7 -3 L0 5 L-7 -3 Z M0 4 Q-6 9 2 9",scope:"M-8 2 L3 -7 L8 0 L-5 6 Z M-8 6 L-7 8"},fl=new Map;function qg(n,e,t,i,r,s=rr){Ap[e]&&(fl.has(e)||fl.set(e,new Path2D(Ap[e])),n.save(),n.translate(t,i),n.scale(r/12,r/12),n.beginPath(),n.arc(0,0,12,0,Math.PI*2),n.fillStyle=Wn,n.fill(),n.strokeStyle=s,n.lineWidth=1.3,n.stroke(),n.fillStyle=s,n.fill(fl.get(e)),n.stroke(fl.get(e)),n.restore())}function Rp(n,e,t,i){let r=(e.x+t.x)/2,s=(e.y+t.y)/2-70;n.save(),n.lineWidth=3,n.setLineDash([6,10]),n.lineDashOffset=-i/65,n.strokeStyle="#fff0a4",n.beginPath(),n.moveTo(e.x,e.y),n.quadraticCurveTo(r,s,t.x,t.y),n.stroke(),n.restore()}function Yg(n,e,t,i,r){n.save(),n.globalAlpha*=1-r;for(let s=0;s<8;s++){let o=s*Math.PI/4,a=e+i*Math.cos(o)*(r+.3),l=t+i*Math.sin(o)*(r+.3);n.beginPath(),n.moveTo(a,l-10),n.lineTo(a+3,l-2),n.lineTo(a+8,l),n.lineTo(a+2,l+3),n.lineTo(a,l+10),n.lineTo(a-2,l+3),n.lineTo(a-8,l),n.lineTo(a-2,l-2),n.closePath(),n.fillStyle=s%2?Ri:rr,n.fill()}n.restore()}function Ip(n,e,t,{focused:i,name:r,time:s,actual:o,delta:a,dt:l,finale:c,rate:h,hunt:u}){let{x:d,y:p,body:v,label:_,w:f,dense:x}=e,g=Zr(t.n),m=p+v*.39-1,y=x?18:Math.min(23,_*.63),M=Math.ceil(Math.max(0,(t.retryMs-l)/1e3/h)),S=t.parked?"Away":c?u?"\u2605 Winner":t.stamps.length+" saved":t.nature?.action?t.nature.action+" "+Math.ceil(Math.max(0,t.nature.due-o)/1e3/h)+"s":t.task==="growing"||t.task==="ripe"?"!pick":t.task?t.task:t.found?"\u2713 "+t.found:t.rescued?M?M+"s":t.missed?"Miss":t.clue:t.echoMs!=null?"\u21BB "+Math.max(0,Math.ceil((t.echoMs-l)/1e3/h))+"s":t.signal?t.signal:t.gift?t.side==="new"?"Needs pack":"Needs new":"",w=x?S==="Needs pack"?"PACK":S==="Needs new"?"NEW":S:S,I=(!x||i)&&r&&!/^Player \d+$/i.test(r)?r:"",P=w&&!(x&&i&&I),B=x?f-4:Math.min(f-6,Math.max(168,v*1.28)),L=[g,I,P&&w].filter(Boolean).join("  ");if(n.font="700 "+y+"px Segoe UI, sans-serif",n.measureText(L).width>B*1.25&&I){let j=B-(P?n.measureText(w).width:0)-44,te=Array.from(I).slice(0,Math.max(0,Math.floor(j/(y*.61))-1)).join("");L=[g,te?te+"\u2026":"",P&&w].filter(Boolean).join("  ")}let H=Math.min(B,Math.max(45,n.measureText(L).width+22)),O=t.parked?"#4a4c48":i?rr:t.found?Cp:t.rescued?"#1c5249":t.gift?jg:Wn;sr(n,d,m,H,_,O,i?Wn:null,Math.min(11,_/2)),Hn(n,L,d,m,y,H-11,i?Wn:Ri);let W=Math.max(13,Math.min(32,v*.111)),q=d+Math.min(v*.36,f/2-W-1),Y=p-_*.45-v*.33+W*.55;if(qg(n,t.pack,q,Y,W),!x&&!t.gift&&!c&&!t.parked&&v>160&&Zg(n,ia(t.pack),q,Y+W+12,16,98),t.partner&&(!x||i)){let j=d-v*.32;sr(n,j,Y,49,23,Ri,Wn),Hn(n,"+"+Zr(t.partner),j,Y,16,41,Wn)}a>=0&&a<1150&&s&&Yg(n,d,p-_*.5,v*.44,a/1150)}function Zg(n,e,t,i,r,s){let o=Math.min(s,r*e.length*.6+20);sr(n,t,i,o,r+8,Wn),Hn(n,e,t,i,r,o-10)}var Jg=["bell","kite","scope"];function Kg(n,e,t,i,r,s){let o=r.ticket,a=r.phase==="gift"||r.phase==="waiting",l=["!row "+o,"!water "+o+"   !pick "+o,"!beam "+o+" <sign>"][r.stop-1],c=[...r.closed?[]:["!join"],...a?["!gift "+o+" "+r.craft,"!gift "+o+(r.stop===1?" lamp":" pack")]:[],l,"!lend "+o,"!echo "+o].join("   "),h=["!fish "+o,"!plant "+o,"!forage "+o,"!build "+o+" <home>"],u=[...r.chairs?["!trail "+o+" <place>"]:[],...a?h:[],"!me","!help"].join("   "),d=i?30:26,p=s?58:i?106:81,v=s?[[r.dishes+" / 3 dishes",r.habitats+" habitats",r.wins+" / 3 stops"].join("     \xB7     ")]:[c,u],_=Math.min(e-32,s?900:1500);sr(n,e/2,t-p/2-12,_,p,"#132f2df5","#dfb876",20),v.forEach((f,x)=>{let g=t-p-12+p/v.length*(x+.5)+(i?3:2)*(x?-1:1);Hn(n,f,e/2,g,s?d+3:d,_-47,x===0?Ri:rr)})}function $g(n,e,t,i){if(i&&n.huntWinners.length)return"Lantern Hunt   \xB7   "+n.huntWinners.slice(0,6).map(s=>"#"+Zr(s)).join("  ")+(n.huntWinners.length>6?"  +"+(n.huntWinners.length-6):"");if(i)return n.dishes===3?"Three dishes \u2022 The missing cook is home":n.stops.map(s=>s.chairs+"/"+s.target+" chairs").join("     \xB7     ");let r=n.ticket;if(n.showHelp)return"Give one tool  \xB7  Match NEW with PACK or use !echo "+r+"  \xB7  Follow your clue";if(n.phase==="travel")return"On the road  \xB7  Finish your favours before the next stop";if(n.lastEvent&&["gather","build","miss","signal"].includes(n.lastEvent.kind)&&n.elapsedMs-n.lastEvent.at<4800)return n.lastEvent.text;if(e&&!e.parked){let s="#"+Zr(e.n)+(t?"  "+t:"");if(e.nature?.action)return s+"   \xB7   "+{fish:"Fishing for reeds",forage:"Gathering berries",plant:"Growing flowers"}[e.nature.action];if(e.task)return s+"   \xB7   "+{rowing:"Rowing to the ferry",growing:"Growing fruit   \xB7   !pick "+r,ripe:"Fruit ready   \xB7   !pick "+r,queued:"Harvest on the way",beaming:"Lighting the "+e.signal}[e.task];if(e.signal&&!e.rescued)return s+"   \xB7   "+ia(e.guest)+" at the "+e.signal+"   \xB7   !beam "+r+" "+e.signal;let o=e.nature?.items||[];if(o.length>1){let a=o.includes("reed")?o.includes("bloom")?"pond":"nest":"garden";if(!e.nature.homes.includes(a))return s+"   \xB7   "+o.join(" + ")+"   \xB7   !build "+r+" "+a}return e.gift?e.found?s+"   \xB7   "+ia(e.found)+" found   \xB7   "+e.marks+" stamps":e.rescued?s+(e.partner?" + #"+Zr(e.partner):"")+"   \xB7   "+ia(e.guest)+" safe   \xB7   "+e.clue:e.echoMs!=null?s+"   \xB7   Echo rigged for the "+e.guest:s+"   \xB7   Left "+e.gift+"   \xB7   Kept "+e.pack+"   \xB7   Needs "+(e.side==="new"?"PACK":"NEW"):s+"   \xB7   Pack "+e.pack+"   /   New "+n.craft}return n.phase==="waiting"?"Gift the bell for the dog   \xB7   Gift the lamp for the duck":n.seats.some(s=>s.gift)?n.seats.some(s=>s.gift&&!s.rescued&&!s.parked)?"Match NEW with PACK   \xB7   Playing solo?  !echo "+r:Math.floor(n.elapsedMs/7800)%2===1?["Reed + bloom  \u2192  pond","Berry + reed  \u2192  nest","Bloom + berry  \u2192  garden"][Math.floor(n.elapsedMs/15600)%3]+"   \xB7   !build "+r+" "+["pond","nest","garden"][Math.floor(n.elapsedMs/15600)%3]:"Follow the clue beside your wagon   \xB7   "+n.sites.filter(s=>s.found).length+" / "+n.sitesNeeded+" landmarks":"Offer the "+Jg[n.stop-1]+" or the tool you brought"}function Pp(n,e,{w:t,h:i,tall:r,phase:s,dt:o,finale:a,focused:l,name:c}){let h=Math.max(0,Math.ceil(((e.phase==="gift"?e.giftMs:e.stopMs)-o)/1e3/e.rate)),u=Math.floor(h/60)+":"+Zr(h%60),d=r?72:58,p=d/2+12,v=e.phase==="waiting",_=v?"Where the Wagons Were":a?e.ending||"Home for supper":e.title,f=v?"1\u201399 players":a?e.wins+" stops":e.chairs+" / "+e.target+" chairs",x=s==="paused"?"Paused":v?"Ready":a?"Home":u,g=Math.min(t-36,1160);sr(n,t/2,p,g,d,"#14312ef5","#dabc80",d/2);let m=t/2;Hn(n,_,m-g*.26,p,Math.floor(d*.59),g*.41,Ri,"bold","Georgia, serif"),Hn(n,v?"Co-op":a?"Supper":"Ticket "+e.ticket,m+g*.045,p,d*.46,g*.16,rr),Hn(n,f,m+g*.257,p,d*.46,g*.22),Hn(n,x,m+g*.425,p,d*.48,g*.113,h<15&&!v&&!a?"#ffb38a":rr),a||e.sites.forEach(({place:I,clue:P,found:B},k)=>{let L=t*(.18+k*.32),H=i*.157,O=r?26:22,W=(B?"\u2713 ":"")+ia(I)+"  \xB7  "+P,q=Math.min(t*.3,O*W.length*.54+28);sr(n,L,H,q,O+16,B?Cp:Ri,B?rr:"#634225",9),Hn(n,W,L,H,O,q-20,B?Ri:Wn)});let y=$g(e,l,c,a),M=r?27:23,S=Math.min(t-56,M*y.length*.53+58),w=r?123:96;sr(n,m,w,S,M+16,"#fff3d4f5","#725028",16),Hn(n,y,m,w,M,S-24,Wn),Kg(n,t,i,r,e,a)}function Lp(n){let e=document.createElement("canvas"),t=e.getContext("2d",{alpha:!1});e.className="gm-wagons-canvas",e.setAttribute("role","img"),n.replaceChildren(e);let i=matchMedia("(prefers-reduced-motion: reduce)"),r,s,o,a="",l=0,c=0,h=0,u=!1,d=new Map,p=new Map;function v(m){let{scene:y,phase:M}=r,S=y.wagons,{width:w,height:I}=e,P=w<I,B=M==="open"&&S.started&&!globalThis.__wagonsCapture?Math.min(1200,Math.max(0,m-c))*S.rate:0,k=S.elapsedMs+B,L=i.matches?0:k,H=S.phase==="supper"||S.phase==="ended",O=!S.seats.length,W=O?[{n:0,pack:"lamp"}]:S.seats,q=o.filter(ne=>d.get(ne.n)>k),Y=q.find(ne=>ne.n===y.focus)??q.at(-1);bp(t,w,I,{stop:S.stop,finale:H,time:L,plots:o,tall:P,light:S.dishes,won:S.wins>=2}),H||wp(t,w,I,S,o,L);let j=new Map(o.map(ne=>[ne.n,ne]));for(let[ne,re]of o.entries()){let ue=W[ne],$=j.get(ue.partner);$&&!H&&(ue.n===Y?.n||ue.n<$.n&&k-p.get(ue.n)<1300)&&Rp(t,re,$,L)}let te=[];for(let[ne,re]of o.entries()){let ue=W[ne],$=k-(p.get(ue.n)??-1e4),ce=d.get(re.n)>k,se=re.y-re.label*.48,xe=H?null:Ep(t,re,ue,S,L,k,B);ce&&(t.fillStyle="#ffdc8250",t.beginPath(),t.ellipse(re.x,se+re.body*.26,re.body*.56,re.body*.14,0,0,Math.PI*2),t.fill(),t.strokeStyle="#ffe598",t.lineWidth=3,t.stroke());let Pe=H&&ue.stamps?.find(T=>/dog|pup|pip/i.test(T.guest)),E={n:ue.n||1,time:L,stop:S.stop,finale:H,personOffset:xe,plot:H?null:re,found:ue.found,rescueAt:ue.rescueAt,active:!ue.parked,parked:ue.parked,rescued:H?!!ue.stamps?.length:ue.rescued,guest:Pe?.guest??(H?ue.stamps?.[0]?.guest:ue.guest),gift:ue.gift,working:!!(ue.gift&&!ue.rescued)};Rh(t,re.x,se,re.body,{...E,layer:"camp"}),te.push({p:re,a:ue,opts:E,cy:se,focused:ce,delta:$,feet:se+(xe?.y||0)+re.body*.295})}te.sort((ne,re)=>ne.feet-re.feet);for(let{p:ne,opts:re,cy:ue}of te)Rh(t,ne.x,ue,ne.body,{...re,layer:"walker"});for(let{a:ne,p:re,focused:ue,delta:$}of te)O||Ip(t,re,ne,{focused:ue,focus:Y===re,name:s.get(ne.n),time:L,actual:k,delta:$,dt:B,finale:H,craft:S.craft,rate:S.rate,hunt:S.huntWinners.includes(ne.n)});Pp(t,S,{w,h:I,tall:P,phase:M,actual:k,time:L,dt:B,finale:H,focused:Y&&S.seats.find(ne=>ne.n===Y.n),name:s.get(Y?.n)}),l=m}function _(m){h=0,!(u||document.hidden||r?.phase!=="open"||!r.scene.wagons.started||globalThis.__wagonsCapture||i.matches||m-c>1300)&&(m-l>=31&&v(m),h=requestAnimationFrame(_))}function f(){!r||u||document.hidden||(v(performance.now()),!h&&!globalThis.__wagonsCapture&&(h=requestAnimationFrame(_)))}function x(m){if(u)return;let y=m.scene,M=y.wagons,S=y.viewport.portrait,w=r?.scene.wagons;(!w||M.elapsedMs<w.elapsedMs||M.ticket!==w.ticket)&&(d.clear(),p.clear()),(M.elapsedMs!==w?.elapsedMs||r?.phase!==m.phase)&&(c=performance.now());let I=y.focus;I&&(I!==r?.scene.focus||y.locate!==r?.scene.locate||m.turn!==r?.turn)&&d.set(I,M.elapsedMs+4800),M.seats.forEach((k,L)=>{let H=w?.seats[L];H&&(H.rescued!==k.rescued||H.found!==k.found)&&p.set(k.n,M.elapsedMs)}),r=m,s=new Map((y.crew||m.crew||[]).map(k=>[k.number,k.label]));let P=M.ending?4:M.stop,B=P+(S?"t":"w")+M.seats.map(k=>k.n).join(",");B!==a&&(a=B,e.width=S?1080:1920,e.height=S?1920:1080,o=mp(e.width,e.height,M.seats.length?M.seats:[{n:0}],P)),e.setAttribute("aria-label",["Where the Wagons Were",M.title,"Ticket "+M.ticket,M.seats.length+" wagons",M.chairs+" of "+M.target+" chairs",M.ending,...M.commands].filter(Boolean).join(" \xB7 ")),f(),e.dataset.renderer=Th(),e.dataset.ready="true"}function g(){u=!0,cancelAnimationFrame(h),document.removeEventListener("visibilitychange",f),i.removeEventListener("change",f),e.remove(),r=null}return document.addEventListener("visibilitychange",f),i.addEventListener("change",f),{update:x,destroy:g}}var nt=n=>document.getElementById(n);function li(n,e){let t=nt(n);t.textContent!==e&&(t.textContent=e)}var gl={key:"local-1"},Qg=["wide","tall"].map(n=>Lp(nt(n)));globalThis.__wagonsCapture=!0;var tt,Np,ml,Jr=!1,Fp=0,Kr,Dp,Up=["puddle","birch","koala","soup","sprout","toast","pebble","fern","taco","pixel","maple"],e0=[["fish","plant","pond"],["fish","forage","nest"],["plant","forage","garden"]];function t0(n){let e=[];for(let t=2;t<=n;t++){let i={key:"local-"+t};Ft.forEach((r,s)=>{let o=s*ln,a=tt.ticketBase+s,l=t===2?0:t===3?700:(t*7919+s*6101)%60500;function c(_,f,x=""){e.push({at:o+_,player:i,n:t,verb:f,command:("!"+f+" "+a+" "+x).trim()})}c(l,"gift",(t+s)%2?"pack":"new");let h=l+1600+t*193%4e3;t%9===0?c(h,"echo"):s===0?c(h,"row"):s===1?(c(h,"water"),c(h+(t%2?3400:8e3),"pick")):c(h,"beam"),c(h+14900+t*317%8500,"trail");let[u,d,p]=e0[(t+s)%3],v=t===3?1800:(t*3923+s*2131)%(yt-29e3);c(v,u),c(v+9200+t*119%4e3,d),c(v+24e3,"build",p)})}return e.sort((t,i)=>i.at-t.at)}function Dh(n){let e=tt.seats.get(1),{rescued:t,task:i}=e,r=e.nature.action,s=tt.index;for(;ml.length&&ml.at(-1).at<=n;){let{at:o,verb:a,n:l,command:c,player:h}=ml.pop();Jt.tick(tt,{now:o});let u=tt.seats.get(l),d=c;a==="beam"&&(d+=" "+u.signal),a==="trail"&&(d+=" "+Ft[tt.index].sites.find(p=>p[1]===u.clue)?.[0]),Jt.parse(tt,d)&&Jt.act(tt,d,{player:h})}Jt.tick(tt,{now:n}),tt.ending?li("feedback",tt.ending+" \xB7 "+tt.stops.filter(o=>o.won).length+" of 3 stops won. Reset for a new trip."):s!==tt.index?(nt("message").value="",li("feedback","New stop. Give one tool and keep the other.")):!t&&e.rescued?li("feedback","Your "+e.guest+" is safe. Match \u201C"+e.clue+"\u201D to a landmark on the map."):i!=="ripe"&&e.task==="ripe"?li("feedback","Your fruit is ripe. Pick it to bring your guest home."):r&&!e.nature.action&&li("feedback","You brought back a "+e.nature.items.at(-1)+". Collect another material to build a home.")}function ra(){let n=Jt.view(tt),e=n.scene.wagons,t=e.phase==="ended";Qg.forEach((a,l)=>a.update({...n,turn:Fp,phase:Jr?"paused":t?"ended":"open",scene:{...n.scene,crew:Np,focus:1,viewport:{portrait:l===1}}})),li("pause",Jr?"Resume":"Pause"),nt("pause").disabled=t,nt("skip").disabled=tt.t>=vt,li("skip",e.stop===3?"Go to supper":"Next stop"),li("location",e.ending||e.title+" \xB7 Ticket "+e.ticket);let i=e.seats[0],r=Jt.stats(tt,gl,n).personal;li("status",[r.Guest,"Packed "+r.Pack,i.clue&&!i.found?"Clue \xB7 "+i.clue:"",i.signal?"Signal \xB7 "+i.signal:"",i.nature.action?r.Nature:"",...i.nature.items,...i.nature.homes].filter(Boolean).join("  /  "));let s=[...Jt.playerChoices(tt,gl).map(a=>a.cmd),"!me","!help"],o=s.join(",");if(Dp!==o){Dp=o,nt("message").placeholder=s[0];let a=s.map(h=>{let u=document.createElement("button");return u.type="button",u.textContent=h,u.onclick=()=>Op(h),u}),l=document.activeElement,c=nt("choices").contains(l);nt("choices").replaceChildren(...a),c&&(a.find(h=>h.textContent===l.textContent)||a[0]).focus({preventScroll:!0})}}function Op(n){let e=n.trim().toLowerCase().replace(/\s+/g," ");if(!e)return;let i=Jt.query(tt,gl,e);if(!i)if(e==="!join")i="You already have wagon #1.";else if(!Jt.parse(tt,e))i="Unknown command. Try an action below or type !help.";else{let r=Jt.act(tt,e,{player:gl});i=r.error||r.note}Fp++,nt("feedback").textContent=i,ra()}function Uh(){let n=Number(document.querySelector("[name=players]:checked").value);tt=Jt.create({now:0,random:()=>.48}),Np=Array.from({length:n},(e,t)=>(Jt.join(tt,{key:"local-"+(t+1)}),{number:t+1,label:t?Up[t%Up.length]+(t+13):"You"})),ml=t0(n),Dh(n>1?4800:0),Jr=!1,Kr=performance.now(),nt("message").value="",nt("feedback").textContent="Give the bell for a dog or the lamp for a duck. Choose a command or type your own.",ra()}nt("chat").onsubmit=n=>{n.preventDefault(),Op(nt("message").value),nt("message").value="",nt("message").focus()};nt("reset").onclick=Uh;document.querySelectorAll("[name=players]").forEach(n=>n.onchange=Uh);nt("pause").onclick=()=>{Jr=!Jr,Kr=performance.now(),ra()};nt("skip").onclick=()=>{Dh((tt.index+1)*ln),Kr=performance.now(),ra()};document.querySelectorAll("[data-expand]").forEach(n=>{n.onclick=async()=>{let e=nt(n.dataset.expand).firstElementChild;try{await e.requestFullscreen()}catch{e.classList.add("expanded"),nt("close").hidden=!1,nt("close").focus()}}});nt("close").onclick=()=>{document.querySelector(".expanded")?.classList.remove("expanded"),nt("close").hidden=!0};document.addEventListener("keydown",n=>{n.key==="Escape"&&nt("close").click()});document.addEventListener("visibilitychange",()=>Kr=performance.now());function Bp(n){let e=n-Kr;!document.hidden&&!Jr&&tt.t<qn&&e>=32&&(Kr=n,Dh(Math.min(qn,tt.now+Math.min(e,250)*Number(nt("speed").value))),ra()),requestAnimationFrame(Bp)}Uh();requestAnimationFrame(Bp);})();
