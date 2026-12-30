import * as THREE from 'three';
import {rng, toon, box, cyl, sign, paintTex} from './kit.js';
import {character} from './char.js';

export const at=(o,x,y,z,ry=0)=>{o.position.set(x,y,z);o.rotation.y=ry;return o;};
export function car(color='#c43d32',{seed=1,lights=false}={}) {
  const g=new THREE.Group();
  g.add(box(4.2,.9,1.8,color,{y:.75,thick:.03}));
  g.add(box(2.3,.75,1.65,color,{x:-.2,y:1.55,thick:.03}));
  for(const z of [-.84,.84]) g.add(box(1.9,.5,.02,'#8fc3dd',{x:-.2,y:1.58,z,thick:.01}));
  for(const [x,z] of [[1.35,.9],[-1.35,.9],[1.35,-.9],[-1.35,-.9]]) {
    const w=cyl(.42,.42,.3,'#2b2b2e',{x,y:.42,z,seg:14,thick:.02});w.rotation.x=Math.PI/2;g.add(w);
  }
  return g;
}
export function bus(){const g=new THREE.Group();g.add(box(9,2.6,2.4,'#2f6db3',{y:1.7,thick:.03}));for(const z of [-1.22,1.22]) for(let i=0;i<7;i++)g.add(box(.9,.6,.02,'#8fc3dd',{x:-3.6+i*1.2,y:2.2,z,thick:.01}));return g;}
export function tree(s=1,seed=1){
  const g=new THREE.Group(),r=rng(seed);
  g.add(cyl(.12*s,.18*s,2.2*s,'#6b4430',{y:1.1*s}));
  for(let i=0;i<6;i++){
    const m=new THREE.Mesh(new THREE.IcosahedronGeometry((.7+r()*.4)*s,1),toon(['#4f8a4a','#5f9e4f','#3f7a45','#6aa84f'][i%4]));
    m.position.set((r()-.5)*1.2*s,(2.4+r())*s,(r()-.5)*1.2*s);g.add(m);
  }
  return g;
}
export const bench=()=>{const g=new THREE.Group();g.add(box(2,.1,.5,'#8a5a3b',{y:.5}),box(2,.4,.08,'#8a5a3b',{y:.8,z:-.24}));return g;};
export const barrel=(c='#2f6db3')=>{const g=new THREE.Group();g.add(cyl(.38,.38,1.1,c,{y:.55,seg:14}));return g;};
export const cone=()=>{const g=new THREE.Group();g.add(cyl(.02,.22,.6,'#f07a2b',{y:.3,seg:12}),box(.5,.05,.5,'#f07a2b',{y:.03}));return g;};
export function crane(h=40){const c=new THREE.Group();c.add(cyl(.9,.9,h,'#f2c12e',{y:h/2,seg:8}),box(22,.8,.8,'#f2c12e',{x:7,y:h,thick:.02}));return c;}
export function shopFront(name,color,seed=1){
  const s=new THREE.Group();
  s.add(box(7,3,.3,color,{y:1.5,thick:.02}));
  s.add(box(4.4,1.8,.05,'#9fd0e6',{x:-.8,y:1.5,z:.18,thick:.015}));
  s.add(sign(name,4.5,.8,{bg:'#f2e6cc',w:640,h:128,font:'bold 84px Arial'}));
  s.children[s.children.length-1].position.set(0,3.8,.25);
  return s;
}
export function rug(w,d,c1='#a8433a',c2='#e0b04a'){
  const tex=paintTex(c1,{seed:3,stains:4,stripes:(ctx,W,H)=>{ctx.strokeStyle=c2;ctx.lineWidth=14;ctx.strokeRect(20,20,W-40,H-40);}});
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,.03,d),toon('#ffffff',tex));m.position.y=.07;return m;
}
export function desk(w=2.2,c='#8a5a3b'){const s=new THREE.Group();s.add(box(w,.1,1,c,{y:.95}),box(.6,.85,.9,new THREE.Color(c).multiplyScalar(.85).getStyle(),{x:w/2-.35,y:.45}),box(.08,.9,.9,c,{x:-w/2+.06,y:.45}));return s;}
export function chair(c='#5a3a26'){const s=new THREE.Group();s.add(box(.5,.06,.5,c,{y:.48}),box(.5,.55,.06,c,{y:.78,z:-.22}));return s;}
export const mug=(c='#e0533d')=>cyl(.05,.045,.11,c,{y:.055,seg:10,thick:.005});
export function deskLamp(){const s=new THREE.Group();s.add(cyl(.12,.14,.04,'#2f5d62',{y:.02}),cyl(.02,.02,.5,'#2f5d62',{y:.27}),cyl(.06,.16,.18,'#2f5d62',{y:.55,x:.08}));return s;}
export function papers(n=6,seed=1){const s=new THREE.Group(),r=rng(seed);for(let i=0;i<n;i++){const p=box(.3,.005,.4,'#f7f0de',{x:(r()-.5)*.8,y:i*.006,z:(r()-.5)*.5,thick:.003});s.add(p);}return s;}
export function poster(text,w=1.2,h=1.6,bg='#e6d39a'){return sign(text,w,h,{bg,w:300,h:400,font:'bold 70px Arial'});}
export function wallClock(){const c=new THREE.Group();c.add(cyl(.35,.35,.06,'#f7f0de',{seg:24,thick:.02}),box(.03,.22,.02,'#351f22',{y:.08,z:.04,thick:.001}));return c;}
export function filingCabinet(c='#7d8a8f'){const s=new THREE.Group();s.add(box(.7,1.5,.7,c,{y:.75}));for(let i=0;i<3;i++)s.add(box(.3,.05,.05,'#cfcfcf',{y:.35+i*.45,z:.37,thick:.004}));return s;}
export function bookshelfs(seed=1,w=2.4,h=2.6){const s=new THREE.Group();s.add(box(w,h,.45,'#7a4f33',{y:h/2}));return s;}
export function bookshelf(seed=1,w=2.4,h=2.6){return bookshelfs(seed,w,h);}
export function phone(){const s=new THREE.Group();s.add(box(.3,.1,.25,'#2b2b2e',{y:.05}),box(.32,.06,.08,'#2b2b2e',{y:.14}));return s;}
export function radio(){const s=new THREE.Group();s.add(box(.6,.35,.3,'#6b4a36',{y:.18}),box(.2,.08,.02,'#f2c12e',{x:.15,y:.22,z:.16,thick:.003}));return s;}
export function tvMonitor(text='STORM'){const s=new THREE.Group();s.add(box(.9,.7,.6,'#3a3a3f',{y:.35}),sign(text,.72,.52,{bg:'#7fb3cf',w:256,h:180,font:'bold 54px Arial',border:false}));s.children[1].position.z=.31;return s;}
export function ladder(h=3){const s=new THREE.Group();s.add(box(.06,h,.06,'#d9a441',{x:-.25,y:h/2}),box(.06,h,.06,'#d9a441',{x:.25,y:h/2}));for(let i=1;i<h/.35;i++)s.add(box(.5,.04,.04,'#d9a441',{y:i*.35,thick:.004}));return s;}
export function toolbox(){const s=new THREE.Group();s.add(box(.7,.35,.35,'#c43d32',{y:.18}),box(.4,.05,.05,'#2b2b2e',{y:.42}));return s;}
export function pallet(){const h=new THREE.Group();for(let i=0;i<5;i++)h.add(box(.2,.05,1.2,'#b98a52',{x:-.48+i*.24,y:.17,thick:.01}));return h;}
export function beamStack(n=4,len=6){const h=new THREE.Group();for(let i=0;i<n;i++)h.add(box(len,.3,.35,'#8d9199',{y:.2+i*.32,z:(i%2)*.4-.2,thick:.02}));return h;}
export function crowd(n,x0,x1,z,seed=1,chars=[]){const g=new THREE.Group(),r=rng(seed),pals=['engineer','student','clerk','official','red','teal','mustard','pink','navy'];for(let i=0;i<n;i++){const c=character({palette:pals[Math.floor(r()*pals.length)],seed:seed*100+i,hat:['none','cap','bowler','top'][Math.floor(r()*4)]});c.position.set(x0+(x1-x0)*(i+r()*.6)/n,.25,z+(r()-.5)*1.6);g.add(c);chars.push(c);}return g;}
