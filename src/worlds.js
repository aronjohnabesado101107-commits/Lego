import * as THREE from 'three';
import {rng,ground,box,cyl} from './kit.js';
import {character} from './char.js';
import {sea,ship,dragon,octopus,flipper,makeBricks,BRICK_COLORS} from './lego.js';
import * as D from './dress.js';

export function buildWorld() {
  const group=new THREE.Group();
  const chars=[];
  const updates=[];

  // ocean and main Lego accident locations
  const ocean=sea(1800,1000,{amp:.28,segX:180});
  ocean.position.set(800,-.1,200);group.add(ocean);
  updates.push(t=>ocean.userData.update(t));

  const hook=sea(260,260,{amp:.18,segX:100});
  hook.position.set(-20,-.05,-12);group.add(hook);
  updates.push(t=>hook.userData.update(t));

  // ship and floating containers
  const shipResult=ship({len:64,beam:13});
  shipResult.group.position.set(300,1,0);shipResult.group.rotation.y=-.08;group.add(shipResult.group);
  const container=shipResult.containers.find(c=>c.tier===2&&c.row===3&&c.bay===3);
  if(container)container.mesh.userData.special=true;

  // beach set
  const sand=ground(260,260,'#e0c28a',{x:-18,z:-15,repeat:8});
  group.add(sand);
  D.dressBeach(group,-18,chars);
  D.dressStreet(group,-18,{seed:31,chars,avoid:[-18]});
  D.dressStreet(group,30,{seed:32,chars,avoid:[30]});

  // floating Lego fields
  const floatBricks=makeBricks(260);
  group.add(floatBricks.group);
  const r=rng(71);
  for(let i=0;i<floatBricks.n;i++){
    floatBricks.color(i,BRICK_COLORS[Math.floor(r()*BRICK_COLORS.length)]);
  }
  updates.push(t=>{
    for(let i=0;i<floatBricks.n;i++){
      const a=rng(i+80);
      const aa=a()*Math.PI*2;
      const radial=8+a()*55;
      const x=800+Math.cos(aa)*radial+t*.05;
      const z=12+Math.sin(aa)*radial;
      const y=.55+Math.sin(t*.7+i)*.22;
      floatBricks.pose(i,x,y,z,t*.3+i*.01,aa,t*.2,1+a()*1.4,.34+a()*.3,.34+a()*.3);
    }
    floatBricks.commit();
  });

  // cargo container and open door at 600
  const cargoGround=ground(120,120,'#c9b999',{x:600,z:0,repeat:6});group.add(cargoGround);
  const cargo=box(11.6,5,4.6,'#2f6db3',{x:600,y:2.5,z:-1,thick:.05});group.add(cargo);

  // storm and ship accident region
  const storm=ground(220,220,'#62666d',{x:800,z:-10,repeat:5});group.add(storm);

  // tracey/today character scene
  D.dressStreet(group,60,{seed:33,chars,avoid:[60]});

  // toy finds on beach
  const dragonModel=dragon(1.8);dragonModel.position.set(-14,.7,-3);group.add(dragonModel);
  const oct=octopus(1.6);oct.position.set(-10,.8,-4);group.add(oct);
  const flip=flipper(2);flip.position.set(-6,.45,-3);group.add(flip);

  return {
    group,
    update(t,camera,shot){
      ocean.userData.update(t);
      hook.userData.update(t);
      updates.forEach(fn=>fn(t));
      shipResult.group.position.y=.8+Math.sin(t*1.3)*.18;
      shipResult.group.rotation.z=(shot==='tilt'||shot==='fall')?-.18*Math.sin(t*2):0;
      chars.forEach(c=>c.userData.update?.(t,camera.position));
    }
  };
}
