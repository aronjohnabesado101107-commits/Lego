import * as THREE from 'three';
import {rng, box, cyl, sign, ground} from './kit.js';
import {character} from './char.js';
import * as P from './props.js';

export function dressStreet(W,ox,{lit=false,seed=1,chars=[],avoid=[]}={}) {
  const r=rng(seed);
  for(let i=-5;i<=5;i++){
    if(avoid.some(x=>Math.abs(ox+i*11-x)<4.5)) continue;
    W.add(P.at(P.tree(1.1,seed+i),ox+i*11+2,.25,7));
  }
  for(let i=-5;i<=5;i+=2){
    const car=P.car(['#c43d32','#2f6db3','#4f8a4a','#d9a441'][Math.abs(i)%4],{seed:i,lights:lit});
    car.position.set(ox+i*10,0,10); W.add(car);
  }
  for(let i=0;i<18;i++){
    const c=character({palette:['engineer','student','clerk','official','red','teal','mustard','pink','navy'][Math.floor(r()*9)],hat:['none','cap','bowler','top'][Math.floor(r()*4)],seed:seed*50+i});
    c.position.set(ox-70+r()*140,.25,i%2?4.6+r():17+r()); W.add(c);chars.push(c);
  }
  return ()=>{};
}

export function dressBeach(W,ox,chars=[]){
  for(let i=-4;i<=4;i++) W.add(P.at(P.tree(.8,100+i),ox+i*9,0,8));
  for(let i=0;i<8;i++){
    const c=character({palette:['teal','red','mustard','pink'][i%4],seed:700+i,hat:i%3?'none':'cap'});
    c.position.set(ox-12+i*3,.05,-2+(i%2)*2); W.add(c);chars.push(c);
  }
}

export function dressOffice(W,O,chars=[]){
  W.add(P.at(P.rug(6,3.6),O-2.5,0,.4));
  W.add(P.at(P.desk(2.2),O-2.5,0,-.75));
  W.add(P.at(P.chair(),O-2.5,.05,-.75));
  W.add(P.at(P.deskLamp(),O-4.2,1.14,.1),P.at(P.mug(),O-1,1.14,1),P.at(P.papers(7,3),O-2.9,1.14,0));
  W.add(P.at(P.bookshelf(4),O-6,.05,-5),P.at(P.bookshelf(5),O-.4,.05,-5));
  const mate=character({palette:'teal',seed:601});mate.position.set(O+4.4,.05,-1.4);W.add(mate);chars.push(mate);
  for(const x of [O-3,O+3]){
    W.add(cyl(.02,.02,.8,'#2b2b2e',{x,y:5.1,z:-1}));
    const bulb=new THREE.Mesh(new THREE.SphereGeometry(.14,10,8),new THREE.MeshBasicMaterial({color:'#fff1c0'}));
    bulb.position.set(x,4.45,-1);W.add(bulb);
  }
}

export function dressYard(W,Y,chars=[]){
  for(let i=0;i<3;i++)W.add(P.at(P.barrel(['#2f6db3','#c43d32','#4f8a4a'][i]),Y-7+i*1.4,.2,-3.4));
  W.add(P.at(P.beamStack(5,7),Y+9.5,.05,-3.5),P.at(P.crane(46),Y+24,0,-42));
  for(const [x,z,pal,s] of [[Y+6.2,-.8,'welder',731],[Y-4.6,-2.2,'mustard',732],[Y+11,-1,'red',733]]){
    const c=character({palette:pal,hat:'cap',seed:s});c.position.set(x,.05,z);W.add(c);chars.push(c);
  }
}

export function dressJoint(W,J,chars=[]){
  W.add(P.at(P.toolbox(),J,.05,-3.4),P.at(P.toolbox(),J+5.4,.05,-1.4,.4));
  const warn=sign('DANGER: WELDING',3.6,.9,{bg:'#f2c12e',w:760,h:190,font:'bold 78px Arial'});warn.position.set(J,3.6,-5.92);W.add(warn);
  for(const x of [J-3.2,J+3.2]){const b=new THREE.Mesh(new THREE.SphereGeometry(.3,10,8),new THREE.MeshBasicMaterial({color:'#ffe2a6'}));b.position.set(x,6.9,-1);W.add(b);}
  for(const [x,pal,s] of [[J-5.2,'welder',811],[J+5.6,'navy',812]]){const c=character({palette:pal,hat:'cap',seed:s});c.position.set(x,.05,-1.6);W.add(c);chars.push(c);}
}

export function dressWeather(W,R,chars=[]){
  W.add(P.at(P.rug(7,4,'#3e5a7a','#d9a441'),R,0,-.5));
  W.add(P.at(P.desk(2.4),R-5.4,.05,-3.6),P.at(P.desk(2.4,'#7a4f33'),R+6,.05,-4.3));
  W.add(P.at(P.radio(),R-5.9,1,-3.7),P.at(P.phone(),R-4.8,1,-3.4),P.at(P.papers(6,21),R-5.2,1,-3.3));
  W.add(P.at(P.filingCabinet(),R-7.2,.05,-4.9),P.at(P.filingCabinet('#8f7d6a'),R-6.4,.05,-4.9));
  const caller=character({palette:'pink',glasses:true,seed:921});caller.position.set(R-5,.05,-2.4);W.add(caller);chars.push(caller);
  const m2=character({palette:'mustard',hat:'bowler',seed:922});m2.position.set(R+6.6,.05,-2.9);W.add(m2);chars.push(m2);
}
