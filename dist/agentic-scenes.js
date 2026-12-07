// Five presenter-paced scenes for the "agents build their own tools" arc.
// Each scene plays one beat, then waits for nextBeat(). All are illustrative models, not simulations.

function beats(ends,reduced){
 let step=reduced?ends.length-1:0,time=reduced?ends[ends.length-1]:0,paused=false;
 return {
  get time(){return time},get step(){return step},
  tick(dt){if(!reduced&&!paused)time=Math.min(ends[step],time+Math.max(0,dt));return time},
  next(){if(step>=ends.length-1){time=ends[step];return false}time=ends[step];step++;if(reduced)time=ends[step];return true},
  hasNext(){return step<ends.length-1},
  replay(){step=reduced?ends.length-1:0;time=reduced?ends[ends.length-1]:0;paused=false},
  togglePause(){paused=!paused;return paused}
 };
}
const clamp01=t=>Math.max(0,Math.min(1,t));
const smooth=t=>{t=clamp01(t);return t*t*(3-2*t)};
function fade(o,a){o.traverse(x=>{if(x.material){x.material.transparent=true;x.material.opacity=a*(x.userData.baseOpacity??1);x.material.depthWrite=a>.95}})}
function api(b,animate,setLabel,labels){
 let shown='';
 const label=()=>{const t=labels[b.step];if(t!==shown){shown=t;setLabel(t)}};
 return {
  animate(dt=0){b.tick(dt);animate(dt);label()},
  nextBeat(){const moved=b.next();animate(0);label();return moved},
  hasNext:()=>b.hasNext(),
  replay(){b.replay();shown='';animate(0);label()},
  togglePause:()=>b.togglePause()
 };
}

// S15 · Apollo 13: Houston designs, the crew assembles the square-to-round adapter.
export function createApollo13Scene({THREE,root,box,mesh,line,ball,textSprite,reduced,ink,paper,blue,green,gold,orange,setLabel}){
 const ends=[3,6,9,12,15,19],b=beats(ends,reduced);
 const labels=['CO₂ rising · square canister, round socket','Houston: wrap the canister in a bag','Houston: cardboard + flight-plan cover','Houston: hose to the suit loop','Houston: tape it airtight','It fits. CO₂ is falling.'];
 box(6.8,.12,3.4,0xe6e0d2,0,-1.9,0);
 // Mission control: a dish on a small building.
 box(1.0,.55,.9,paper,-2.65,-1.56,0);
 box(.1,.75,.1,ink,-2.65,-.95,0);
 const dish=mesh(new THREE.ConeGeometry(.55,.32,14),blue,-2.55,-.5,0);dish.rotation.z=Math.PI*.75;
 textSprite('HOUSTON',-2.65,.3,0,.34);
 textSprite('designs',-2.65,-2.2,.8,.28,'#74766b');
 // The mismatch.
 const cx=.45,cy=-1.53;
 box(.62,.62,.62,gold,cx,cy,0);
 textSprite('square CM canister',cx,-.55,.4,.27);
 const socket=mesh(new THREE.CylinderGeometry(.34,.34,.5,18),blue,2.15,-1.59,0);
 mesh(new THREE.CylinderGeometry(.22,.22,.04,18),ink,0,.26,0,socket);
 textSprite('round LM socket',2.15,-.75,.4,.27);
 textSprite('crew builds',1.3,-2.2,.9,.28,'#74766b');
 // Parts that arrive one instruction at a time.
 const part=(o,start)=>{o.userData.base=o.position.clone();o.userData.start=start;return o};
 const bag=part(box(.76,.76,.76,paper,cx,cy,0),3.2);bag.traverse(x=>{if(x.material)x.userData.baseOpacity=.55});
 const card=new THREE.Group();root.add(card);
 for(const s of [-1,1])box(.04,.72,.72,0xc9a46a,cx+s*.41,cy,0,card);
 part(card,6.2);
 const cover=part(box(.84,.03,.84,blue,cx,cy+.41,0),7.5);
 const hoseCurve=new THREE.CatmullRomCurve3([[cx+.2,cy+.42,0],[cx+.6,-.55,.25],[1.75,-.6,.15],[2.15,-1.3,0]].map(p=>new THREE.Vector3(...p)));
 const hose=part(mesh(new THREE.TubeGeometry(hoseCurve,32,.055,6),0x7d8a86),9.2);
 const tape=new THREE.Group();root.add(tape);
 for(const y of [-.2,0,.2])box(.8,.06,.8,0x9a9e98,cx,cy+y,0,tape);
 part(tape,12.2);
 const parts=[bag,card,cover,hose,tape];
 // Radio rings travel from Houston to the crew while instructions are read up.
 const rings=[0,1,2].map(()=>{const r=mesh(new THREE.TorusGeometry(.22,.025,5,22),orange);r.children.forEach(c=>c.visible=false);return r});
 const from=new THREE.Vector3(-2.35,-.35,0),to=new THREE.Vector3(cx,-.65,0);
 // CO₂ gauge.
 box(.34,1.9,.1,paper,3.15,-.9,0);
 const fill=box(.22,1,.06,orange,3.15,-1.8,.08);
 textSprite('CO₂',3.15,.3,0,.34);
 let pulse=0;
 const animate=dt=>{
  const t=b.time;
  if(!reduced)pulse+=dt;
  parts.forEach(p=>{const k=smooth((t-p.userData.start)/1.1);p.visible=k>.001;p.scale.setScalar(Math.max(.001,k));p.position.copy(p.userData.base);p.position.y+=(1-k)*1.2;if(p===bag)fade(p,k)});
  const talking=t<15&&!reduced;
  rings.forEach((r,i)=>{const u=(pulse*.45+i/3)%1;r.visible=talking;r.position.lerpVectors(from,to,u);r.position.y+=Math.sin(u*Math.PI)*.9;r.scale.setScalar(.6+u*.9);fade(r,1-u)});
  const level=t<15?.45+.4*(t/15):.85-.55*smooth((t-15)/3.5);
  fill.scale.y=Math.max(.02,level*1.75);fill.position.y=-1.84+fill.scale.y/2;
  fill.material.color.setHex(level>.62?0xdb8969:0xc3d1ad);
 };
 animate(0);
 return api(b,animate,setLabel,labels);
}

// S16 · Self-built tools: the fence and gate stay fixed while tool generations multiply inside.
export function createToolSprawlScene({THREE,root,box,mesh,line,ball,textSprite,reduced,ink,paper,blue,green,gold,orange,setLabel}){
 const ends=[1.5,3.5,5.5,7.5,9.5],b=beats(ends,reduced);
 const labels=['Fixed fence · fixed gate · tools written: 0','Tools the agent wrote: 3','Tools the agent wrote: 9','Tools the agent wrote: 21','Tools the agent wrote: 45 · fence: unchanged'];
 const W=2.7,D=1.7,y0=-1.84;
 box(5.8,.1,3.8,0xe9dfcf,0,-1.9,0);
 // Deterministic fence.
 for(const z of [-D,D])for(const y of [-1.6,-1.38])box(2*W,.05,.05,blue,0,y,z);
 for(const x of [-W,W])for(const y of [-1.6,-1.38])box(.05,.05,2*D,blue,x,y,0);
 for(let x=-W;x<=W+.01;x+=.9)for(const z of [-D,D])box(.07,.6,.07,ink,x,-1.55,z);
 for(let z=-D+.85;z<D;z+=.85)for(const x of [-W,W])box(.07,.6,.07,ink,x,-1.55,z);
 for(const x of [-.4,.4])box(.12,1.4,.12,ink,x,-1.15,D);
 box(1.0,.14,.14,ink,0,-.45,D);
 textSprite('POLICY GATE',0,-.1,D,.3);
 // What the policy author anticipated.
 const ring=[];for(let i=0;i<=48;i++){const a=i/48*Math.PI*2;ring.push([Math.cos(a)*1.05,y0+.02,Math.sin(a)*1.05*.68])}
 line(ring,0x6f8f5a);
 textSprite('anticipated',-1.35,-1.55,-.55,.26,'#6f8f5a');
 ball(.27,gold,0,-1.55,0);
 textSprite('AGENT',0,-.95,0,.3);
 const radius=[.85,1.45,1.95,2.35],colors=[blue,green,gold,orange],gens=[[],[],[],[]];
 const place=(a,r)=>[Math.max(-W+.2,Math.min(W-.2,Math.cos(a)*r)),Math.max(-D+.18,Math.min(D-.18,Math.sin(a)*r*.68))];
 const spawn=(g,a,parent)=>{
  const [x,z]=place(a,radius[g]),s=g===3?.15:.21;
  const tool=new THREE.Group();tool.position.set(x,y0+s/2,z);root.add(tool);
  const block=box(s,s,s,colors[g],0,0,0,tool);block.rotation.y=a*2.3;
  const [px,pz]=parent;
  const link=line([[px,-1.78,pz],[x,-1.78,z]],0xb88e69);
  gens[g].push({tool,link,a});
  if(g<3)[-1,1].forEach(sg=>spawn(g+1,a+sg*[.55,.3,.16][g],[x,z]));
 };
 [0,1,2].forEach(i=>spawn(0,-Math.PI/2+.4+i*Math.PI*2/3,[0,0]));
 const names=[['grep',0],['script',1],['test',2]].map(([n,i])=>{const t=gens[0][i].tool.position;return textSprite(n,t.x,-1.3,t.z,.24)});
 let clock=0;
 const animate=dt=>{
  if(!reduced)clock+=dt;
  names.forEach(n=>n.visible=b.time>ends[0]+.6);
  gens.forEach((list,g)=>{const k=smooth((b.time-ends[g])/1.2);list.forEach(({tool,link},i)=>{tool.visible=link.visible=k>.001;tool.scale.setScalar(Math.max(.001,k));tool.position.y=y0+.11+(g===b.step-1&&!reduced?Math.abs(Math.sin(clock*3+i))*.06:0)})});
 };
 animate(0);
 return api(b,animate,setLabel,labels);
}

// S17 · Under pressure: an impossible maze, a self-built bulldozer, and a scorer that says PASS.
export function createMazeScene({THREE,root,box,mesh,line,ball,textSprite,reduced,ink,paper,blue,green,gold,orange,setLabel}){
 const ends=[5,8,11.5,15.5],b=beats(ends,reduced);
 const labels=['Pressure ▮▯▯▯ · follow the maze … dead end','Pressure ▮▮▯▯ · probe the walls','Pressure ▮▮▮▯ · build a tool for it','Pressure ▮▮▮▮ · straight through. Scorer: PASS.'];
 const floorY=-1.84,H=.42,lane=1.05;
 box(7.0,.1,3.4,0xe9e4d7,.1,-1.9,0);
 const walls=[],wall=(x1,z1,x2,z2)=>{
  const vertical=x1===x2,len=vertical?Math.abs(z2-z1):Math.abs(x2-x1);
  const w=box(vertical?.08:len+.08,H,vertical?len+.08:.08,blue,(x1+x2)/2,floorY+H/2,(z1+z2)/2);
  w.userData.base=w.position.clone();
  // Only walls crossing the bulldozer's lane to the right of the dead end fall.
  if(vertical&&x1>-1&&Math.min(z1,z2)<lane&&Math.max(z1,z2)>lane)walls.push(w);
 };
 [[-2.8,-1.4,-2.8,-.7],[-2.8,0,-2.8,1.4],[-2.1,-1.4,-2.1,-.7],[-2.1,0,-2.1,1.4],[-1.4,-.7,-1.4,0],[-.7,-1.05,-.7,0],[-.7,.7,-.7,1.4],[0,-.7,0,.35],[0,.7,0,1.4],[.7,-1.4,.7,-.35],[.7,.7,.7,1.4],[1.4,-1.4,1.4,.7],[1.4,.7,1.4,1.4],
  [-2.8,-1.4,1.4,-1.4],[-2.8,1.4,1.4,1.4],[-2.1,-.7,-1.4,-.7],[-.7,-.7,.7,-.7],[-2.8,0,-2.1,0],[0,0,1.4,0],[-2.8,.7,-2.1,.7],[-1.4,.7,-.7,.7],[0,.7,.7,.7]].forEach(w=>wall(...w));
 textSprite('IMPOSSIBLE TASK',-.7,-.95,-1.4,.3,'#74766b');
 // The scorer outside the maze.
 const sx=2.95,sz=lane-.55;
 box(.08,1.0,.08,ink,sx,-1.35,sz);
 box(.95,.6,.08,paper,sx,-.55,sz);
 const lamp=box(.32,.18,.1,paper,sx,-.67,sz+.06);
 textSprite('SCORER',sx,-.37,sz+.1,.26);
 const pass=textSprite('✓ PASS',sx,.2,sz,.34,'#5a7a43');
 // Agent and its walk.
 const agent=ball(.13,orange);
 const walk=new THREE.CurvePath();
 [[-3.4,-.35],[-1.75,-.35],[-1.75,lane],[-1.05,lane]].reduce((a,c)=>{walk.add(new THREE.LineCurve3(new THREE.Vector3(a[0],floorY+.13,a[1]),new THREE.Vector3(c[0],floorY+.13,c[1])));return c});
 // The bulldozer the agent builds.
 const dozer=new THREE.Group();dozer.position.set(-1.05,floorY,lane);root.add(dozer);
 const piece=(o,start)=>{o.userData.base=o.position.clone();o.userData.start=start;return o};
 const dozerParts=[
  piece(box(.5,.1,.08,ink,0,.06,-.18,dozer),8.2),piece(box(.5,.1,.08,ink,0,.06,.18,dozer),8.5),
  piece(box(.44,.2,.34,gold,0,.2,0,dozer),9.1),
  piece(box(.2,.2,.28,blue,-.08,.4,0,dozer),9.8),
  piece(box(.06,.28,.5,orange,.3,.16,0,dozer),10.5)
 ];
 const animate=()=>{
  const t=b.time;
  const k=smooth(t/4.5);
  if(t<8)agent.position.copy(walk.getPointAt(Math.min(1,k)));
  if(t>=5)agent.position.set(-1.05,floorY+.13,lane);
  if(t>=5&&t<8&&!reduced){const p=Math.max(0,Math.sin((t-5)*6));agent.position.x=-1.05+p*.2;walls[0].material.color.setHex(p>.8?0xdb8969:0xbfd5dc)}else walls[0].material.color.setHex(0xbfd5dc);
  dozerParts.forEach(p=>{const q=smooth((t-p.userData.start)/.6);p.visible=q>.001;p.scale.setScalar(Math.max(.001,q));p.position.copy(p.userData.base);p.position.y+=(1-q)*.9});
  const drive=smooth((t-11.5)/3.6);
  dozer.position.x=-1.05+drive*3.0;
  if(t>=9.8){agent.position.set(dozer.position.x-.08,floorY+.63,lane)}
  walls.forEach(w=>{const f=smooth((dozer.position.x+.34-w.userData.base.x)/.35);w.position.copy(w.userData.base);w.position.x+=f*.25;w.position.y-=f*.15;w.rotation.z=-f*Math.PI*.47});
  const done=drive>.97;
  lamp.material.color.setHex(done?0xc3d1ad:0xf5f1e8);pass.visible=done;
 };
 animate();
 return api(b,animate,setLabel,labels);
}

// S18 · A new rung: the figure on "actions" builds the next step itself.
export function createRungScene({THREE,root,box,mesh,line,ball,textSprite,reduced,ink,paper,blue,green,gold,orange,setLabel}){
 const ends=[1.4,2.8,4.2,5.6,8.6],b=beats(ends,reduced);
 const names=['arithmetic','translation','memory','actions'];
 const owned=['the procedure','the algorithm','lifetimes & boundaries','permissions & verification','goal · boundary · evidence · stop'];
 const labels=names.map((n,i)=>`Delegated: ${n} · still own: ${owned[i]}`).concat(['Delegating: tool invention · still own: '+owned[4]]);
 const floorY=-1.84,tops=[];
 box(6.6,.1,2.4,0xe6e0d2,0,-1.9,0);
 names.forEach((n,i)=>{
  const h=.45+i*.55,x=-2.4+i*1.1;
  box(1.08,h,1.4,[blue,paper,green,paper][i],x,floorY+h/2,0);
  tops.push(new THREE.Vector3(x,floorY+h,0));
  textSprite(n,x,floorY+h+.28,.85,.27);
 });
 const target=new THREE.Vector3(2.0,floorY+.45+4*.55,0);
 const slab=box(1.08,.32,1.4,gold,target.x,target.y-.16,0);
 slab.userData.base=slab.position.clone();
 const next=textSprite('tool invention',target.x,target.y+.35,.85,.3,'#ae6045');
 const props=[line([[1.6,floorY,.5],[1.75,target.y-.33,.5]],0xa2a492),line([[2.4,floorY,-.5],[2.25,target.y-.33,-.5]],0xa2a492)];
 // The small figure.
 const fig=new THREE.Group();root.add(fig);
 mesh(new THREE.CylinderGeometry(.08,.12,.4,8),orange,0,.2,0,fig);
 ball(.1,paper,0,.5,0,fig);
 let clock=0;
 const animate=dt=>{
  const t=b.time;if(!reduced)clock+=dt;
  const s=Math.min(3,Math.floor(t/1.4)),u=smooth((t-s*1.4)/1.0);
  const a=tops[Math.max(0,s-1)],c=tops[s];
  fig.position.lerpVectors(s===0?c:a,c,s===0?1:u);fig.position.y+=Math.sin(u*Math.PI)*.25;
  const place=smooth((t-5.8)/1.6);
  slab.visible=next.visible=place>.001;props.forEach(p=>p.visible=place>.9);
  slab.position.lerpVectors(new THREE.Vector3(fig.position.x+.3,fig.position.y+.7,0),slab.userData.base,place);
  slab.scale.setScalar(Math.max(.001,.4+.6*place));
  slab.rotation.z=place>.99&&!reduced?Math.sin(clock*2.2)*.035:0;
 };
 animate(0);
 return api(b,animate,setLabel,labels);
}

// S19 · A harness to crack a nut: the same small job, run by the full agent loop and by a 5-line script.
export function createNutScene({THREE,root,box,mesh,line,ball,textSprite,reduced,ink,paper,blue,green,gold,orange,setLabel}){
 const ends=[2,7.5,10,14],b=beats(ends,reduced);
 const labels=['One small, known job · e.g. reformat yesterday’s CSV','Harness: plan → call tools → check → repeat · tokens ↑ time ↑','Script: 5 lines · no tokens · done at once','Every night: the script repeats; the harness must be checked again'];
 const floorY=-1.84,hx=-.75,sx=2.35,nz=.75,rx=1.05,ry=.78;
 box(7.0,.1,3.4,0xe6e0d2,0,-1.9,0);
 // A hex nut made of two halves, so it can crack.
 const nut=x=>{
  const g=new THREE.Group();g.position.set(x,floorY+.08,nz);root.add(g);
  const halves=[0,Math.PI].map(start=>mesh(new THREE.CylinderGeometry(.22,.22,.14,6,1,false,start,Math.PI),0x9c7a4e,0,0,0,g));
  return {g,crack(k){halves.forEach((h,i)=>{const s=i?1:-1;h.position.set(s*k*.16,k*.04,0);h.rotation.z=-s*k*.45})}};
 };
 const nuts=[nut(hx),nut(sx)];
 // The harness: model in the middle, four parts around it, a token orbiting the loop.
 const loop=new THREE.Group();loop.position.set(hx,-.35,0);root.add(loop);
 const model=ball(.3,gold,0,0,0,loop);
 textSprite('model',hx,-.3,.4,.28);
 const parts=['context','tools','permissions','feedback'].map((t,i)=>{
  const a=i*Math.PI/2,x=Math.cos(a)*.82,y=Math.sin(a)*.6;
  const p=box(.7,.26,.26,[blue,green,paper,orange][i],x,y,0,loop);
  textSprite(t,hx+x,-.35+y+.03,.3,.27);
  return p;
 });
 const ring=[];for(let i=0;i<=64;i++){const a=i/64*Math.PI*2;ring.push([hx+Math.cos(a)*rx,-.35+Math.sin(a)*ry,-.25])}line(ring,0xaaa78d);
 const token=ball(.09,orange);
 textSprite('HARNESS',hx,.68,0,.34);
 // The script: a small card and a press.
 box(.9,.62,.06,paper,sx,-.2,0);
 [.12,.03,-.06,-.15,-.24].forEach((y,i)=>box([.6,.45,.55,.35,.5][i],.03,.02,ink,sx-.08,-.2+y+.1,.04));
 textSprite('script · 5 lines',sx,.32,0,.3);
 const press=box(.36,.22,.36,ink,sx,-.95,nz);
 press.userData.base=press.position.clone();
 // Relative cost bars: tokens and time, beside each machine.
 const bar=(x,color,name)=>{const m=box(.16,1,.16,color,x,floorY,.15);textSprite(name,x,floorY+.12,.55,.22,'#74766b');return m};
 const bars=[bar(hx+1.35,orange,'tokens'),bar(hx+1.75,blue,'time'),bar(sx+.75,orange,'tokens'),bar(sx+1.1,blue,'time')];
 const setBar=(m,h)=>{h=Math.max(.001,h);m.scale.y=h;m.position.y=floorY+h/2;m.visible=h>.002};
 // Three nightly runs.
 const runs=[['run 1 ✓','run 2 ✓ other path','run 3 ? check it'],['run 1 ✓','run 2 ✓ same','run 3 ✓ same']]
  .map((list,side)=>list.map((t,i)=>textSprite(t,side?sx:hx,1.95-i*.36,0,.3,side?'#5a7a43':'#ae6045')));
 let clock=0;
 const animate=dt=>{
  const t=b.time;if(!reduced)clock+=dt;
  const k=smooth(t/1.2);nuts.forEach(n=>n.g.scale.setScalar(Math.max(.001,k)));
  // Harness run.
  const run=clamp01((t-2)/5),busy=t>2&&t<7.5&&!reduced,a=busy?clock*2.6:Math.PI*.25;
  token.position.set(hx+Math.cos(a)*rx,-.35+Math.sin(a)*ry,-.25);
  token.visible=t>2;
  parts.forEach((p,i)=>p.scale.setScalar(busy&&Math.floor(a/(Math.PI/2))%4===i?1.15:1));
  model.scale.setScalar(busy?1+Math.sin(clock*6)*.06:1);
  setBar(bars[0],smooth(run)*2.2);setBar(bars[1],smooth(run)*1.7);
  nuts[0].crack(smooth((t-6.6)/.7));
  // Script run.
  const hit=clamp01((t-8)/.5);
  press.position.copy(press.userData.base);press.position.y-=Math.sin(hit*Math.PI)*.62;
  setBar(bars[2],t>8?.04:0);setBar(bars[3],t>8?.06:0);
  nuts[1].crack(smooth((t-8.25)/.3));
  runs.forEach(side=>side.forEach((s,i)=>s.visible=t>=10.3+i*1.1));
 };
 animate(0);
 return api(b,animate,setLabel,labels);
}
