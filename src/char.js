import * as THREE from 'three';
import {INK, rng, box, cyl} from './kit.js';

export const PALETTES = {
  engineer:{jacket:'#3e5a7a',jacket2:'#334c68',tie:'#b3392f',hair:'#4a3328'},
  student:{jacket:'#c4793d',jacket2:'#a9652f',tie:'#2f5d62',hair:'#2b1d17'},
  welder:{jacket:'#5f7d4f',jacket2:'#4f6a41',tie:'#d9a441',hair:'#5a3a26'},
  clerk:{jacket:'#7a4f73',jacket2:'#67425f',tie:'#e0b04a',hair:'#3b2a22'},
  official:{jacket:'#5a5f66',jacket2:'#4b4f55',tie:'#2f6db3',hair:'#8b8178'},
  red:{jacket:'#c8463a',jacket2:'#a93a30',tie:'#f2d36b',hair:'#3b2a22'},
  teal:{jacket:'#2f8f8a',jacket2:'#277873',tie:'#f07a2b',hair:'#2b1d17'},
  mustard:{jacket:'#d9a441',jacket2:'#bf8f36',tie:'#3e5a7a',hair:'#5a3a26'},
  pink:{jacket:'#d77a9c',jacket2:'#bf6687',tie:'#2f5d62',hair:'#6b4430'},
  navy:{jacket:'#2e3f6b',jacket2:'#26355a',tie:'#e0533d',hair:'#1f1a18'}
};

export function character({palette='engineer',hat='none',glasses=false,seed=1,scale=1}={}) {
  const P = PALETTES[palette] || PALETTES.engineer;
  const r = rng(seed);
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  body.add(box(.09,.68,.09,P.jacket,{x:-.1,y:.36,thick:.012}));
  body.add(box(.09,.68,.09,P.jacket,{x:.1,y:.36,thick:.012}));
  body.add(box(.42,.72,.24,P.jacket,{y:1.05,thick:.018}));
  body.add(box(.44,.18,.26,P.jacket2,{y:.78,thick:.012}));
  body.add(box(.03,.28,.025,P.tie,{y:.98,z:.14,thick:.008}));
  body.add(box(.09,.42,.09,P.jacket,{x:-.27,y:1.02,ry:-.12,thick:.012}));
  body.add(box(.09,.42,.09,P.jacket,{x:.27,y:1.02,ry:.12,thick:.012}));

  const head = new THREE.Group();
  head.position.set(0,1.58,.02);
  body.add(head);
  const face = new THREE.Mesh(new THREE.SphereGeometry(.31,18,12), new THREE.MeshToonMaterial({color:'#f4ecdc'}));
  face.scale.set(.9,1,.75);
  head.add(face);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(.32,16,10,0,Math.PI*2,0,Math.PI*.48), new THREE.MeshToonMaterial({color:P.hair}));
  hair.position.y=.13;
  hair.scale.set(.92,.7,.78);
  head.add(hair);

  for (const ex of [-.11,.11]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(.025,8,6), new THREE.MeshBasicMaterial({color:INK}));
    eye.position.set(ex,-.02,.24);
    head.add(eye);
  }
  if (glasses) {
    for (const ex of [-.11,.11]) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(.065,.085,16), new THREE.MeshBasicMaterial({color:INK,side:THREE.DoubleSide}));
      ring.position.set(ex,-.02,.245);
      head.add(ring);
    }
  }
  if (hat === 'cap') {
    head.add(cyl(.28,.28,.08,P.jacket2,{y:.27,z:.02,seg:16,thick:.012}));
  } else if (hat === 'bowler') {
    head.add(cyl(.24,.24,.12,'#2e2a2b',{y:.27,z:.02,seg:16,thick:.012}));
  } else if (hat === 'top') {
    head.add(cyl(.18,.18,.38,'#2e2a2b',{y:.32,z:.02,seg:16,thick:.012}));
  }
  root.scale.setScalar(scale);
  const phase = r()*6;
  root.userData.update = (t,camPos) => {
    body.position.y = Math.abs(Math.sin(t*2.2+phase))*0.015;
    head.rotation.z = Math.sin(t*1.3+phase)*.05;
    const wp = new THREE.Vector3();
    root.getWorldPosition(wp);
    let yaw = Math.atan2(camPos.x-wp.x,camPos.z-wp.z);
    yaw = Math.max(-.7,Math.min(.7,yaw));
    body.rotation.y = yaw;
  };
  return root;
}
