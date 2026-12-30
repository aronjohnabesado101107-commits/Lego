import * as THREE from 'three';
import {rng, toon, toonGradient, box, cyl, ink} from './kit.js';

export const BRICK_COLORS = ['#d7263d','#1f6fd6','#f5c518','#2fa34a','#f58220','#f4f4f0','#7a3fb0','#18b7c4'];

export function brick(w=2,d=1,color='#d7263d',s=.3) {
  const g = new THREE.Group();
  const bh = 1.2*s;
  g.add(box(w*s,bh,d*s,color,{y:bh/2,thick:.02*s}));
  for(let i=0;i<w;i++) for(let j=0;j<d;j++) {
    g.add(cyl(.28*s,.28*s,.25*s,color,{x:(i-(w-1)/2)*s,y:bh+.125*s,z:(j-(d-1)/2)*s,seg:10,thick:.01*s}));
  }
  return g;
}

export function dragon(s=1) {
  const g=new THREE.Group(),green='#2fa34a';
  g.add(box(.7,.4,.38,green,{y:.5,thick:.02}));
  g.add(box(.36,.26,.26,green,{x:.5,y:.82,thick:.02}));
  g.add(box(.14,.12,.2,'#1f7a37',{x:.72,y:.78,thick:.015}));
  for(const z of [-.14,.14]) g.add(box(.06,.06,.03,'#ffffff',{x:.58,y:.88,z,thick:.008}));
  for(const z of [-.3,.3]) g.add(box(.45,.05,.4,'#d7263d',{x:-.05,y:.7,z,thick:.015}));
  g.add(box(.6,.16,.14,green,{x:-.6,y:.38,thick:.015}));
  g.scale.setScalar(s);
  return g;
}

export function octopus(s=1) {
  const g=new THREE.Group(),color='#f58220';
  const head=new THREE.Mesh(new THREE.SphereGeometry(.34,14,10),toon(color));
  head.position.y=.62; ink(head,.025); g.add(head);
  for(const z of [-.16,.16]) {
    const eye=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),toon('#ffffff'));
    eye.position.set(.28,.68,z); g.add(eye);
    const pupil=new THREE.Mesh(new THREE.SphereGeometry(.035,6,5),toon('#222'));
    pupil.position.set(.34,.68,z); g.add(pupil);
  }
  for(let i=0;i<8;i++) {
    const a=i*Math.PI/4;
    const leg=cyl(.05,.09,.44,color,{x:.3,y:.22,seg:8,thick:.012});
    leg.rotation.z=.6;
    leg.rotation.y=a;
    g.add(leg);
  }
  g.scale.setScalar(s);
  return g;
}

export function flipper(s=1) {
  const g=new THREE.Group();
  g.add(box(.28,.1,.3,'#1f6fd6',{y:.05,thick:.015}));
  g.add(box(.5,.05,.36,'#2f8fe8',{x:.38,y:.04,thick:.012}));
  g.scale.setScalar(s);
  return g;
}

export function ship({len=64,beam=13}={}) {
  const g=new THREE.Group(),L=len/2;
  const hullShape=new THREE.Shape();
  hullShape.moveTo(-L,4.2); hullShape.lineTo(-L,-2);
  hullShape.lineTo(-L+6,-3.2); hullShape.lineTo(L-10,-3.2);
  hullShape.lineTo(L+3,1.2); hullShape.lineTo(L+5,4.2); hullShape.closePath();
  const hg=new THREE.ExtrudeGeometry(hullShape,{depth:beam,bevelEnabled:false});
  hg.translate(0,0,-beam/2);
  g.add(ink(new THREE.Mesh(hg,toon('#2b3a55')),.12));
  g.add(box(len-8,.7,beam+.15,'#c43d32',{x:-3,y:-.2,thick:.02}));
  g.add(box(8,9,beam-4,'#f2f0e6',{x:-L+8,y:8.8,thick:.05}));
  g.add(cyl(1.5,1.7,4.5,'#c43d32',{x:-L+4,y:15}));
  const r=rng(5), containers=[];
  for(let tier=0;tier<3;tier++) for(let row=0;row<4;row++) for(let bay=0;bay<7;bay++) {
    if(tier>0&&r()<.07) continue;
    const colors=['#c43d32','#2f6db3','#4f8a4a','#d9a441','#7a4f73','#3e5a7a'];
    const m=box(5.8,2.5,2.3,colors[Math.floor(r()*colors.length)],{thick:.04});
    m.position.set(-14+bay*5.9,5.55+tier*2.55,(row-1.5)*2.35);
    g.add(m); containers.push({mesh:m,tier,row,bay});
  }
  return {group:g,containers};
}

export function sea(w,d,{color='#3f93c9',foam='#e8f6ff',amp=.3,segX=80}={}) {
  const segZ=Math.max(8,Math.round(segX*d/w));
  const geo=new THREE.PlaneGeometry(w,d,segX,segZ);
  geo.rotateX(-Math.PI/2);
  const pos=geo.attributes.position;
  const base=Float32Array.from(pos.array);
  const mesh=new THREE.Mesh(geo,toon(color));
  mesh.receiveShadow=true;
  mesh.frustumCulled=false;
  mesh.userData.update=(t,bump=null)=>{
    for(let i=0;i<pos.count;i++){
      const wx=mesh.position.x+base[i*3], wz=mesh.position.z+base[i*3+2];
      const h=amp*(Math.sin(wx*.35+t*1.6)*.5+Math.sin(wz*.5-t*1.2)*.35+Math.sin((wx+wz)*.18+t)*.5);
      pos.array[i*3+1]=h+(typeof bump==='function'?bump(wx,wz):0);
    }
    pos.needsUpdate=true;
    geo.computeVertexNormals();
  };
  mesh.userData.update(0);
  return mesh;
}

export function makeBricks(n) {
  const g=new THREE.Group();
  const mat=new THREE.MeshToonMaterial({color:'#ffffff',gradientMap:toonGradient()});
  const body=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat,n);
  const stud=new THREE.InstancedMesh(new THREE.CylinderGeometry(.2,.2,.2,8),mat,n*2);
  body.frustumCulled=stud.frustumCulled=false;
  body.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  stud.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const dummy=new THREE.Object3D(),local=new THREE.Matrix4(),m=new THREE.Matrix4(),col=new THREE.Color();
  const api={
    group:g,n,
    color(i,c){col.set(c);body.setColorAt(i,col);stud.setColorAt(i*2,col);stud.setColorAt(i*2+1,col);},
    pose(i,x,y,z,rx,ry,rz,w,h,d){
      dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.set(w,h,d);dummy.updateMatrix();
      body.setMatrixAt(i,dummy.matrix);
      for(let k=0;k<2;k++){local.makeTranslation((k-.5)*.5,.6,0);m.multiplyMatrices(dummy.matrix,local);stud.setMatrixAt(i*2+k,m);}
    },
    hide(i){api.pose(i,0,-500,0,0,0,0,.001,.001,.001);},
    commit(){
      body.instanceMatrix.needsUpdate=true;stud.instanceMatrix.needsUpdate=true;
      if(body.instanceColor)body.instanceColor.needsUpdate=true;
      if(stud.instanceColor)stud.instanceColor.needsUpdate=true;
    }
  };
  g.add(body,stud);
  return api;
}
