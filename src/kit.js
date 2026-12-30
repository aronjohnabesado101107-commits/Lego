import * as THREE from 'three';

export const INK = '#351f22';

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let gradient = null;
export function toonGradient() {
  if (gradient) return gradient;
  const data = new Uint8Array([150,150,150,255, 200,200,200,255, 236,236,236,255, 255,255,255,255]);
  gradient = new THREE.DataTexture(data, 4, 1, THREE.RGBAFormat);
  gradient.minFilter = THREE.NearestFilter;
  gradient.magFilter = THREE.NearestFilter;
  gradient.needsUpdate = true;
  return gradient;
}

const materials = new Map();
export function toon(color, map = null, extra = {}) {
  const key = map ? null : `${color}${JSON.stringify(extra)}`;
  if (key && materials.has(key)) return materials.get(key);
  const mat = new THREE.MeshToonMaterial({color, gradientMap: toonGradient(), map, ...extra});
  if (key) materials.set(key, mat);
  return mat;
}

export function ink(mesh, thick = 0.035) {
  const h = new THREE.Mesh(
    mesh.geometry,
    new THREE.MeshBasicMaterial({color: INK, side: THREE.BackSide})
  );
  h.scale.setScalar(1 + thick);
  h.raycast = () => {};
  mesh.add(h);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function box(w, h, d, color, options = {}) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    options.map ? toon('#ffffff', options.map) : toon(color)
  );
  mesh.position.set(options.x || 0, options.y || 0, options.z || 0);
  mesh.rotation.y = options.ry || 0;
  return ink(mesh, options.thick ?? 0.035);
}

export function cyl(rt, rb, h, color, options = {}) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(rt, rb, h, options.seg || 16),
    toon(color)
  );
  mesh.position.set(options.x || 0, options.y || 0, options.z || 0);
  return ink(mesh, options.thick ?? 0.03);
}

export function paintTex(base, {w = 256, h = 256, seed = 1, stains = 10, scratches = 8, stripes = null} = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  if (stripes) stripes(ctx, w, h);
  const r = rng(seed);
  for (let i = 0; i < stains; i++) {
    ctx.globalAlpha = 0.08 + r() * 0.12;
    ctx.fillStyle = '#4b3a32';
    ctx.beginPath();
    ctx.ellipse(r() * w, r() * h, 6 + r() * 24, 4 + r() * 14, r() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 0.24;
  ctx.strokeStyle = '#4b3a32';
  ctx.lineWidth = 1;
  for (let i = 0; i < scratches; i++) {
    const x = r() * w, y = r() * h;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (r() - 0.5) * 40, y + (r() - 0.5) * 12);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

export function sign(text, w, h, {
  bg = '#f2e6cc',
  fg = INK,
  w: texW = 512,
  h: texH = 192,
  font = 'bold 96px Arial',
  border = true
} = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = texW;
  canvas.height = texH;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, texW, texH);
  if (border) {
    ctx.strokeStyle = fg;
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, texW - 20, texH - 20);
  }
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = font;
  ctx.fillText(text, texW / 2, texH / 2);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const group = new THREE.Group();
  const board = box(w, h, 0.08, '#ffffff', {map: texture, thick: 0.02});
  group.add(board);
  return group;
}

export function ground(w, d, color, {x = 0, z = 0, repeat = 6} = {}) {
  const texture = paintTex(color, {seed: 9, stains: 30, scratches: 30});
  texture.repeat.set(repeat, repeat * d / w);
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.4, d), toon('#ffffff', texture));
  mesh.position.set(x, -0.2, z);
  mesh.receiveShadow = true;
  return mesh;
}
