import * as THREE from 'three';
import timing from './timing.json';

export function warpU(T, t) {
  const n = T.length;
  if (t <= T[0]) return 0;
  if (t >= T[n - 1]) return 1;
  const sec = [];
  for (let i = 0; i < n - 1; i++) sec.push((1 / (n - 1)) / (T[i + 1] - T[i]));
  const m = [0];
  for (let i = 1; i < n - 1; i++) m.push(2 * sec[i - 1] * sec[i] / (sec[i - 1] + sec[i]));
  m.push(0);
  let i = 0;
  while (t > T[i + 1]) i++;
  const h = T[i + 1] - T[i], x = (t - T[i]) / h;
  const x2 = x * x, x3 = x2 * x;
  return (2*x3-3*x2+1)*(i/(n-1)) + (x3-2*x2+x)*h*m[i] +
    (-2*x3+3*x2)*((i+1)/(n-1)) + (x3-x2)*h*m[i+1];
}

export const S = Object.fromEntries(timing.shots.map(s => [s.key, s]));
export const keys = timing.shots.map(s => s.key);
export const CUTS = keys.map((k, i) => i === 0 ? 0 : (timing.shots[i-1].end + timing.shots[i].start) / 2);
export const END = timing.duration;

export const LIGHTS = {
  night:{sun:'#a9b8ff',si:1,sky:'#4a50a0',gnd:'#2a2030',hi:1,fog:'#232856',near:120,far:420,sunOff:[-40,90,50],shadow:70,top:'#0b1030',hor:'#3e3f86',pt:null},
  day:{sun:'#fff0cf',si:2.6,sky:'#a9d8ff',gnd:'#d9a878',hi:1.15,fog:'#cfe7f7',near:160,far:650,sunOff:[-50,90,60],shadow:80,top:'#3d8fe0',hor:'#cde9f8',pt:null},
  storm:{sun:'#cdd3de',si:1.1,sky:'#8a95a6',gnd:'#4a4f58',hi:1,fog:'#66738a',near:45,far:260,sunOff:[-40,80,40],shadow:80,top:'#3c4454',hor:'#7d889a',pt:null},
  office:{sun:'#fff4e4',si:1.6,sky:'#f4fbff',gnd:'#b48a62',hi:1.05,fog:'#efe2cb',near:30,far:90,sunOff:[-6,9,7],shadow:10,top:'#7fb7e6',hor:'#d6ecf6',pt:{c:'#ffc77a',i:7,p:[-2.5,3.6,.5],d:14}},
  yard:{sun:'#ffe7bd',si:2.5,sky:'#b5dcff',gnd:'#d1ad7c',hi:1.15,fog:'#e2e3d4',near:70,far:260,sunOff:[-14,22,14],shadow:20,top:'#3d8fe0',hor:'#d9ecf5',pt:null},
  joint:{sun:'#ffe0b0',si:2.3,sky:'#c4c8dc',gnd:'#5a5662',hi:1.3,fog:'#4a4a58',near:30,far:80,sunOff:[-7,12,9],shadow:12,top:'#222',hor:'#333',pt:{c:'#ffb066',i:16,p:[-3.2,4.6,-1.5],d:12}},
  weather:{sun:'#eef2ff',si:1.4,sky:'#eef3f6',gnd:'#8f7b66',hi:1.1,fog:'#e3e7e1',near:30,far:90,sunOff:[-6,9,7],shadow:10,top:'#56606e',hor:'#9aa4b0',pt:{c:'#ffd58a',i:5,p:[0,3.8,0],d:14}},
  morning:{sun:'#ffbf7a',si:2.5,sky:'#ffe0bd',gnd:'#c08a5a',hi:1,fog:'#f6d9b8',near:160,far:650,sunOff:[-60,40,50],shadow:80,top:'#6fa6dd',hor:'#ffd3a1',pt:null}
};

const v = a => new THREE.Vector3(...a);
export const PLAN = {
  hook:{light:'day',anchor:[0,0,5],keys:[{p:[2.6,1.25,10.4],l:[.3,1.1,6]},{p:[1.7,1.1,9.2],l:[.4,1.15,6]},{p:[1,1.1,8.2],l:[.5,1.2,6.2]}]},
  ship:{light:'day',anchor:[300,0,0],keys:[{p:[288,3.4,14.5],l:[298,5,-3]},{p:[298,3,13],l:[303,6,-3]},{p:[310,4.5,13.5],l:[303,6.5,-3]}]},
  cargo:{light:'day',anchor:[600,0,0],keys:[{p:[598,2.4,9],l:[600,2.2,0]},{p:[599.2,2.6,7.4],l:[600,2.2,0]},{p:[600.5,2.8,5.8],l:[600,2,0]}]},
  wave:{light:'storm',anchor:[800,0,0],keys:[{p:[792,3.5,26],l:[796,8,-6]},{p:[794,4.5,25],l:[797,9,-3]},{p:[797,6,25],l:[799,9,0]}]},
  tilt:{light:'storm',anchor:[800,0,0],keys:[{p:[797,6,25],l:[799,9,0]},{p:[803,8,24],l:[801,10,0]},{p:[808,8,22],l:[804,6,6]}]},
  fall:{light:'storm',anchor:[800,0,8],keys:[{p:[808,8,22],l:[804,6,6]},{p:[808,5,20],l:[805,3,9]},{p:[807,3.4,18],l:[805,1.6,12]}]},
  float:{light:'day',anchor:[800,0,12],keys:[{p:[807,3.4,18],l:[805,1.6,12]},{p:[806,2.6,19],l:[805,.7,13]},{p:[804,2,19.5],l:[804,.6,14.5]}]},
  drift:{light:'day',anchor:[800,0,15],keys:[{p:[804,2,19.5],l:[804,.6,14.5]},{p:[802,10,26],l:[807,0,16]},{p:[808,30,38],l:[814,0,22]}]},
  beach:{light:'day',anchor:[-18,0,4],keys:[{p:[-21.5,1.5,8.2],l:[-18.5,.9,3.8]},{p:[-19.5,1.4,7.6],l:[-18,.8,3.6]},{p:[-17,1.4,7.4],l:[-17.6,.8,3.6]}]},
  tracey:{light:'day',anchor:[30,0,4],keys:[{p:[27.6,1.5,9.6],l:[30,1.3,5]},{p:[29.2,1.5,8.2],l:[30.4,1.4,4.4]},{p:[31.8,1.6,8.2],l:[31,1.5,4.2]}]},
  today:{light:'day',anchor:[60,0,0],keys:[{p:[58.2,1.2,7.5],l:[60.5,1.4,-6]},{p:[59.4,1.1,6.4],l:[61,1,-8]},{p:[60.8,1,5.2],l:[61,.8,-6]}]},
  twist:{light:'morning',anchor:[-44,0,2],keys:[{p:[-45.6,.9,5.2],l:[-44,.5,2]},{p:[-44.6,.7,4.6],l:[-43.9,.6,2]},{p:[-43.5,.5,3.8],l:[-43.8,.7,2]}]}
};

const CURVES = {};
keys.forEach((k,i) => {
  const P = PLAN[k];
  const a = CUTS[i], b = i+1 < keys.length ? CUTS[i+1] : END;
  const T = P.keys.map((_,j) => a+(b-a)*j/(P.keys.length-1));
  CURVES[k] = {
    p:new THREE.CatmullRomCurve3(P.keys.map(q => v(q.p)),false,'centripetal'),
    l:new THREE.CatmullRomCurve3(P.keys.map(q => v(q.l)),false,'centripetal'),
    T,a,b
  };
});

export function shotAt(t) {
  let i = 0;
  while (i+1 < CUTS.length && t >= CUTS[i+1]) i++;
  return keys[i];
}

export function cameraAt(t) {
  const k = shotAt(t), C = CURVES[k];
  const u = warpU(C.T,t);
  return {key:k,pos:C.p.getPointAt(u),look:C.l.getPointAt(u),plan:PLAN[k],a:C.a,b:C.b};
}

const CONT = new Set(['tilt','fall','float','drift']);
export function dipAt(t) {
  let o = 0;
  keys.forEach((k,i) => {
    if (i === 0 || CONT.has(k)) return;
    const d = Math.abs(t-CUTS[i]);
    if (d < 0.2) o = Math.max(o,1-d/0.2);
  });
  return o;
}
