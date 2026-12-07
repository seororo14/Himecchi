import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { AvatarFaceGender, AvatarFaceStyle } from '../types/app';

const PI = Math.PI;
const TAU = PI * 2;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
export const smooth = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
const wrapAz = (a: number) => (((a + PI) % TAU) + TAU) % TAU - PI;
const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const hash2 = (i: number, j: number) => hash(i * 57.31 + j * 113.97);
const ZAXIS = V3(0, 0, 1);
const YAXIS = V3(0, 1, 0);

function P(th: number, az: number, r: number) {
  const s = Math.sin(th);
  return V3(Math.sin(az) * s * r, Math.cos(th) * r, Math.cos(az) * s * r);
}
function faceDir(o: THREE.Object3D, dir: THREE.Vector3) {
  o.quaternion.setFromUnitVectors(ZAXIS, dir.clone().normalize());
  return o;
}
function hexRgb(h: string): [number, number, number] {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbHex(r: number, g: number, b: number) {
  return (
    '#' +
    [r, g, b]
      .map((x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, '0'))
      .join('')
  );
}
export function shade(h: string, k: number) {
  const [r, g, b] = hexRgb(h);
  const f = (c: number) => (k < 0 ? c * (1 + k) : c + (255 - c) * k);
  return rgbHex(f(r), f(g), f(b));
}
function mixHex(a: string, b: string, t: number) {
  const A = hexRgb(a);
  const B = hexRgb(b);
  return rgbHex(lerp(A[0], B[0], t), lerp(A[1], B[1], t), lerp(A[2], B[2], t));
}

function pip(x: number, y: number, poly: number[][]) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0],
      yi = poly[i][1],
      xj = poly[j][0],
      yj = poly[j][1];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function segDist(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax,
    dy = by - ay,
    l = dx * dx + dy * dy;
  const t = l ? clamp(((px - ax) * dx + (py - ay) * dy) / l, 0, 1) : 0;
  return Math.hypot(ax + dx * t - px, ay + dy * t - py);
}
function polyDist(px: number, py: number, pts: number[][], closed = true) {
  let m = 1e9;
  const n = pts.length;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = pts[i],
      b = pts[(i + 1) % n];
    m = Math.min(m, segDist(px, py, a[0], a[1], b[0], b[1]));
  }
  return m;
}
function bbox(pts: number[][]) {
  let a = 1e9,
    b = 1e9,
    c = -1e9,
    d = -1e9;
  for (const [x, y] of pts) {
    a = Math.min(a, x);
    b = Math.min(b, y);
    c = Math.max(c, x);
    d = Math.max(d, y);
  }
  return { minX: a, minY: b, w: c - a, h: d - b };
}

export interface AvatarRig {
  root: THREE.Group;
  body: THREE.Group;
  head: THREE.Group;
  arms: THREE.Group[];
  hands: THREE.Group[];
  legs: THREE.Group[];
}

export interface BuildContext {
  rig: AvatarRig;
  cat: string;
  color: string;
  particleScale: { value: number };
  runtime: SceneRuntime;
  attach: (parent: THREE.Object3D, obj: THREE.Object3D, outline?: boolean) => THREE.Object3D;
  anim: (fn: (t: number, dt: number) => void) => void;
  pose: (fn: (t: number) => void, lockArms?: boolean) => void;
}

export interface SceneRuntime {
  gradientMap: THREE.DataTexture;
  outlineMat: THREE.ShaderMaterial;
  outlineCache: WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>;
  spriteCache: Record<string, THREE.CanvasTexture>;
  ringTexCache: THREE.CanvasTexture | null;
  particleScale: { value: number };
}

export function createSceneRuntime(): SceneRuntime {
  const gradientMap = new THREE.DataTexture(
    new Uint8Array([118, 118, 118, 255, 188, 188, 188, 255, 255, 255, 255, 255]),
    3,
    1
  );
  gradientMap.minFilter = THREE.NearestFilter;
  gradientMap.magFilter = THREE.NearestFilter;
  gradientMap.generateMipmaps = false;
  gradientMap.needsUpdate = true;

  const outlineMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color('#241a32') },
      uWidth: { value: 0.0026 },
    },
    vertexShader: `uniform float uWidth; attribute float aW;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize(normalMatrix * normal);
        mv.xyz += n * uWidth * aW * max(1.0, -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform vec3 uColor; void main(){ gl_FragColor = vec4(uColor, 1.0); }`,
    side: THREE.BackSide,
  });
  outlineMat.userData.shared = true;

  return {
    gradientMap,
    outlineMat,
    outlineCache: new WeakMap(),
    spriteCache: {},
    ringTexCache: null,
    particleScale: { value: 600 },
  };
}

export function disposeRuntime(rt: SceneRuntime) {
  rt.gradientMap.dispose();
  rt.outlineMat.dispose();
  for (const tex of Object.values(rt.spriteCache)) tex.dispose();
  rt.spriteCache = {};
  if (rt.ringTexCache) {
    rt.ringTexCache.dispose();
    rt.ringTexCache = null;
  }
}

export function toon(rt: SceneRuntime, color: string, o: THREE.MeshToonMaterialParameters = {}) {
  return new THREE.MeshToonMaterial({ color, gradientMap: rt.gradientMap, ...o });
}

export function sharedMat<T extends THREE.Material>(m: T): T {
  m.userData.shared = true;
  return m;
}

function getOutlineGeo(rt: SceneRuntime, geo: THREE.BufferGeometry) {
  let g = rt.outlineCache.get(geo);
  if (!g) {
    const tmp = new THREE.BufferGeometry();
    tmp.setAttribute('position', geo.getAttribute('position'));
    if (geo.index) tmp.setIndex(geo.index);
    g = mergeVertices(tmp, 1e-4);
    g.computeVertexNormals();
    g.computeBoundingBox();
    const sz = g.boundingBox ? g.boundingBox.getSize(V3()) : V3(0.1, 0.1, 0.1);
    const w = clamp(Math.min(sz.x, sz.y, sz.z) / 0.06, 0.3, 1);
    g.setAttribute('aW', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(w), 1));
    rt.outlineCache.set(geo, g);
  }
  return g;
}

export function addOutlines(rt: SceneRuntime, root: THREE.Object3D) {
  const list: THREE.Mesh[] = [];
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh || mesh.userData.isOutline || mesh.userData.noOutline) return;
    const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
    if (mat && mat.transparent) return;
    list.push(mesh);
  });
  for (const m of list) {
    const o = new THREE.Mesh(getOutlineGeo(rt, m.geometry), rt.outlineMat);
    o.userData.isOutline = true;
    o.raycast = () => {};
    m.add(o);
  }
}

export function disposeObj(root: THREE.Object3D) {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (mesh.geometry && !mesh.geometry.userData.shared) mesh.geometry.dispose();
    const mats = Array.isArray(mesh.material)
      ? mesh.material
      : mesh.material
      ? [mesh.material]
      : [];
    for (const m of mats) {
      if (m.userData?.shared) continue;
      const anyM = m as unknown as Record<string, THREE.Texture | undefined>;
      for (const k of ['map', 'emissiveMap']) {
        const tex = anyM[k];
        if (tex && !tex.userData?.shared) tex.dispose();
      }
      const shaderM = m as THREE.ShaderMaterial;
      if (shaderM.uniforms?.map?.value && !shaderM.uniforms.map.value.userData?.shared) {
        shaderM.uniforms.map.value.dispose();
      }
      m.dispose();
    }
  });
}

function paramSheet(fn: (u: number, v: number) => THREE.Vector3, nu: number, nv: number) {
  const pos: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= nu; i++)
    for (let j = 0; j <= nv; j++) {
      const p = fn(i / nu, j / nv);
      pos.push(p.x, p.y, p.z);
    }
  const id = (i: number, j: number) => i * (nv + 1) + j;
  for (let i = 0; i < nu; i++)
    for (let j = 0; j < nv; j++)
      idx.push(id(i, j), id(i, j + 1), id(i + 1, j), id(i, j + 1), id(i + 1, j + 1), id(i + 1, j));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const m = mergeVertices(g, 1e-5);
  m.computeVertexNormals();
  g.dispose();
  return m;
}

const hairline = (front: number, side: number, back: number, fw = 0.6) => (az: number) => {
  const a = Math.abs(wrapAz(az));
  return a < PI / 2 ? lerp(front, side, smooth(fw, fw + 0.55, a)) : lerp(side, back, smooth(PI / 2, PI, a));
};
function helmet(cut: (az: number) => number, r = 0.535) {
  return paramSheet(
    (u, v) => {
      const az = PI + u * TAU;
      return P(v * cut(az), az, r + 0.012 * Math.sin(v * PI));
    },
    72,
    18
  );
}

function strandGeo(
  pts: THREE.Vector3[],
  {
    w = 0.07,
    d = 0.03,
    prof = (t: number) => 1 - t,
    seg = 20,
    rad = 10,
    ref = null as THREE.Vector3 | null,
    center = null as THREE.Vector3 | null,
    colors = null as ((t: number, a: number) => string) | null,
    linear = false,
  } = {}
) {
  const curve = linear
    ? new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0)
    : new THREE.CatmullRomCurve3(pts);
  const pos: number[] = [];
  const idx: number[] = [];
  const col: number[] = [];
  const cc = new THREE.Color();
  const pushC = (t: number, a: number) => {
    if (colors) {
      cc.set(colors(t, a));
      col.push(cc.r, cc.g, cc.b);
    }
  };
  const Pt = V3(),
    T = V3(),
    B = V3(),
    N = V3(),
    R = V3(),
    c0 = center || V3();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    curve.getPointAt(t, Pt);
    curve.getTangentAt(t, T);
    if (ref) R.copy(ref);
    else R.copy(Pt).sub(c0);
    if (R.lengthSq() < 1e-8) R.set(0, 0, 1);
    R.normalize();
    B.crossVectors(T, R);
    if (B.lengthSq() < 1e-6) B.crossVectors(T, Math.abs(T.y) < 0.9 ? YAXIS : V3(1, 0, 0));
    B.normalize();
    N.crossVectors(B, T).normalize();
    const s = Math.max(0, prof(t));
    for (let j = 0; j < rad; j++) {
      const a = (j / rad) * TAU,
        cx = Math.cos(a) * w * s,
        cy = Math.sin(a) * d * s;
      pos.push(Pt.x + B.x * cx + N.x * cy, Pt.y + B.y * cx + N.y * cy, Pt.z + B.z * cx + N.z * cy);
      pushC(t, j / rad);
    }
  }
  for (let i = 0; i < seg; i++)
    for (let j = 0; j < rad; j++) {
      const j1 = (j + 1) % rad,
        a = i * rad + j,
        b = i * rad + j1,
        c = (i + 1) * rad + j1,
        e = (i + 1) * rad + j;
      idx.push(a, e, b, b, e, c);
    }
  const p0 = curve.getPointAt(0),
    p1 = curve.getPointAt(1),
    s0 = pos.length / 3,
    s1 = s0 + 1,
    last = seg * rad;
  pos.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
  pushC(0, 0);
  pushC(1, 0);
  for (let j = 0; j < rad; j++) {
    const j1 = (j + 1) % rad;
    idx.push(s0, j, j1, s1, last + j1, last + j);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  if (colors) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
}

function spikeGeo(a: THREE.Vector3, b: THREE.Vector3, w = 0.12, d = 0.07, az = 0) {
  const mid = a.clone().lerp(b, 0.5).multiplyScalar(1.05);
  return strandGeo([a, mid, b], {
    w,
    d,
    ref: V3(Math.cos(az), 0, -Math.sin(az)),
    prof: (t) => Math.pow(1 - t, 0.85),
    seg: 12,
    rad: 8,
  });
}

function rod(a: THREE.Vector3, b: THREE.Vector3, r: number, mat: THREE.Material) {
  const d = b.clone().sub(a);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 6), mat);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(YAXIS, d.normalize());
  return m;
}

function roundedRectShape(w: number, h: number, r: number, cx = 0, cy = 0) {
  const s = new THREE.Shape(),
    x = cx - w / 2,
    y = cy - h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function roundedBox(w: number, h: number, d: number, r: number, mat: THREE.Material) {
  const bv = Math.min(0.012, d * 0.3);
  const geo = new THREE.ExtrudeGeometry(
    roundedRectShape(w - 2 * bv, h - 2 * bv, Math.max(0.002, r - bv)),
    {
      depth: Math.max(0.002, d - 2 * bv),
      bevelEnabled: true,
      bevelThickness: bv,
      bevelSize: bv,
      bevelSegments: 2,
      curveSegments: 6,
    }
  );
  geo.translate(0, 0, -Math.max(0.002, d - 2 * bv) / 2);
  return new THREE.Mesh(geo, mat);
}

function starPts(R: number, r: number, n = 5, cx = 0, cy = 0, rot = PI / 2) {
  const out: number[][] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = rot + (i * PI) / n,
      rr = i % 2 ? r : R;
    out.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  return out;
}
const shapeFrom = (pts: number[][]) => new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1])));

function remapUV(geo: THREE.BufferGeometry, box: { minX: number; minY: number; w: number; h: number }) {
  const p = geo.attributes.position,
    uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - box.minX) / box.w, (p.getY(i) - box.minY) / box.h);
  uv.needsUpdate = true;
}

function subdivide(geo: THREE.BufferGeometry, levels: number) {
  const src = geo.index ? geo.toNonIndexed() : geo;
  let pos = Array.from(src.attributes.position.array);
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
  for (let l = 0; l < levels; l++) {
    const out: number[] = [];
    for (let i = 0; i < pos.length; i += 9) {
      const a = pos.slice(i, i + 3),
        b = pos.slice(i + 3, i + 6),
        c = pos.slice(i + 6, i + 9);
      const ab = mid(a, b),
        bc = mid(b, c),
        ca = mid(c, a);
      out.push(...a, ...ab, ...ca, ...ab, ...b, ...bc, ...ca, ...bc, ...c, ...ab, ...bc, ...ca);
    }
    pos = out;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  if (src !== geo) src.dispose();
  geo.dispose();
  return g;
}

function headDecal(
  shapes: THREE.Shape | THREE.Shape[],
  { depth = 0.015, r = 0.53, thc = 0.575 * PI, levels = 3, bulge = null as ((x: number, y: number) => number) | null } = {}
) {
  const geo = subdivide(
    new THREE.ExtrudeGeometry(shapes, { depth, bevelEnabled: false, curveSegments: 10 }),
    levels
  );
  const p = geo.attributes.position,
    sc = Math.sin(thc);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const v = P(thc - y / r, x / (r * sc), r + z + (bulge ? bulge(x, y) : 0));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  const m = mergeVertices(geo, 1e-5);
  m.computeVertexNormals();
  geo.dispose();
  return m;
}

function pixelTex(
  cw: number,
  ch: number,
  fn: (u: number, v: number, i: number, j: number) => string,
  smoothFilter = false
) {
  const c = document.createElement('canvas');
  c.width = cw;
  c.height = ch;
  const g = c.getContext('2d')!;
  const img = g.createImageData(cw, ch),
    d = img.data;
  for (let j = 0; j < ch; j++)
    for (let i = 0; i < cw; i++) {
      const [r, gg, b] = hexRgb(fn((i + 0.5) / cw, 1 - (j + 0.5) / ch, i, j));
      const k = (j * cw + i) * 4;
      d[k] = r;
      d[k + 1] = gg;
      d[k + 2] = b;
      d[k + 3] = 255;
    }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (!smoothFilter) {
    t.magFilter = THREE.NearestFilter;
    t.minFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
  }
  return t;
}

export function canvasTex(
  w: number,
  h: number,
  draw: (g: CanvasRenderingContext2D, w: number, h: number) => void,
  opts: { repeatY?: number; nearest?: boolean; shared?: boolean } = {}
) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (opts.repeatY) {
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1, opts.repeatY);
  }
  if (opts.nearest) t.magFilter = THREE.NearestFilter;
  if (opts.shared) t.userData.shared = true;
  return t;
}

/* =====================================================================
   PARTIKEL & AURA
   ===================================================================== */
const PV = `attribute float aSize; attribute float aAlpha; attribute float aRot; attribute vec3 aColor;
uniform float uScale; varying float vA; varying float vR; varying vec3 vC;
void main(){
  vA = aAlpha; vR = aRot; vC = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const PF = `uniform sampler2D map; varying float vA; varying float vR; varying vec3 vC;
void main(){
  vec2 p = vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y) - 0.5;
  float c = cos(vR), s = sin(vR);
  p = vec2(c * p.x - s * p.y, s * p.x + c * p.y) + 0.5;
  vec4 tx = texture2D(map, p);
  gl_FragColor = vec4(tx.rgb * vC, tx.a * vA);
  if (gl_FragColor.a < 0.01) discard;
  #include <colorspace_fragment>
}`;

const DRAW: Record<string, (g: CanvasRenderingContext2D, S: number) => void> = {
  spark(g, S) {
    const c = S / 2,
      gr = g.createRadialGradient(c, c, 0, c, c, c);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.25, 'rgba(255,255,255,0.5)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, S, S);
    g.fillStyle = '#fff';
    g.beginPath();
    [
      [c, 1],
      [c + 5, c - 5],
      [S - 1, c],
      [c + 5, c + 5],
      [c, S - 1],
      [c - 5, c + 5],
      [1, c],
      [c - 5, c - 5],
    ].forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
    g.closePath();
    g.fill();
  },
  soft(g, S) {
    const c = S / 2,
      gr = g.createRadialGradient(c, c, 0, c, c, c);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.4, 'rgba(255,255,255,0.55)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, S, S);
  },
  bubble(g, S) {
    const c = S / 2;
    g.fillStyle = 'rgba(255,255,255,0.16)';
    g.beginPath();
    g.arc(c, c, c - 4, 0, TAU);
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.95)';
    g.lineWidth = 3;
    g.stroke();
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.beginPath();
    g.arc(c, c, c - 13, PI * 1.12, PI * 1.45);
    g.stroke();
  },
  heart(g) {
    g.fillStyle = '#fff';
    g.beginPath();
    g.moveTo(32, 56);
    g.bezierCurveTo(6, 38, 4, 18, 18, 12);
    g.bezierCurveTo(26, 8, 32, 15, 32, 20);
    g.bezierCurveTo(32, 15, 38, 8, 46, 12);
    g.bezierCurveTo(60, 18, 58, 38, 32, 56);
    g.fill();
    g.strokeStyle = 'rgba(120,0,40,0.35)';
    g.lineWidth = 3;
    g.stroke();
  },
  petal(g) {
    g.fillStyle = '#fff';
    g.beginPath();
    g.moveTo(32, 6);
    g.bezierCurveTo(54, 20, 52, 48, 32, 58);
    g.bezierCurveTo(12, 48, 10, 20, 32, 6);
    g.fill();
    g.strokeStyle = 'rgba(150,40,90,0.3)';
    g.lineWidth = 2;
    g.stroke();
    g.globalCompositeOperation = 'destination-out';
    g.beginPath();
    g.moveTo(26, 2);
    g.lineTo(32, 13);
    g.lineTo(38, 2);
    g.fill();
    g.globalCompositeOperation = 'source-over';
  },
  note(g) {
    g.fillStyle = '#fff';
    g.strokeStyle = 'rgba(40,20,60,0.45)';
    g.lineWidth = 3;
    g.fillRect(32, 9, 5, 38);
    g.beginPath();
    g.moveTo(37, 9);
    g.quadraticCurveTo(54, 15, 51, 33);
    g.quadraticCurveTo(47, 22, 37, 22);
    g.fill();
    g.beginPath();
    g.ellipse(25, 47, 11, 8, -0.45, 0, TAU);
    g.fill();
    g.stroke();
  },
  notes(g) {
    g.fillStyle = '#fff';
    g.strokeStyle = 'rgba(40,20,60,0.45)';
    g.lineWidth = 3;
    g.fillRect(21, 16, 5, 34);
    g.fillRect(49, 10, 5, 34);
    g.beginPath();
    g.moveTo(21, 16);
    g.lineTo(54, 8);
    g.lineTo(54, 17);
    g.lineTo(21, 25);
    g.fill();
    for (const [x, y] of [
      [15, 50],
      [43, 44],
    ]) {
      g.beginPath();
      g.ellipse(x, y, 10, 7, -0.45, 0, TAU);
      g.fill();
      g.stroke();
    }
  },
  flake(g) {
    g.strokeStyle = '#fff';
    g.lineCap = 'round';
    g.lineWidth = 4.5;
    for (let k = 0; k < 6; k++) {
      const a = (k * PI) / 3,
        c = Math.cos(a),
        s = Math.sin(a);
      g.beginPath();
      g.moveTo(32, 32);
      g.lineTo(32 + c * 27, 32 + s * 27);
      g.stroke();
      for (const sg of [-1, 1]) {
        const b = a + sg * 0.8;
        g.beginPath();
        g.moveTo(32 + c * 16, 32 + s * 16);
        g.lineTo(32 + c * 16 + Math.cos(b) * 9, 32 + s * 16 + Math.sin(b) * 9);
        g.stroke();
      }
    }
  },
};

function spriteTex(rt: SceneRuntime, name: string) {
  if (!rt.spriteCache[name]) rt.spriteCache[name] = canvasTex(64, 64, DRAW[name], { shared: true });
  return rt.spriteCache[name];
}
function ringTex(rt: SceneRuntime) {
  if (!rt.ringTexCache)
    rt.ringTexCache = canvasTex(
      256,
      256,
      (g, S) => {
        const c = S / 2,
          gr = g.createRadialGradient(c, c, 0, c, c, c);
        gr.addColorStop(0.5, 'rgba(255,255,255,0)');
        gr.addColorStop(0.7, 'rgba(255,255,255,0.85)');
        gr.addColorStop(0.8, 'rgba(255,255,255,0.35)');
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, S, S);
        g.fillStyle = 'rgba(255,255,255,0.95)';
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * TAU;
          g.beginPath();
          g.arc(c + Math.cos(a) * c * 0.88, c + Math.sin(a) * c * 0.88, i % 3 ? 2 : 4, 0, TAU);
          g.fill();
        }
      },
      { shared: true }
    );
  return rt.ringTexCache;
}

interface ParticleSeed {
  a: number;
  b: number;
  c: number;
  d: number;
  e: number;
}
interface ParticleOut {
  x: number;
  y: number;
  z: number;
  a: number;
  size: number;
  rot: number;
  color: THREE.Color;
}

function makeParticles(
  rt: SceneRuntime,
  n: number,
  tex: THREE.Texture,
  blending: THREE.Blending,
  fn: (t: number, s: ParticleSeed, out: ParticleOut) => void
) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3),
    size = new Float32Array(n),
    alpha = new Float32Array(n),
    rot = new Float32Array(n),
    col = new Float32Array(n * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1));
  geo.setAttribute('aRot', new THREE.BufferAttribute(rot, 1));
  geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.ShaderMaterial({
    uniforms: { map: { value: tex }, uScale: rt.particleScale },
    vertexShader: PV,
    fragmentShader: PF,
    transparent: true,
    depthWrite: false,
    blending,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  const seeds: ParticleSeed[] = [];
  for (let i = 0; i < n; i++)
    seeds.push({
      a: hash(i * 1.13 + 0.1),
      b: hash(i * 2.71 + 0.3),
      c: hash(i * 3.37 + 0.7),
      d: hash(i * 5.19 + 0.9),
      e: hash(i * 7.77 + 0.2),
    });
  const out: ParticleOut = { x: 0, y: 0, z: 0, a: 1, size: 0.1, rot: 0, color: new THREE.Color(1, 1, 1) };
  pts.userData.tick = (t: number) => {
    for (let i = 0; i < n; i++) {
      fn(t, seeds[i], out);
      pos[i * 3] = out.x;
      pos[i * 3 + 1] = out.y;
      pos[i * 3 + 2] = out.z;
      size[i] = out.size;
      alpha[i] = out.a;
      rot[i] = out.rot;
      col[i * 3] = out.color.r;
      col[i * 3 + 1] = out.color.g;
      col[i * 3 + 2] = out.color.b;
    }
    for (const k of ['position', 'aSize', 'aAlpha', 'aRot', 'aColor']) geo.attributes[k].needsUpdate = true;
  };
  pts.userData.tick(0);
  return pts;
}

interface AuraOpts {
  n: number;
  tex: string;
  add?: boolean;
  colors: string[];
  gradient?: boolean;
  size: [number, number];
  shrink?: boolean;
  speed: number;
  height: number;
  radius: [number, number];
  converge?: number;
  swirl?: number;
  down?: boolean;
  wobble?: number;
  fadeOut?: boolean;
  twinkle?: number;
  spin?: number;
  sway?: number;
  ring?: string | null;
}

function makeAura(ctx: BuildContext, o: AuraOpts) {
  const g = new THREE.Group();
  const cols = o.colors.map((c) => new THREE.Color(c));
  const pts = makeParticles(
    ctx.runtime,
    o.n,
    spriteTex(ctx.runtime, o.tex),
    o.add ? THREE.AdditiveBlending : THREE.NormalBlending,
    (t, s, out) => {
      const f = (t * o.speed * (0.75 + 0.5 * s.b) + s.a) % 1;
      const rad = lerp(o.radius[0], o.radius[1], s.c) * (1 - (o.converge || 0) * f);
      const ang = s.d * TAU + t * (o.swirl || 0) * (s.e > 0.5 ? 1 : 0.7) + (o.down ? f * 2.5 : 0);
      out.x = Math.cos(ang) * rad + (o.wobble ? Math.sin(t * 2.2 + s.a * 30) * o.wobble : 0);
      out.z = Math.sin(ang) * rad;
      out.y = (o.down ? 1 - f : f) * o.height + 0.03;
      let a = o.fadeOut ? Math.pow(1 - f, 1.2) * Math.min(1, f * 10) : Math.sin(PI * f);
      if (o.twinkle) a *= 0.5 + 0.5 * Math.sin(t * o.twinkle + s.a * 40);
      out.a = a;
      out.size = lerp(o.size[0], o.size[1], s.b) * (o.shrink ? 1 - 0.65 * f : 1);
      out.rot =
        s.a * 6 +
        (o.spin ? t * o.spin * (s.c > 0.5 ? 1 : -1) : 0) +
        (o.sway ? Math.sin(t * 2 + s.a * 10) * o.sway : 0);
      if (o.gradient) out.color.copy(cols[0]).lerp(cols[1], f);
      else out.color.copy(cols[Math.floor(s.e * cols.length) % cols.length]);
    }
  );
  g.add(pts);
  let ring: THREE.Mesh | null = null;
  if (o.ring) {
    ring = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.85, 64),
      new THREE.MeshBasicMaterial({
        map: ringTex(ctx.runtime),
        color: o.ring,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    ring.rotation.x = -PI / 2;
    ring.position.y = 0.012;
    g.add(ring);
  }
  ctx.attach(ctx.rig.root, g, false);
  ctx.anim((t) => {
    pts.userData.tick(t);
    if (ring) {
      ring.rotation.z = t * 0.6;
      (ring.material as THREE.MeshBasicMaterial).opacity = 0.7 + 0.25 * Math.sin(t * 2.5);
    }
  });
}

const AURA: Record<string, AuraOpts> = {
  emas: { n: 70, tex: 'spark', add: true, colors: ['#ffe27a', '#fff3b0', '#ffc94a'], size: [0.07, 0.16], speed: 0.16, height: 2.4, radius: [0.5, 0.95], swirl: 0.35, twinkle: 7, spin: 1.5, ring: '#ffcf4a' },
  api: { n: 110, tex: 'soft', add: true, colors: ['#9ff6ff', '#2f5bff'], gradient: true, size: [0.18, 0.32], shrink: true, speed: 0.7, height: 1.7, radius: [0.35, 0.7], converge: 0.5, swirl: 0.8, fadeOut: true, ring: '#4fa8ff' },
  gelembung: { n: 45, tex: 'bubble', colors: ['#d8f4ff', '#bfe9ff', '#e9dcff'], size: [0.08, 0.2], speed: 0.1, height: 2.7, radius: [0.45, 0.95], wobble: 0.06, ring: '#8fd8ff' },
  hati: { n: 40, tex: 'heart', colors: ['#ff5c8a', '#ff8fb3', '#ff3d6e', '#ffc2d6'], size: [0.12, 0.22], speed: 0.14, height: 2.5, radius: [0.55, 0.95], sway: 0.4, ring: '#ff7aa8' },
  sakura: { n: 60, tex: 'petal', colors: ['#ffb7d5', '#ffd1e3', '#ff9ec4', '#fff0f6'], size: [0.09, 0.15], speed: 0.12, height: 2.8, radius: [0.5, 1.0], down: true, swirl: 0.5, spin: 3, ring: '#ffb7d5' },
  es: { n: 85, tex: 'flake', add: true, colors: ['#bae6fd', '#e0f2fe', '#7dd3fc', '#ffffff'], size: [0.08, 0.16], speed: 0.14, height: 2.7, radius: [0.45, 0.98], swirl: 0.7, spin: 2.0, twinkle: 10, ring: '#38bdf8' },
};

/* =====================================================================
   TUBUH DASAR & WAJAH
   ===================================================================== */
export function drawFaceCanvas(
  cv: HTMLCanvasElement,
  eye: string,
  mode: boolean | 'open' | 'closed' | 'happy' = 'open',
  style: AvatarFaceStyle = 'normal',
  gender: AvatarFaceGender = 'female'
) {
  const c = cv.getContext('2d')!,
    W = cv.width,
    H = cv.height;
  c.clearRect(0, 0, W, H);
  const resolvedMode = mode === true ? 'closed' : mode === false ? 'open' : mode;
  const isMale = gender === 'male';

  // Pipi merona (laki-laki tampak tegas tanpa perona di normal/vampire, lembut di emoticon/kucing)
  const blushAlpha = isMale
    ? style === 'emoticon'
      ? 0.22
      : style === 'cat'
      ? 0.14
      : 0
    : style === 'vampire'
    ? 0.24
    : style === 'emoticon'
    ? 0.36
    : 0.42;
  if (blushAlpha > 0) {
    for (const s of [-1, 1]) {
      const x = W / 2 + s * W * 0.225,
        y = H * 0.74,
        g = c.createRadialGradient(x, y, 4, x, y, 76);
      g.addColorStop(0, `rgba(255,112,135,${blushAlpha})`);
      g.addColorStop(1, 'rgba(255,112,135,0)');
      c.fillStyle = g;
      c.beginPath();
      c.ellipse(x, y, 80, 40, 0, 0, TAU);
      c.fill();
    }
  }

  c.lineCap = 'round';
  c.lineJoin = 'round';

  // Mode senang (> < + mulut ceria saat melambai)
  if (resolvedMode === 'happy') {
    c.strokeStyle = isMale ? '#2a1a1d' : '#3b2429';
    c.lineWidth = isMale ? 11 : 9;
    for (const s of [-1, 1]) {
      const x = W / 2 + s * W * 0.145;
      c.beginPath();
      c.moveTo(x - 32, H * 0.22);
      c.quadraticCurveTo(x, H * 0.18, x + 32, H * 0.22);
      c.stroke();
    }
    c.strokeStyle = '#1f1518';
    c.lineWidth = 14;
    for (const s of [-1, 1]) {
      const x = W / 2 + s * W * 0.155;
      const y = H * 0.54;
      const tipX = x - s * 36;
      const outX = x + s * 42;
      c.beginPath();
      c.moveTo(outX, y - 42);
      c.lineTo(tipX, y);
      c.lineTo(outX, y + 42);
      c.stroke();
    }
    c.fillStyle = '#cf636c';
    c.strokeStyle = '#381e22';
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(W / 2 - 28, H * 0.815);
    c.lineTo(W / 2 + 28, H * 0.815);
    c.quadraticCurveTo(W / 2, H * 0.96, W / 2 - 28, H * 0.815);
    c.closePath();
    c.fill();
    c.stroke();
    return;
  }

  // Alis sesuai gender & gaya wajah Seal Online
  c.strokeStyle =
    style === 'vampire'
      ? '#1d1216'
      : isMale
      ? 'rgba(38,24,24,0.95)'
      : 'rgba(56,35,34,0.9)';
  c.lineWidth = isMale
    ? style === 'vampire'
      ? 14
      : style === 'emoticon'
      ? 10.5
      : 12
    : style === 'vampire'
    ? 11
    : style === 'emoticon'
    ? 10
    : 8.5;

  for (const s of [-1, 1]) {
    const x = W / 2 + s * W * (style === 'emoticon' ? 0.16 : 0.145);
    c.beginPath();
    if (isMale) {
      if (style === 'vampire') {
        // Alis menukik tajam ke tengah seperti di 03:45 video laki-laki
        c.moveTo(x - s * 44, H * 0.31);
        c.quadraticCurveTo(x, H * 0.23, x + s * 46, H * 0.165);
      } else if (style === 'cat') {
        c.moveTo(x - s * 38, H * 0.255);
        c.quadraticCurveTo(x, H * 0.205, x + s * 38, H * 0.215);
      } else if (style === 'emoticon') {
        c.moveTo(x - 35, H * 0.22);
        c.quadraticCurveTo(x, H * 0.195, x + 35, H * 0.22);
      } else {
        c.moveTo(x - s * 36, H * 0.245);
        c.quadraticCurveTo(x, H * 0.195, x + s * 38, H * 0.21);
      }
    } else if (style === 'vampire') {
      c.moveTo(x - s * 42, H * 0.27);
      c.quadraticCurveTo(x, H * 0.215, x + s * 44, H * 0.19);
    } else if (style === 'emoticon') {
      c.moveTo(x - 36, H * 0.21);
      c.quadraticCurveTo(x, H * 0.185, x + 36, H * 0.21);
    } else {
      c.moveTo(x - 36, H * 0.215);
      c.quadraticCurveTo(x, H * 0.175, x + 36, H * 0.215);
    }
    c.stroke();
  }

  // Mata
  for (const s of [-1, 1]) {
    const x = W / 2 + s * W * (style === 'emoticon' ? 0.16 : 0.142);
    const y = style === 'vampire' ? H * 0.56 : style === 'emoticon' ? H * 0.58 : H * 0.545;

    if (resolvedMode === 'closed') {
      c.strokeStyle = '#24181e';
      c.lineWidth = 12;
      c.beginPath();
      c.moveTo(x - 48, y + 8);
      c.quadraticCurveTo(x, y + 28, x + 48, y + 8);
      c.stroke();
      if (!isMale) {
        c.lineWidth = 8;
        c.beginPath();
        c.moveTo(x + s * 46, y + 8);
        c.lineTo(x + s * 60, y - 4);
        c.stroke();
      }
      continue;
    }

    if (style === 'emoticon') {
      const rxDot = isMale ? 22 : 33;
      const ryDot = isMale ? 25 : 35;
      c.fillStyle = '#21181c';
      c.beginPath();
      c.ellipse(x, y + 4, rxDot, ryDot, 0, 0, TAU);
      c.fill();

      if (!isMale) {
        c.fillStyle = '#4c343a';
        c.beginPath();
        c.ellipse(x, y + 14, 21, 12, 0, 0, PI);
        c.fill();
      }

      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(x - 7, y - 6, isMale ? 6.5 : 9.5, 0, TAU);
      c.fill();

      if (!isMale) {
        c.strokeStyle = '#21181c';
        c.lineWidth = 8;
        c.beginPath();
        c.moveTo(x + s * 27, y - 16);
        c.lineTo(x + s * 43, y - 30);
        c.stroke();
      }
      continue;
    }

    const isVamp = style === 'vampire';
    const isCat = style === 'cat';
    const rx = isMale ? (isVamp ? 54 : 50) : 57;
    const ry = isMale ? (isVamp ? 46 : isCat ? 60 : 63) : isVamp ? 58 : isCat ? 70 : 75;
    const irisBase = isVamp ? '#cf2338' : isCat ? (isMale ? '#d47f2a' : '#2ca8ea') : eye;

    // Sklera putih dengan bayangan kelopak lembut
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, TAU);
    c.fill();

    c.fillStyle = 'rgba(182, 188, 210, 0.35)';
    c.beginPath();
    c.ellipse(x, y - ry * 0.25, rx * 0.96, ry * 0.55, 0, PI, TAU);
    c.fill();

    // Iris khas anime chibi Seal Online
    const ix = x - s * (isMale ? 3.5 : 4.5);
    const iy = y + 3;
    const irx = rx * (isMale ? 0.8 : 0.88);
    const iry = ry * (isMale ? 0.84 : 0.9);
    const g = c.createLinearGradient(0, iy - iry, 0, iy + iry);
    g.addColorStop(0, shade(irisBase, -0.78));
    g.addColorStop(0.55, shade(irisBase, -0.18));
    g.addColorStop(1, shade(irisBase, 0.42));
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(ix, iy, irx, iry, 0, 0, TAU);
    c.fill();

    // Pupil (vertikal tajam pada kucing/vampire laki-laki)
    c.fillStyle = isVamp ? '#2a050b' : shade(irisBase, -0.86);
    c.beginPath();
    c.ellipse(
      ix,
      iy + 2,
      irx * (isCat ? (isMale ? 0.26 : 0.34) : isMale && isVamp ? 0.3 : 0.45),
      iry * (isCat ? 0.64 : 0.48),
      0,
      0,
      TAU
    );
    c.fill();

    // Kilau putih khas Seal
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.ellipse(ix - 13, iy - 20, isMale ? 12 : 15, isMale ? 14 : 17, -0.35, 0, TAU);
    c.fill();
    c.beginPath();
    c.arc(ix + 12, iy + 20, isMale ? 5.5 : 6.5, 0, TAU);
    c.fill();

    // Garis kelopak atas
    c.strokeStyle = '#1d151c';
    c.lineWidth = isVamp ? (isMale ? 14 : 17) : isMale ? 14 : 16;
    c.beginPath();
    if (isVamp) {
      c.moveTo(x - s * (rx + 4), y - ry * (isMale ? 0.04 : 0.14));
      c.quadraticCurveTo(x, y - ry * (isMale ? 1.05 : 1.15), x + s * (rx + (isMale ? 8 : 18)), y - ry * 0.68);
    } else {
      c.ellipse(x, y, rx + 2, ry + 2, 0, PI * 1.04, PI * 1.96);
    }
    c.stroke();

    // Ekor bulu mata hanya untuk karakter perempuan
    if (!isMale) {
      c.lineWidth = 9;
      c.beginPath();
      c.moveTo(x + s * (rx - 2), y - ry * 0.42);
      c.lineTo(x + s * (rx + 21), y - ry * (isCat || isVamp ? 0.78 : 0.64));
      c.stroke();
    }

    c.lineWidth = 5;
    c.strokeStyle = 'rgba(36, 24, 30, 0.7)';
    c.beginPath();
    c.ellipse(x, y + 2, rx, ry, 0, PI * 0.16, PI * 0.84);
    c.stroke();
  }

  // Mulut sesuai gender & gaya wajah Seal Online
  if (style === 'cat') {
    c.strokeStyle = 'rgba(130, 82, 86, 0.48)';
    c.lineWidth = 4.5;
    for (const s of [-1, 1]) {
      const wx = W / 2 + s * W * 0.27;
      c.beginPath();
      c.moveTo(wx - s * 14, H * 0.72);
      c.lineTo(wx + s * 22, H * 0.69);
      c.moveTo(wx - s * 14, H * 0.78);
      c.lineTo(wx + s * 22, H * 0.8);
      c.stroke();
    }
    c.strokeStyle = '#4f282e';
    c.lineWidth = 7.5;
    c.beginPath();
    c.moveTo(W / 2 - 26, H * 0.855);
    c.quadraticCurveTo(W / 2 - 13, H * 0.91, W / 2, H * 0.855);
    c.quadraticCurveTo(W / 2 + 13, H * 0.91, W / 2 + 26, H * 0.855);
    c.stroke();
  } else if (style === 'emoticon') {
    c.strokeStyle = '#3a2429';
    c.lineWidth = 8.5;
    c.beginPath();
    c.moveTo(W / 2 - (isMale ? 16 : 20), H * 0.86);
    c.lineTo(W / 2 + (isMale ? 16 : 20), H * 0.86);
    c.stroke();
  } else if (style === 'vampire') {
    if (isMale) {
      // Cemberut tajam Vampire Laki-laki (03:45-04:05 video)
      c.strokeStyle = '#4a252a';
      c.lineWidth = 8;
      c.beginPath();
      c.moveTo(W / 2 - 24, H * 0.89);
      c.quadraticCurveTo(W / 2, H * 0.84, W / 2 + 24, H * 0.89);
      c.stroke();
    } else {
      c.strokeStyle = '#4e262c';
      c.lineWidth = 7.5;
      c.beginPath();
      c.moveTo(W / 2 - 20, H * 0.875);
      c.quadraticCurveTo(W / 2 + 4, H * 0.885, W / 2 + 22, H * 0.848);
      c.stroke();
      c.fillStyle = '#ffffff';
      c.strokeStyle = '#4e262c';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(W / 2 + 7, H * 0.865);
      c.lineTo(W / 2 + 13, H * 0.915);
      c.lineTo(W / 2 + 19, H * 0.858);
      c.closePath();
      c.fill();
      c.stroke();
    }
  } else {
    c.strokeStyle = '#5a2d33';
    c.lineWidth = 7.5;
    c.beginPath();
    c.moveTo(W / 2 - 17, H * 0.868);
    c.lineTo(W / 2 + 17, H * 0.868);
    c.stroke();
  }
}

/* =====================================================================
   RAMBUT
   ===================================================================== */
const hairMat = (rt: SceneRuntime, c: string) => toon(rt, c, { side: THREE.DoubleSide });
const HM = (geo: THREE.BufferGeometry, mat: THREE.Material) => new THREE.Mesh(geo, mat);
const taper = (k: number) => (t: number) => Math.pow(1 - t, k);

function hairPendek(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, ctx.color),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.36 * PI, 0.57 * PI, 0.68 * PI, 0.7)), m));
  for (let k = 0; k < 7; k++) {
    const az = -0.66 + k * 0.22,
      end = 0.44 + 0.03 * Math.sin(k * 2.1);
    g.add(
      HM(
        strandGeo(
          [P(0.2 * PI, az - 0.08, 0.525), P(0.32 * PI, az + 0.04, 0.552), P(end * PI, az + 0.14, 0.558)],
          { w: 0.09, d: 0.028, prof: taper(0.65) }
        ),
        m
      )
    );
  }
  for (const s of [-1, 1])
    g.add(
      HM(
        strandGeo([P(0.42 * PI, s * 1.28, 0.53), P(0.52 * PI, s * 1.24, 0.54), P(0.61 * PI, s * 1.2, 0.53)], {
          w: 0.055,
          d: 0.024,
          prof: taper(0.8),
        }),
        m
      )
    );
  ctx.attach(ctx.rig.head, g);
}
function hairAcak(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, ctx.color),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.34 * PI, 0.56 * PI, 0.67 * PI, 0.7)), m));
  const tufts = [
    [0.06, 0],
    [0.16, 0.9],
    [0.18, -0.9],
    [0.2, 2.2],
    [0.2, -2.2],
    [0.3, 1.6],
    [0.3, -1.6],
    [0.32, PI],
    [0.12, PI * 0.75],
    [0.12, -PI * 0.75],
    [0.26, 0.4],
    [0.26, -0.4],
  ];
  for (const [th, az] of tufts)
    g.add(HM(spikeGeo(P(th * PI, az, 0.42), P(Math.max(0.02, th - 0.03) * PI, az + 0.12, 0.67), 0.085, 0.05, az), m));
  for (const [az, end] of [
    [-0.55, 0.45],
    [-0.27, 0.49],
    [0, 0.47],
    [0.27, 0.5],
    [0.55, 0.44],
  ])
    g.add(
      HM(
        strandGeo([P(0.22 * PI, az, 0.52), P(0.34 * PI, az + 0.06, 0.552), P(end * PI, az + 0.1, 0.56)], {
          w: 0.1,
          d: 0.03,
          prof: taper(0.7),
        }),
        m
      )
    );
  ctx.attach(ctx.rig.head, g);
}
function hairBob(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, ctx.color),
    g = new THREE.Group();
  const cut = (az: number) => {
    const a = Math.abs(wrapAz(az));
    return lerp(0.33 * PI, 0.78 * PI, smooth(0.78, 1.2, a)) - 0.03 * PI * smooth(2.2, PI, a);
  };
  g.add(
    HM(
      paramSheet(
        (u, v) => {
          const az = PI + u * TAU,
            a = Math.abs(wrapAz(az));
          return P(v * cut(az), az, 0.535 + 0.012 * Math.sin(v * PI) + 0.075 * Math.pow(v, 2.5) * smooth(0.6, 1.2, a));
        },
        72,
        22
      ),
      m
    )
  );
  g.add(
    HM(
      paramSheet(
        (u, v) => {
          const az = -1.0 + 2.0 * u,
            bottom = (0.465 + 0.012 * Math.cos(az * 10)) * PI;
          return P(lerp(0.1 * PI, bottom, v), az, 0.549 + 0.018 * Math.sin(v * PI));
        },
        30,
        8
      ),
      m
    )
  );
  ctx.attach(ctx.rig.head, g);
}
function hairKuncir(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, ctx.color),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.33 * PI, 0.55 * PI, 0.63 * PI, 0.7)), m));
  for (const [az, end] of [
    [-0.45, 0.42],
    [-0.2, 0.45],
    [0.1, 0.43],
  ])
    g.add(
      HM(
        strandGeo(
          [P(0.18 * PI, az + 0.25, 0.525), P(0.3 * PI, az + 0.1, 0.552), P(end * PI, az - 0.08, 0.558)],
          { w: 0.1, d: 0.03, prof: taper(0.7) }
        ),
        m
      )
    );
  for (const s of [-1, 1])
    g.add(
      HM(
        strandGeo([P(0.38 * PI, s * 0.98, 0.535), P(0.5 * PI, s * 1.0, 0.55), P(0.64 * PI, s * 0.97, 0.54)], {
          w: 0.05,
          d: 0.022,
          prof: taper(0.6),
        }),
        m
      )
    );
  const base = P(0.36 * PI, PI, 0.545);
  const tail = new THREE.Group();
  tail.position.copy(base);
  g.add(tail);
  const pts = [P(0.36 * PI, PI, 0.545), V3(0, 0.3, -0.68), V3(0, 0.08, -0.84), V3(0, -0.28, -0.82), V3(0, -0.62, -0.68)].map(
    (p) => p.sub(base)
  );
  tail.add(
    HM(
      strandGeo(pts, {
        w: 0.13,
        d: 0.1,
        center: base.clone().negate(),
        seg: 28,
        prof: (t) => (t < 0.2 ? 0.55 + 2.25 * t : Math.pow(Math.max(0, (1 - t) / 0.8), 0.75)),
      }),
      m
    )
  );
  const tie = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.028, 8, 18), toon(ctx.runtime, '#ff5a7a'));
  faceDir(tie, V3(0, 0.4, -1));
  tail.add(tie);
  ctx.attach(ctx.rig.head, g);
  ctx.anim((t) => {
    tail.rotation.z = Math.sin(t * 1.8) * 0.12;
    tail.rotation.x = Math.sin(t * 1.3) * 0.05;
  });
}
function hairKerudung(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, ctx.color),
    g = new THREE.Group();
  const open = (th: number) => {
    const k = (th - 0.6 * PI) / (0.27 * PI);
    return k * k < 1 ? 0.8 * Math.sqrt(1 - k * k) : 0;
  };
  g.add(
    HM(
      paramSheet(
        (u, v) => {
          const th = v * 0.97 * PI,
            a = open(th);
          return P(th, a + u * (TAU - 2 * a), 0.556 + 0.03 * smooth(0.62 * PI, 0.95 * PI, th));
        },
        80,
        36
      ),
      m
    )
  );
  const drape = (u: number, v: number) => {
    const az = PI + u * TAU,
      f = Math.max(0, Math.cos(az));
    const y = lerp(-0.36, -0.84 - 0.12 * f * f, v),
      rad = lerp(0.41, 0.58, Math.pow(v, 0.8));
    return V3(Math.sin(az) * rad, y, Math.cos(az) * rad * 0.8);
  };
  g.add(HM(paramSheet(drape, 64, 10), m));
  const pin = new THREE.Mesh(
    new THREE.SphereGeometry(0.035, 12, 10),
    toon(ctx.runtime, '#ffd36b', { emissive: '#5a3d00', emissiveIntensity: 0.3 })
  );
  pin.position.copy(drape(0.5 + 0.69 / TAU, 0.18)).multiplyScalar(1.05);
  g.add(pin);
  ctx.attach(ctx.rig.head, g);
}
function hairTandukEmas(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#e8782a'),
    gold = toon(ctx.runtime, '#f4c542', { emissive: '#7a5200', emissiveIntensity: 0.35 }),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.35 * PI, 0.58 * PI, 0.72 * PI, 0.7)), m));
  for (const az of [-0.52, -0.3, -0.1, 0.1, 0.3, 0.52]) {
    const end = (0.47 + 0.035 * Math.cos(az * 7)) * PI;
    g.add(
      HM(
        strandGeo(
          [P(0.17 * PI, az * 0.5, 0.525), P(0.32 * PI, az * 0.9, 0.553), P(end, az * 1.15, 0.558)],
          { w: 0.085, d: 0.03, prof: taper(0.7) }
        ),
        m
      )
    );
  }
  const tails: [THREE.Group, number][] = [];
  for (const s of [-1, 1]) {
    g.add(
      HM(
        strandGeo([P(0.3 * PI, s * 0.8, 0.53), P(0.5 * PI, s * 0.86, 0.552), P(0.72 * PI, s * 0.84, 0.53)], {
          w: 0.07,
          d: 0.026,
          prof: taper(0.6),
        }),
        m
      )
    );
    const base = V3(s * 0.42, 0.27, -0.05),
      tail = new THREE.Group();
    tail.position.copy(base);
    g.add(tail);
    const pts = [
      V3(s * 0.42, 0.27, -0.05),
      V3(s * 0.62, 0.13, -0.06),
      V3(s * 0.7, -0.25, -0.05),
      V3(s * 0.68, -0.7, -0.02),
      V3(s * 0.62, -1.12, 0.02),
    ].map((p) => p.sub(base));
    tail.add(
      HM(
        strandGeo(pts, {
          w: 0.12,
          d: 0.11,
          ref: V3(s, 0, 0),
          seg: 30,
          prof: (t) => (0.7 + 0.45 * Math.sin(PI * t)) * (t > 0.8 ? (1 - t) / 0.2 : 1),
        }),
        m
      )
    );
    tails.push([tail, s]);
    const b = P(0.2 * PI, s * 0.95, 0.5);
    const prong = (pts2: number[][], w: number) =>
      g.add(
        HM(
          strandGeo(
            pts2.map((p) => V3(b.x + s * p[0], b.y + p[1], b.z + p[2])),
            { w, d: w * 0.75, ref: ZAXIS, prof: (t) => 1 - 0.65 * t, seg: 10, rad: 8 }
          ),
          gold
        )
      );
    prong([[0, 0, 0], [0.05, 0.2, -0.02], [0.04, 0.4, -0.03]], 0.04);
    prong([[0.03, 0.1, 0], [0.12, 0.17, 0], [0.19, 0.25, 0]], 0.028);
    prong([[0.045, 0.24, -0.02], [0.12, 0.31, -0.02], [0.17, 0.41, -0.02]], 0.026);
    prong([[0.04, 0.18, -0.01], [-0.02, 0.26, 0], [-0.05, 0.34, 0]], 0.024);
  }
  ctx.attach(ctx.rig.head, g);
  ctx.anim((t) => {
    for (const [tl, s] of tails) tl.rotation.z = s * (Math.sin(t * 1.6 + s) * 0.05);
  });
}
function makeBow(rt: SceneRuntime) {
  const g = new THREE.Group(),
    red = toon(rt, '#e3262f'),
    white = toon(rt, '#f6f2f4');
  const back = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), white);
  back.scale.set(0.19, 0.13, 0.03);
  back.position.z = -0.025;
  g.add(back);
  for (const s of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), red);
    loop.scale.set(0.1, 0.07, 0.035);
    loop.position.set(s * 0.085, 0.005, 0);
    loop.rotation.z = s * 0.3;
    g.add(loop);
    const end = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), red);
    end.scale.set(0.03, 0.07, 0.02);
    end.position.set(s * 0.04, -0.08, 0.005);
    end.rotation.z = s * 0.4;
    g.add(end);
  }
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.035, 14, 10), red);
  knot.position.z = 0.02;
  g.add(knot);
  return g;
}
function hairHime(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#211b2e'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.32 * PI, 0.6 * PI, 0.74 * PI, 0.9)), m));
  g.add(
    HM(
      paramSheet(
        (u, v) => {
          const az = PI - 1.4 + u * 2.8,
            y = lerp(-0.02, -0.8, v),
            rad = lerp(0.55, 0.46, Math.pow(v, 0.7));
          return V3(Math.sin(az) * rad, y, Math.cos(az) * rad);
        },
        40,
        10
      ),
      m
    )
  );
  g.add(HM(paramSheet((u, v) => P(lerp(0.08 * PI, 0.475 * PI, v), -0.98 + 1.96 * u, 0.55 + 0.014 * Math.sin(v * PI)), 30, 8), m));
  for (const s of [-1, 1]) {
    g.add(
      HM(
        strandGeo(
          [P(0.42 * PI, s * 1.0, 0.55), V3(s * 0.47, -0.22, 0.27), V3(s * 0.455, -0.52, 0.22), V3(s * 0.44, -0.82, 0.19)],
          { w: 0.075, d: 0.03, prof: () => 1, seg: 18 }
        ),
        m
      )
    );
    const bow = makeBow(ctx.runtime);
    bow.scale.setScalar(1.25);
    bow.position.copy(P(0.3 * PI, s * 1.28, 0.58));
    faceDir(bow, V3(s * 0.65, 0.2, 0.75));
    bow.rotateZ(-s * 0.25);
    g.add(bow);
  }
  const pin = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.06, 0),
    toon(ctx.runtime, '#f2c94c', { emissive: '#6b4a00', emissiveIntensity: 0.3 })
  );
  pin.position.copy(P(0.1 * PI, PI * 0.85, 0.57));
  pin.scale.set(1, 1.3, 0.6);
  g.add(pin);
  ctx.attach(ctx.rig.head, g);
}
function hairJambul(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#3b2b25'),
    g = new THREE.Group();
  const side = hairline(0.31 * PI, 0.56 * PI, 0.68 * PI, 0.5);
  g.add(
    HM(
      helmet((az) => {
        const a = Math.abs(wrapAz(az));
        return a < 0.5 ? lerp(0.41 * PI, 0.31 * PI, smooth(0, 0.5, a)) : side(az);
      }),
      m
    )
  );
  g.add(
    HM(
      paramSheet(
        (u, v) => {
          const az = PI + u * TAU,
            y = lerp(1.25, 0.1, v),
            rr = 0.5 * Math.pow(v, 1.25) * (1 + 0.07 * Math.cos(az * 7) * v);
          return V3(Math.sin(az) * rr, y, Math.cos(az) * rr - 0.05 * (1 - v));
        },
        70,
        26
      ),
      m
    )
  );
  for (const s of [-1, 1])
    g.add(
      HM(
        strandGeo([P(0.44 * PI, s * 1.2, 0.53), P(0.55 * PI, s * 1.13, 0.545), P(0.65 * PI, s * 1.06, 0.535)], {
          w: 0.06,
          d: 0.025,
          prof: taper(0.75),
        }),
        m
      )
    );
  ctx.attach(ctx.rig.head, g);
}
function hairJabrik(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#a2401f'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.33 * PI, 0.56 * PI, 0.68 * PI, 0.7)), m));
  const spikes = [
    [0.04, 0.3, 0.5],
    [0.17, 0.85, 0.55],
    [0.3, 1.45, 0.55],
    [0.43, 1.95, 0.42],
    [0.2, -0.85, 0.45],
    [0.36, -1.5, 0.4],
    [0.24, 2.5, 0.5],
    [0.32, -2.45, 0.45],
    [0.42, PI, 0.42],
    [0.14, PI - 0.3, 0.5],
    [0.12, -0.2, 0.38],
  ];
  for (const [th, az, len] of spikes)
    g.add(HM(spikeGeo(P(th * PI, az, 0.3), P(Math.max(0.02, th - 0.06) * PI, az + 0.18, 0.55 + len), 0.16, 0.09, az), m));
  for (const [az, end, sw] of [
    [-0.6, 0.5, 0.28],
    [-0.3, 0.55, 0.32],
    [0.02, 0.6, 0.36],
    [0.34, 0.56, 0.3],
    [0.62, 0.5, 0.24],
  ])
    g.add(
      HM(
        strandGeo([P(0.2 * PI, az, 0.52), P(0.36 * PI, az + sw * 0.5, 0.556), P(end * PI, az + sw, 0.566)], {
          w: 0.105,
          d: 0.034,
          prof: taper(0.75),
        }),
        m
      )
    );
  ctx.attach(ctx.rig.head, g);
}

// Kuncir Pita Silang (Black Hair Pin - 00:45 video)
function hairPitaSilang(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, ctx.color),
    ribbon = toon(ctx.runtime, '#f2e8eb'),
    pinkBand = toon(ctx.runtime, '#db7d8a'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.35 * PI, 0.59 * PI, 0.74 * PI, 0.88)), m));
  // Tirai poni penuh dengan belahan lembut & jambang panjang pipi
  for (const s of [-1, 1]) {
    g.add(
      HM(
        paramSheet(
          (u, v) => P(lerp(0.14 * PI, 0.425 * PI, v), s * lerp(0.06, 0.88, u), 0.548 + 0.014 * Math.sin(v * PI)),
          14,
          10
        ),
        m
      )
    );
    // Ujung poni lancip di tengah dahi
    g.add(
      HM(
        strandGeo([P(0.18 * PI, s * 0.06, 0.535), P(0.32 * PI, s * 0.14, 0.556), P(0.47 * PI, s * 0.2, 0.555)], {
          w: 0.062,
          d: 0.024,
          prof: taper(0.75),
        }),
        m
      )
    );
    // Jambang panjang membingkai pipi kiri-kanan
    g.add(
      HM(
        strandGeo(
          [P(0.28 * PI, s * 0.86, 0.545), V3(s * 0.5, -0.15, 0.24), V3(s * 0.47, -0.45, 0.2), V3(s * 0.42, -0.72, 0.17)],
          { w: 0.085, d: 0.032, prof: taper(0.55), seg: 18 }
        ),
        m
      )
    );
  }
  // Ekor kepang rendah terikat pita silang menyamping agar terlihat elegan dari depan & belakang
  const base = P(0.42 * PI, PI - 0.45, 0.545);
  const tail = new THREE.Group();
  tail.position.copy(base);
  g.add(tail);
  const pts = [
    V3(0, 0, 0),
    V3(0.08, -0.06, -0.14),
    V3(0.14, -0.32, -0.16),
    V3(0.16, -0.64, -0.14),
    V3(0.14, -0.96, -0.1),
  ];
  tail.add(
    HM(
      strandGeo(pts, {
        w: 0.095,
        d: 0.09,
        ref: ZAXIS,
        seg: 26,
        prof: (t) => (t < 0.72 ? lerp(0.92, 0.84, t / 0.72) : lerp(1.06, 0.08, (t - 0.72) / 0.28)),
      }),
      m
    )
  );
  // Ikat pink atas & bawah serta lilitan pita silang X
  const topTie = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.028, 8, 18), pinkBand);
  faceDir(topTie, V3(0.22, 0.35, -1));
  tail.add(topTie);
  const lowTie = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.026, 8, 18), pinkBand);
  lowTie.rotation.x = PI / 2;
  lowTie.position.set(0.16, -0.65, -0.14);
  tail.add(lowTie);
  for (let k = 0; k < 3; k++) {
    const yy = -0.16 - k * 0.15;
    for (const s of [-1, 1]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.185, 0.022, 0.175), ribbon);
      strip.position.set(0.13 + k * 0.01, yy, -0.15);
      strip.rotation.z = s * 0.45;
      tail.add(strip);
    }
  }
  ctx.attach(ctx.rig.head, g);
  ctx.anim((t) => {
    tail.rotation.z = Math.sin(t * 1.7) * 0.06;
    tail.rotation.x = Math.sin(t * 1.2) * 0.04;
  });
}

// Bob Sleek Claire (Claire Hair - 01:05 video)
function hairBobClaire(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, ctx.color),
    g = new THREE.Group();
  const cut = (az: number) => {
    const a = Math.abs(wrapAz(az));
    return lerp(0.32 * PI, 0.8 * PI, smooth(0.68, 1.18, a));
  };
  g.add(
    HM(
      paramSheet(
        (u, v) => {
          const az = PI + u * TAU,
            a = Math.abs(wrapAz(az));
          return P(v * cut(az), az, 0.535 + 0.012 * Math.sin(v * PI) + 0.068 * Math.pow(v, 2.3) * smooth(0.55, 1.2, a));
        },
        72,
        22
      ),
      m
    )
  );
  // Poni melengkung rapi khas Claire
  for (const [az, sweep, end] of [
    [-0.55, 0.18, 0.44],
    [-0.28, 0.22, 0.45],
    [0.02, 0.24, 0.43],
    [0.32, 0.14, 0.45],
    [0.58, 0.06, 0.44],
  ]) {
    g.add(
      HM(
        strandGeo([P(0.14 * PI, az, 0.525), P(0.3 * PI, az + sweep * 0.55, 0.556), P(end * PI, az + sweep, 0.555)], {
          w: 0.095,
          d: 0.028,
          prof: taper(0.75),
        }),
        m
      )
    );
  }
  ctx.attach(ctx.rig.head, g);
}

// Kuncir Dua Biru (Cute Bie Hair - 02:40 & 04:04 video)
function hairKuncirDuaBiru(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#9bc8f5'),
    tieMat = toon(ctx.runtime, '#df2c36'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.35 * PI, 0.61 * PI, 0.75 * PI, 0.88)), m));
  // Poni rata tebal khas Cute Bie Hair (menutup pelipis penuh tanpa celah)
  for (let k = -2; k <= 2; k++) {
    const az = k * 0.28;
    g.add(
      HM(
        paramSheet(
          (u, v) => P(lerp(0.13 * PI, 0.415 * PI, v), az - 0.135 + u * 0.27, 0.552 + 0.014 * Math.sin(v * PI)),
          10,
          8
        ),
        m
      )
    );
  }
  const tails: [THREE.Group, number][] = [];
  for (const s of [-1, 1]) {
    // Jambang panjang lurus di pipi
    g.add(
      HM(
        strandGeo(
          [P(0.28 * PI, s * 0.85, 0.548), V3(s * 0.49, -0.18, 0.24), V3(s * 0.47, -0.45, 0.21), V3(s * 0.43, -0.7, 0.19)],
          { w: 0.082, d: 0.028, prof: taper(0.55), seg: 16 }
        ),
        m
      )
    );
    // Ikat rambut merah & 3 untaian kuncir mekar melengkung halus
    const rootPos = P(0.28 * PI, s * 1.46, 0.55);
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.026, 8, 16), tieMat);
    faceDir(tie, V3(s, 0.3, -0.2));
    tie.position.copy(rootPos);
    g.add(tie);

    const tail = new THREE.Group();
    tail.position.copy(rootPos);
    g.add(tail);
    const fans: [number, number, number][] = [
      [0.14, -0.58, -0.04],
      [0.02, -0.68, -0.18],
      [-0.1, -0.62, -0.32],
    ];
    for (const [fx, fy, fz] of fans) {
      tail.add(
        HM(
          strandGeo(
            [
              V3(0, 0, 0),
              V3(s * (0.24 + fx * 0.4), 0.14, fz * 0.4),
              V3(s * (0.42 + fx), -0.18, fz),
              V3(s * (0.44 + fx * 0.85), fy, fz * 0.9),
            ],
            {
              w: 0.095,
              d: 0.058,
              ref: ZAXIS,
              prof: (t) => 0.32 + 0.82 * Math.sin(PI * Math.pow(t, 0.7)) * (1 - 0.52 * t),
              seg: 22,
            }
          ),
          m
        )
      );
    }
    tails.push([tail, s]);
  }
  ctx.attach(ctx.rig.head, g);
  ctx.anim((t) => {
    for (const [tl, s] of tails) tl.rotation.z = s * Math.sin(t * 1.8 + s) * 0.055;
  });
}

// Odango Merah Putih (Black Hair Ch - 02:03 video)
function hairOdangoMerah(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#241c20'),
    red = toon(ctx.runtime, '#e32a28'),
    white = toon(ctx.runtime, '#f5f2eb'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.35 * PI, 0.6 * PI, 0.74 * PI, 0.86)), m));
  // Poni hime penuh rapat dengan belahan tipis di kanan & kiri
  for (const [a0, a1] of [
    [-0.86, -0.26],
    [-0.22, 0.22],
    [0.26, 0.86],
  ]) {
    g.add(
      HM(
        paramSheet(
          (u, v) => P(lerp(0.13 * PI, 0.415 * PI, v), lerp(a0, a1, u), 0.55 + 0.013 * Math.sin(v * PI)),
          12,
          8
        ),
        m
      )
    );
  }
  for (const s of [-1, 1]) {
    g.add(
      HM(
        strandGeo([P(0.3 * PI, s * 0.86, 0.545), V3(s * 0.49, -0.18, 0.24), V3(s * 0.46, -0.52, 0.18)], {
          w: 0.078,
          d: 0.028,
          prof: taper(0.5),
          seg: 14,
        }),
        m
      )
    );
    // Cepol odango putih berbalut pita merah menyala (mirip Black Hair Ch)
    const bun = new THREE.Group();
    bun.position.copy(P(0.28 * PI, s * 1.38, 0.545));
    faceDir(bun, V3(s * 0.88, 0.54, 0));
    const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.1, 0.165, 18), red);
    wrap.rotation.x = PI / 2;
    wrap.position.z = 0.035;
    bun.add(wrap);
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.172, 20, 14), white);
    puff.scale.set(0.98, 0.98, 1.05);
    puff.position.z = 0.125;
    bun.add(puff);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.025, 8, 20), red);
    rim.position.z = 0.11;
    bun.add(rim);
    g.add(bun);
  }
  ctx.attach(ctx.rig.head, g);
}

// Kuncir Mahkota Oranye (Orange Hair Db - 01:31 video)
function hairMahkotaOranye(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#d97128'),
    gold = toon(ctx.runtime, '#e3ad34', { emissive: '#593b00', emissiveIntensity: 0.25 }),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.32 * PI, 0.57 * PI, 0.72 * PI, 0.75)), m));
  for (const [az, end] of [
    [-0.5, 0.44],
    [-0.2, 0.47],
    [0.08, 0.45],
    [0.36, 0.47],
    [0.58, 0.44],
  ]) {
    g.add(
      HM(
        strandGeo([P(0.16 * PI, az * 0.7, 0.525), P(0.3 * PI, az, 0.553), P(end * PI, az * 1.08, 0.556)], {
          w: 0.085,
          d: 0.028,
          prof: taper(0.7),
        }),
        m
      )
    );
  }
  const tails: [THREE.Group, number][] = [];
  for (const s of [-1, 1]) {
    g.add(
      HM(
        strandGeo([P(0.3 * PI, s * 0.86, 0.54), P(0.52 * PI, s * 0.94, 0.55), P(0.76 * PI, s * 0.9, 0.52)], {
          w: 0.072,
          d: 0.026,
          prof: taper(0.6),
        }),
        m
      )
    );
    const rootPos = V3(s * 0.42, 0.3, -0.16);
    const tail = new THREE.Group();
    tail.position.copy(rootPos);
    g.add(tail);
    tail.add(
      HM(
        strandGeo(
          [V3(0, 0, 0), V3(s * 0.18, -0.14, -0.16), V3(s * 0.22, -0.52, -0.18), V3(s * 0.16, -0.96, -0.12)],
          { w: 0.12, d: 0.095, ref: V3(s, 0, 0), seg: 26, prof: (t) => (0.65 + 0.5 * Math.sin(PI * t)) * (1 - 0.82 * t * t) }
        ),
        m
      )
    );
    tails.push([tail, s]);
    // Jepit lingkaran berlian emas khas Orange Hair (Db)
    const clip = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.022, 6, 4), gold);
    clip.position.set(s * 0.34, 0.54, -0.05);
    clip.rotation.set(0.2, s * 0.25, PI / 4 + s * 0.2);
    g.add(clip);
  }
  ctx.attach(ctx.rig.head, g);
  ctx.anim((t) => {
    for (const [tl, s] of tails) tl.rotation.z = s * Math.sin(t * 1.6 + s) * 0.045;
  });
}

// Cepol Dua Oranye (Orange Hair Jn - 01:44 video)
function hairCepolOranye(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#d86e54'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.32 * PI, 0.56 * PI, 0.72 * PI, 0.75)), m));
  for (const [az, end] of [
    [-0.55, 0.44],
    [-0.25, 0.47],
    [0, 0.45],
    [0.25, 0.47],
    [0.55, 0.44],
  ]) {
    g.add(
      HM(
        strandGeo([P(0.16 * PI, az * 0.7, 0.525), P(0.31 * PI, az, 0.552), P(end * PI, az, 0.556)], {
          w: 0.088,
          d: 0.028,
          prof: taper(0.75),
        }),
        m
      )
    );
  }
  for (const s of [-1, 1]) {
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.245, 22, 16), m);
    bun.scale.set(0.9, 1.08, 0.94);
    bun.position.set(s * 0.55, 0.27, -0.02);
    g.add(bun);
    const swirl = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.042, 8, 20), m);
    faceDir(swirl, V3(s, 0.2, 0));
    swirl.position.set(s * 0.68, 0.27, -0.02);
    g.add(swirl);
  }
  ctx.attach(ctx.rig.head, g);
}

// Kuncir Ombak Pink (Pink Hair Shs - 01:50 video)
function hairOmbakPink(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#db8179'),
    ribbon = toon(ctx.runtime, '#a8dfee'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.33 * PI, 0.56 * PI, 0.72 * PI, 0.75)), m));
  // Poni panjang asimetris menyamping di kanan & pendek di kiri
  g.add(
    HM(
      strandGeo([P(0.15 * PI, 0.08, 0.535), V3(0.22, 0.06, 0.48), V3(0.38, -0.25, 0.34), V3(0.42, -0.58, 0.22)], {
        w: 0.1,
        d: 0.032,
        prof: taper(0.55),
        seg: 20,
      }),
      m
    )
  );
  g.add(
    HM(
      strandGeo([P(0.18 * PI, -0.2, 0.53), P(0.34 * PI, -0.46, 0.552), P(0.54 * PI, -0.74, 0.54)], {
        w: 0.085,
        d: 0.028,
        prof: taper(0.7),
      }),
      m
    )
  );
  const tails: [THREE.Group, number][] = [];
  for (const s of [-1, 1]) {
    const rootPos = P(0.25 * PI, s * 1.38, 0.55);
    const bow = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.06), ribbon);
    bow.position.copy(rootPos).add(V3(s * 0.02, 0.04, 0));
    bow.rotation.z = s * 0.35;
    g.add(bow);

    const tail = new THREE.Group();
    tail.position.copy(rootPos);
    g.add(tail);
    tail.add(
      HM(
        strandGeo(
          [V3(0, 0, 0), V3(s * 0.18, -0.14, -0.16), V3(s * 0.24, -0.45, -0.22), V3(s * 0.18, -0.82, -0.16)],
          {
            w: 0.11,
            d: 0.095,
            ref: ZAXIS,
            seg: 28,
            prof: (t) => (0.55 + 0.45 * Math.abs(Math.sin(t * PI * 3))) * (1 - 0.68 * t),
          }
        ),
        m
      )
    );
    tails.push([tail, s]);
  }
  ctx.attach(ctx.rig.head, g);
  ctx.anim((t) => {
    for (const [tl, s] of tails) tl.rotation.z = s * Math.sin(t * 1.7 + s) * 0.05;
  });
}

// Bob Pendek Biru (Blue Hair Ohs - 01:25 video)
function hairBobBiru(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#96bde5'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.32 * PI, 0.56 * PI, 0.71 * PI, 0.7)), m));
  for (const [az, end, sw] of [
    [-0.64, 0.45, -0.08],
    [-0.36, 0.48, -0.05],
    [-0.08, 0.44, 0.06],
    [0.2, 0.46, 0.1],
    [0.48, 0.48, 0.14],
  ]) {
    g.add(
      HM(
        strandGeo([P(0.18 * PI, az, 0.525), P(0.33 * PI, az + sw * 0.5, 0.558), P(end * PI, az + sw, 0.57)], {
          w: 0.1,
          d: 0.032,
          prof: taper(0.75),
        }),
        m
      )
    );
  }
  for (const s of [-1, 1]) {
    g.add(HM(spikeGeo(P(0.34 * PI, s * 1.15, 0.5), P(0.45 * PI, s * 1.35, 0.67), 0.11, 0.055, s * 1.25), m));
    g.add(HM(spikeGeo(P(0.5 * PI, s * 1.32, 0.5), P(0.62 * PI, s * 1.48, 0.64), 0.1, 0.05, s * 1.4), m));
  }
  g.add(HM(spikeGeo(P(0.55 * PI, PI, 0.5), P(0.72 * PI, PI, 0.65), 0.14, 0.06, PI), m));
  ctx.attach(ctx.rig.head, g);
}

// Afro Pohon Hijau (Afro Tree - 02:29 video)
function hairAfroHijau(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#4f8c42'),
    mDark = hairMat(ctx.runtime, '#3f7634'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.3 * PI, 0.55 * PI, 0.72 * PI, 0.8)), mDark));
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.56, 26, 20), m);
  crown.scale.set(1.22, 0.94, 1.14);
  crown.position.set(0, 0.34, -0.05);
  g.add(crown);
  const lobes: [number, number, number, number][] = [
    [-0.44, 0.22, 0.08, 0.32],
    [0.44, 0.22, 0.08, 0.32],
    [-0.3, 0.52, -0.06, 0.34],
    [0.3, 0.52, -0.06, 0.34],
    [0, 0.58, 0.05, 0.35],
    [0, 0.28, -0.36, 0.38],
    [-0.42, -0.04, -0.14, 0.28],
    [0.42, -0.04, -0.14, 0.28],
  ];
  for (let i = 0; i < lobes.length; i++) {
    const [x, y, z, r] = lobes[i];
    const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), i % 2 ? m : mDark);
    puff.position.set(x, y, z);
    g.add(puff);
  }
  ctx.attach(ctx.rig.head, g);
}

// =====================================================================
// RAMBUT LAKI-LAKI (SEAL ONLINE MALE HAIRSTYLES 00:44 - 02:43)
// =====================================================================

// 1. Belah Tengah Rapi (Red Hair Normal - 00:44)
function hairBelahTengah(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, ctx.color),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.32 * PI, 0.56 * PI, 0.7 * PI, 0.75)), m));
  for (const s of [-1, 1]) {
    // Poni belah tengah membingkai pelipis & dahi
    g.add(
      HM(
        strandGeo(
          [P(0.14 * PI, s * 0.08, 0.535), P(0.3 * PI, s * 0.34, 0.56), P(0.5 * PI, s * 0.52, 0.558)],
          { w: 0.115, d: 0.032, prof: taper(0.65) }
        ),
        m
      )
    );
    g.add(
      HM(
        strandGeo(
          [P(0.18 * PI, s * 0.42, 0.53), P(0.36 * PI, s * 0.68, 0.556), P(0.57 * PI, s * 0.84, 0.545)],
          { w: 0.095, d: 0.028, prof: taper(0.7) }
        ),
        m
      )
    );
    // Jambang tipis di depan telinga
    g.add(
      HM(
        strandGeo([P(0.38 * PI, s * 1.1, 0.535), P(0.52 * PI, s * 1.05, 0.545), P(0.64 * PI, s * 0.98, 0.532)], {
          w: 0.06,
          d: 0.024,
          prof: taper(0.75),
        }),
        m
      )
    );
  }
  g.add(HM(spikeGeo(P(0.52 * PI, PI, 0.5), P(0.68 * PI, PI, 0.62), 0.13, 0.05, PI), m));
  ctx.attach(ctx.rig.head, g);
}

// 2. Poni Pendek Akon (Akon Hair - 00:56)
function hairPoniAkon(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, ctx.color),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.31 * PI, 0.58 * PI, 0.71 * PI, 0.76)), m));
  // Poni penuh agak pendek menutupi atas alis
  g.add(
    HM(
      paramSheet(
        (u, v) => {
          const az = -0.82 + 1.64 * u;
          const end = (0.385 + 0.03 * Math.abs(az)) * PI;
          return P(lerp(0.11 * PI, end, v), az, 0.548 + 0.014 * Math.sin(v * PI));
        },
        28,
        8
      ),
      m
    )
  );
  for (const s of [-1, 1]) {
    g.add(
      HM(
        strandGeo([P(0.2 * PI, s * 0.25, 0.53), P(0.32 * PI, s * 0.32, 0.556), P(0.45 * PI, s * 0.36, 0.554)], {
          w: 0.088,
          d: 0.026,
          prof: taper(0.75),
        }),
        m
      )
    );
    // Helai samping melengkung ke depan pipi
    g.add(
      HM(
        strandGeo([P(0.32 * PI, s * 0.96, 0.54), P(0.5 * PI, s * 0.94, 0.552), P(0.65 * PI, s * 0.84, 0.535)], {
          w: 0.075,
          d: 0.026,
          prof: taper(0.65),
        }),
        m
      )
    );
  }
  ctx.attach(ctx.rig.head, g);
}

// 3. Darek Perak (Darek Hair - 01:02)
function hairDarekPerak(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#d9e7f7'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.32 * PI, 0.58 * PI, 0.72 * PI, 0.78)), m));
  // Poni berlapis menyapu miring ke kanan & kiri
  for (const [az, sweep, end] of [
    [-0.58, 0.18, 0.46],
    [-0.24, 0.24, 0.45],
    [0.06, 0.26, 0.43],
    [0.36, 0.14, 0.46],
    [0.62, 0.08, 0.47],
  ]) {
    g.add(
      HM(
        strandGeo([P(0.14 * PI, az, 0.53), P(0.31 * PI, az + sweep * 0.5, 0.562), P(end * PI, az + sweep, 0.564)], {
          w: 0.1,
          d: 0.032,
          prof: taper(0.7),
        }),
        m
      )
    );
  }
  // Jumbai pelipis mekar khas Darek & ujung tengkuk
  for (const s of [-1, 1]) {
    g.add(HM(spikeGeo(P(0.3 * PI, s * 1.15, 0.51), P(0.42 * PI, s * 1.42, 0.7), 0.125, 0.06, s * 1.3), m));
    g.add(HM(spikeGeo(P(0.48 * PI, s * 1.25, 0.51), P(0.6 * PI, s * 1.42, 0.68), 0.11, 0.055, s * 1.35), m));
    g.add(
      HM(
        strandGeo([P(0.34 * PI, s * 0.9, 0.54), P(0.5 * PI, s * 0.88, 0.555), P(0.64 * PI, s * 0.84, 0.54)], {
          w: 0.072,
          d: 0.028,
          prof: taper(0.6),
        }),
        m
      )
    );
  }
  g.add(HM(spikeGeo(P(0.44 * PI, PI - 0.18, 0.5), P(0.58 * PI, PI - 0.25, 0.7), 0.13, 0.06, PI), m));
  g.add(HM(spikeGeo(P(0.56 * PI, PI + 0.15, 0.5), P(0.7 * PI, PI + 0.2, 0.67), 0.125, 0.055, PI), m));
  ctx.attach(ctx.rig.head, g);
}

// 4. Jambul Cokelat Sp (Brown Hair Sp - 01:14)
function hairJambulCokelat(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#5e3f30'),
    g = new THREE.Group();
  const side = hairline(0.31 * PI, 0.56 * PI, 0.69 * PI, 0.58);
  g.add(
    HM(
      helmet((az) => {
        const a = Math.abs(wrapAz(az));
        return a < 0.48 ? lerp(0.39 * PI, 0.31 * PI, smooth(0, 0.48, a)) : side(az);
      }),
      m
    )
  );
  // Jambul tinggi kokoh menyapu sedikit ke belakang (seperti 01:14 video)
  g.add(
    HM(
      paramSheet(
        (u, v) => {
          const az = PI + u * TAU;
          const y = lerp(1.08, 0.14, v);
          const rr = 0.46 * Math.pow(v, 1.18) * (1 + 0.06 * Math.cos(az * 5) * v);
          return V3(Math.sin(az) * rr, y, Math.cos(az) * rr - 0.11 * (1 - v));
        },
        60,
        24
      ),
      m
    )
  );
  for (const s of [-1, 1]) {
    g.add(
      HM(
        strandGeo([P(0.41 * PI, s * 1.18, 0.532), P(0.53 * PI, s * 1.12, 0.545), P(0.63 * PI, s * 1.05, 0.535)], {
          w: 0.062,
          d: 0.025,
          prof: taper(0.75),
        }),
        m
      )
    );
  }
  ctx.attach(ctx.rig.head, g);
}

// 5. Kuncir Pirang Jn (Blonde Hair Jn - 01:27)
function hairKuncirPirangJn(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#e2c16a'),
    tieMat = toon(ctx.runtime, '#2b2430'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.3 * PI, 0.56 * PI, 0.67 * PI, 0.68)), m));
  // Poni ikonik melengkung anggun dari garis rambut dahi menyamping kanan (01:27 video)
  g.add(
    HM(
      strandGeo(
        [
          P(0.14 * PI, 0.04, 0.53),
          P(0.26 * PI, 0.14, 0.575),
          V3(0.14, 0.14, 0.565),
          V3(0.22, -0.08, 0.55),
          V3(0.25, -0.34, 0.48),
        ],
        {
          w: 0.12,
          d: 0.055,
          ref: V3(0, 0, 1),
          seg: 24,
          prof: (t) => (t < 0.25 ? 0.55 + 1.8 * t : Math.pow(Math.max(0.06, (1 - t) / 0.75), 0.72)),
        }
      ),
      m
    )
  );
  // Helai poni halus kiri & jambang samping rapi
  g.add(
    HM(
      strandGeo([P(0.18 * PI, -0.08, 0.53), P(0.3 * PI, -0.32, 0.555), P(0.42 * PI, -0.56, 0.548)], {
        w: 0.075,
        d: 0.024,
        prof: taper(0.75),
      }),
      m
    )
  );
  for (const s of [-1, 1]) {
    g.add(
      HM(
        strandGeo([P(0.36 * PI, s * 1.06, 0.535), P(0.49 * PI, s * 1.04, 0.548), P(0.61 * PI, s * 0.98, 0.535)], {
          w: 0.055,
          d: 0.022,
          prof: taper(0.75),
        }),
        m
      )
    );
  }
  // Kuncir kecil di belakang kepala
  const base = P(0.38 * PI, PI, 0.54);
  const tail = new THREE.Group();
  tail.position.copy(base);
  g.add(tail);
  tail.add(
    HM(
      strandGeo(
        [V3(0, 0, 0), V3(0, 0.04, -0.18), V3(0, -0.18, -0.25), V3(0, -0.44, -0.2)],
        { w: 0.1, d: 0.085, ref: ZAXIS, seg: 20, prof: (t) => (t < 0.2 ? 0.6 + 2 * t : Math.pow(1 - t, 0.75)) }
      ),
      m
    )
  );
  const tie = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.024, 8, 16), tieMat);
  faceDir(tie, V3(0, 0.25, -1));
  tail.add(tie);
  ctx.attach(ctx.rig.head, g);
  ctx.anim((t) => {
    tail.rotation.z = Math.sin(t * 1.7) * 0.06;
  });
}

// 6. Jabrik Biru Langit (Blue Hair Shs - 01:40)
function hairJabrikBiru(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#54a9ea'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.31 * PI, 0.56 * PI, 0.69 * PI, 0.74)), m));
  // Puncak jabrik menyapu ke atas & belakang
  const spikes: [number, number, number, number][] = [
    [0.05, PI - 0.1, 0.56, 0.15],
    [0.14, PI + 0.35, 0.54, 0.14],
    [0.14, PI - 0.45, 0.54, 0.14],
    [0.24, PI, 0.52, 0.14],
    [0.28, PI + 0.65, 0.48, 0.13],
    [0.28, PI - 0.65, 0.48, 0.13],
    [0.18, 1.35, 0.46, 0.13],
    [0.18, -1.35, 0.46, 0.13],
    [0.36, 1.55, 0.42, 0.115],
    [0.36, -1.55, 0.42, 0.115],
    [0.44, PI, 0.42, 0.125],
  ];
  for (const [th, az, len, rad] of spikes) {
    g.add(
      HM(
        spikeGeo(P(th * PI, az, 0.38), P(Math.max(0.02, th - 0.05) * PI, az + (az >= 0 ? 0.08 : -0.08), 0.54 + len), rad, rad * 0.55, az),
        m
      )
    );
  }
  for (const [az, end, sw] of [
    [-0.58, 0.46, -0.14],
    [-0.25, 0.49, 0.12],
    [0.08, 0.47, 0.18],
    [0.42, 0.48, 0.16],
  ]) {
    g.add(
      HM(
        strandGeo([P(0.16 * PI, az, 0.525), P(0.32 * PI, az + sw * 0.5, 0.558), P(end * PI, az + sw, 0.562)], {
          w: 0.1,
          d: 0.032,
          prof: taper(0.7),
        }),
        m
      )
    );
  }
  ctx.attach(ctx.rig.head, g);
}

// 7. Belah Hijau Oh (Green Hair Oh - 01:46)
function hairBelahHijau(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#216944'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.32 * PI, 0.56 * PI, 0.7 * PI, 0.76)), m));
  // Dua jambul belah ringan di mahkota atas
  for (const s of [-1, 1]) {
    g.add(HM(spikeGeo(P(0.1 * PI, s * 0.5, 0.46), P(0.06 * PI, s * 0.9, 0.72), 0.135, 0.06, s * 0.7), m));
    // Poni belah tengah membentuk tirai M-shape
    g.add(
      HM(
        strandGeo([P(0.14 * PI, s * 0.06, 0.535), P(0.31 * PI, s * 0.32, 0.56), P(0.49 * PI, s * 0.5, 0.556)], {
          w: 0.115,
          d: 0.032,
          prof: taper(0.68),
        }),
        m
      )
    );
    g.add(
      HM(
        strandGeo([P(0.2 * PI, s * 0.48, 0.53), P(0.38 * PI, s * 0.72, 0.555), P(0.58 * PI, s * 0.85, 0.54)], {
          w: 0.088,
          d: 0.028,
          prof: taper(0.65),
        }),
        m
      )
    );
  }
  g.add(HM(spikeGeo(P(0.45 * PI, PI, 0.5), P(0.62 * PI, PI, 0.64), 0.13, 0.05, PI), m));
  ctx.attach(ctx.rig.head, g);
}

// 8. Tirai Perak Shb (Gray Hair Shb - 01:59)
function hairTiraiPerak(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#9ca3af'),
    g = new THREE.Group();
  // Bob tirai berlapis bervolume menyelimuti samping wajah & belakang (01:59 video)
  const cut = (az: number) => {
    const a = Math.abs(wrapAz(az));
    return lerp(0.32 * PI, 0.73 * PI, smooth(0.55, 1.05, a));
  };
  g.add(
    HM(
      paramSheet(
        (u, v) => {
          const az = PI + u * TAU,
            a = Math.abs(wrapAz(az));
          return P(v * cut(az), az, 0.545 + 0.015 * Math.sin(v * PI) + 0.085 * Math.pow(v, 2.0) * smooth(0.5, 1.15, a));
        },
        72,
        22
      ),
      m
    )
  );
  // Tirai poni tebal terbelah asimetris di depan
  for (const s of [-1, 1]) {
    g.add(
      HM(
        strandGeo(
          [P(0.11 * PI, s * 0.06, 0.538), P(0.31 * PI, s * 0.36, 0.578), P(0.55 * PI, s * 0.62, 0.582)],
          { w: 0.135, d: 0.038, prof: taper(0.55) }
        ),
        m
      )
    );
    g.add(
      HM(
        strandGeo(
          [P(0.18 * PI, s * 0.42, 0.54), V3(s * 0.5, 0.04, 0.32), V3(s * 0.52, -0.34, 0.22)],
          { w: 0.13, d: 0.042, prof: taper(0.5), seg: 16 }
        ),
        m
      )
    );
  }
  ctx.attach(ctx.rig.head, g);
}

// 9. Runcing Cokelat Fm (Brown Hair Fm - 02:11)
function hairRuncingCokelat(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#884a2d'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.31 * PI, 0.55 * PI, 0.69 * PI, 0.74)), m));
  const tufts: [number, number, number][] = [
    [0.08, 0.2, 0.3],
    [0.14, 1.1, 0.34],
    [0.14, -1.1, 0.34],
    [0.24, 2.1, 0.35],
    [0.24, -2.1, 0.35],
    [0.22, PI, 0.36],
    [0.36, 1.55, 0.3],
    [0.36, -1.55, 0.3],
    [0.44, PI - 0.5, 0.3],
    [0.44, PI + 0.5, 0.3],
  ];
  for (const [th, az, len] of tufts) {
    g.add(HM(spikeGeo(P(th * PI, az, 0.44), P(Math.max(0.02, th - 0.04) * PI, az, 0.53 + len), 0.115, 0.055, az), m));
  }
  for (const [az, end] of [
    [-0.5, 0.45],
    [-0.18, 0.46],
    [0.18, 0.46],
    [0.5, 0.45],
  ]) {
    g.add(
      HM(
        strandGeo([P(0.18 * PI, az, 0.525), P(0.32 * PI, az + 0.04, 0.555), P(end * PI, az + 0.06, 0.556)], {
          w: 0.095,
          d: 0.028,
          prof: taper(0.75),
        }),
        m
      )
    );
  }
  ctx.attach(ctx.rig.head, g);
}

// 10. Poni Salmon Lembut (Light Brown Hair - 02:30)
function hairPoniSalmon(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#df9d8c'),
    g = new THREE.Group();
  const cut = (az: number) => {
    const a = Math.abs(wrapAz(az));
    return lerp(0.33 * PI, 0.72 * PI, smooth(0.68, 1.25, a));
  };
  g.add(
    HM(
      paramSheet(
        (u, v) => {
          const az = PI + u * TAU,
            a = Math.abs(wrapAz(az));
          return P(v * cut(az), az, 0.54 + 0.014 * Math.sin(v * PI) + 0.062 * Math.pow(v, 2.2) * smooth(0.65, 1.25, a));
        },
        72,
        22
      ),
      m
    )
  );
  // Poni lembut menyebar rapi di dahi + jambang runcing ke pipi
  for (const [az, end, sw] of [
    [-0.64, 0.44, -0.06],
    [-0.34, 0.46, -0.04],
    [-0.04, 0.44, 0.05],
    [0.26, 0.46, 0.08],
    [0.56, 0.45, 0.1],
  ]) {
    g.add(
      HM(
        strandGeo([P(0.14 * PI, az, 0.528), P(0.3 * PI, az + sw * 0.5, 0.556), P(end * PI, az + sw, 0.558)], {
          w: 0.095,
          d: 0.028,
          prof: taper(0.72),
        }),
        m
      )
    );
  }
  for (const s of [-1, 1]) {
    g.add(
      HM(
        strandGeo([P(0.3 * PI, s * 0.94, 0.545), V3(s * 0.5, -0.14, 0.25), V3(s * 0.46, -0.42, 0.22)], {
          w: 0.09,
          d: 0.032,
          prof: taper(0.6),
          seg: 14,
        }),
        m
      )
    );
  }
  ctx.attach(ctx.rig.head, g);
}

// 11. Kuncir Pirang Rapi (Tied Hair - 02:42)
function hairKuncirPirangRapi(ctx: BuildContext) {
  const m = hairMat(ctx.runtime, '#c9a679'),
    tieMat = toon(ctx.runtime, '#4a85b5'),
    g = new THREE.Group();
  g.add(HM(helmet(hairline(0.32 * PI, 0.56 * PI, 0.65 * PI, 0.74)), m));
  // Poni belah rapi berbingkai di kedua pelipis (02:42 video)
  for (const s of [-1, 1]) {
    g.add(
      HM(
        strandGeo([P(0.14 * PI, s * 0.08, 0.532), P(0.3 * PI, s * 0.36, 0.556), P(0.48 * PI, s * 0.56, 0.552)], {
          w: 0.11,
          d: 0.03,
          prof: taper(0.68),
        }),
        m
      )
    );
    g.add(
      HM(
        strandGeo([P(0.28 * PI, s * 0.9, 0.538), P(0.48 * PI, s * 0.92, 0.548), P(0.66 * PI, s * 0.86, 0.532)], {
          w: 0.068,
          d: 0.025,
          prof: taper(0.65),
        }),
        m
      )
    );
  }
  // Kuncir belakang sedang diikat karet biru lembut
  const base = P(0.37 * PI, PI, 0.54);
  const tail = new THREE.Group();
  tail.position.copy(base);
  g.add(tail);
  tail.add(
    HM(
      strandGeo(
        [V3(0, 0, 0), V3(0, 0.06, -0.18), V3(0, -0.16, -0.26), V3(0, -0.48, -0.22)],
        { w: 0.11, d: 0.095, ref: ZAXIS, seg: 22, prof: (t) => (t < 0.22 ? 0.55 + 2 * t : Math.pow(1 - t, 0.72)) }
      ),
      m
    )
  );
  const tie = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.025, 8, 18), tieMat);
  faceDir(tie, V3(0, 0.3, -1));
  tail.add(tie);
  ctx.attach(ctx.rig.head, g);
  ctx.anim((t) => {
    tail.rotation.z = Math.sin(t * 1.7) * 0.08;
    tail.rotation.x = Math.sin(t * 1.2) * 0.04;
  });
}

/* =====================================================================
   BAJU (+ MIGRASI SERAGAM HQ)
   ===================================================================== */
const TORSO_PROF = [
  [0.001, 0.565],
  [0.205, 0.565],
  [0.209, 0.62],
  [0.206, 0.7],
  [0.212, 0.82],
  [0.222, 0.93],
  [0.226, 0.99],
  [0.214, 1.045],
  [0.17, 1.1],
  [0.1, 1.135],
  [0.001, 1.142],
];
const TZ = 0.76;
function torsoR(y: number) {
  for (let i = 1; i < TORSO_PROF.length - 1; i++) {
    const [r0, y0] = TORSO_PROF[i],
      [r1, y1] = TORSO_PROF[i + 1];
    if (y >= y0 && y <= y1) return lerp(r0, r1, (y - y0) / (y1 - y0));
  }
  return 0.2;
}
const frontZ = (x: number, y: number) => {
  const r = torsoR(y);
  return TZ * Math.sqrt(Math.max(0, r * r - x * x));
};
function torsoMesh(mat: THREE.Material) {
  const g = new THREE.LatheGeometry(TORSO_PROF.map((p) => new THREE.Vector2(p[0], p[1])), 40);
  const p = g.attributes.position,
    uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setY(i, (p.getY(i) - 0.565) / 0.577);
  g.scale(1, 1, TZ);
  return new THREE.Mesh(g, mat);
}
function sleeves(ctx: BuildContext, mat: THREE.Material, long: boolean) {
  for (let i = 0; i < 2; i++) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 10, 0, TAU, 0, PI / 2), mat));
    const len = long ? 0.39 : 0.19;
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.09, long ? 0.083 : 0.092, len, 16, 1, true), mat);
    cyl.position.y = -len / 2;
    g.add(cyl);
    ctx.attach(ctx.rig.arms[i], g);
  }
}
function cuffs(ctx: BuildContext, mat: THREE.Material) {
  for (let i = 0; i < 2; i++) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.084, 0.017, 8, 18), mat);
    t.rotation.x = PI / 2;
    t.position.y = -0.385;
    ctx.attach(ctx.rig.arms[i], t);
  }
}
function collarRing(ctx: BuildContext, mat: THREE.Material) {
  const c = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.017, 8, 22), mat);
  c.rotation.x = PI / 2;
  c.scale.y = 0.9;
  c.position.y = 1.138;
  ctx.attach(ctx.rig.body, c);
}
function bajuKaos(ctx: BuildContext) {
  const mat = toon(ctx.runtime, ctx.color, { side: THREE.DoubleSide });
  ctx.attach(ctx.rig.body, torsoMesh(mat));
  sleeves(ctx, mat, false);
  collarRing(ctx, toon(ctx.runtime, shade(ctx.color, -0.15)));
}
function bajuKemeja(ctx: BuildContext) {
  const c = ctx.color,
    mat = toon(ctx.runtime, c, { side: THREE.DoubleSide }),
    body = ctx.rig.body;
  ctx.attach(body, torsoMesh(mat));
  sleeves(ctx, mat, false);
  const collar = toon(ctx.runtime, shade(c, 0.1));
  for (const s of [-1, 1]) {
    const sh = new THREE.Shape();
    sh.moveTo(0, 0);
    sh.lineTo(0.12, 0.01);
    sh.lineTo(0.035, -0.11);
    sh.closePath();
    const f = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false }), collar);
    f.position.set(s * 0.012, 1.13, 0.098);
    f.scale.x = s;
    f.rotation.x = -0.72;
    ctx.attach(body, f);
  }
  const btn = toon(ctx.runtime, '#c9ceda');
  for (const y of [1.0, 0.88, 0.76, 0.64]) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 8), btn);
    b.position.set(0, y, frontZ(0, y) + 0.004);
    ctx.attach(body, b);
  }
  const pocket = roundedBox(0.085, 0.085, 0.012, 0.014, toon(ctx.runtime, shade(c, -0.06)));
  pocket.position.set(0.1, 0.9, frontZ(0.1, 0.9) + 0.003);
  ctx.attach(body, pocket);
}
function bajuHoodie(ctx: BuildContext) {
  const c = ctx.color,
    mat = toon(ctx.runtime, c, { side: THREE.DoubleSide }),
    dark = toon(ctx.runtime, shade(c, -0.18)),
    body = ctx.rig.body;
  ctx.attach(body, torsoMesh(mat));
  sleeves(ctx, mat, true);
  cuffs(ctx, dark);
  const hood = new THREE.Group();
  hood.position.y = 1.085;
  hood.rotation.y = -0.3927;
  const tor = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.06, 10, 26, PI * 1.25), mat);
  tor.rotation.x = -PI / 2;
  hood.add(tor);
  ctx.attach(body, hood);
  const pocket = roundedBox(0.24, 0.11, 0.016, 0.035, dark);
  pocket.position.set(0, 0.71, frontZ(0, 0.71) + 0.002);
  ctx.attach(body, pocket);
  const str = toon(ctx.runtime, '#f4f4f6');
  for (const s of [-1, 1]) {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0065, 0.13, 6), str);
    d.position.set(s * 0.04, 1.02, frontZ(s * 0.04, 1.02) + 0.012);
    d.rotation.x = -0.22;
    ctx.attach(body, d);
  }
}
function bajuVarsity(ctx: BuildContext) {
  const c = ctx.color,
    mat = toon(ctx.runtime, c, { side: THREE.DoubleSide }),
    cream = toon(ctx.runtime, '#f3ead8', { side: THREE.DoubleSide }),
    body = ctx.rig.body;
  ctx.attach(body, torsoMesh(mat));
  sleeves(ctx, cream, true);
  const rib = toon(ctx.runtime, shade(c, -0.22)),
    stripe = toon(ctx.runtime, '#f3ead8');
  cuffs(ctx, rib);
  for (const [y, m, r] of [
    [0.585, rib, 0.017],
    [0.615, stripe, 0.008],
  ] as [number, THREE.Material, number][]) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(torsoR(y) + 0.004, r, 6, 40), m);
    t.scale.y = TZ;
    t.rotation.x = PI / 2;
    t.position.y = y;
    ctx.attach(body, t);
  }
  collarRing(ctx, rib);
  const zip = toon(ctx.runtime, '#d9dce4');
  for (let y = 0.62; y < 1.08; y += 0.06) {
    const z = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.05, 0.008), zip);
    z.position.set(0, y, frontZ(0, y) + 0.003);
    ctx.attach(body, z);
  }
  const star = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shapeFrom(starPts(0.05, 0.022)), { depth: 0.01, bevelEnabled: false }),
    toon(ctx.runtime, '#ffc94a')
  );
  star.position.set(0.1, 0.93, frontZ(0.1, 0.93) - 0.002);
  ctx.attach(body, star);
}
function bajuGaris(ctx: BuildContext) {
  const c = ctx.color;
  const tex = canvasTex(
    4,
    16,
    (g) => {
      g.fillStyle = c;
      g.fillRect(0, 0, 4, 8);
      g.fillStyle = '#ffffff';
      g.fillRect(0, 8, 4, 8);
    },
    { repeatY: 7, nearest: true }
  );
  const tex2 = tex.clone();
  tex2.repeat.set(1, 2.4);
  tex2.needsUpdate = true;
  const mat = toon(ctx.runtime, '#ffffff', { map: tex, side: THREE.DoubleSide }),
    mat2 = toon(ctx.runtime, '#ffffff', { map: tex2, side: THREE.DoubleSide });
  ctx.attach(ctx.rig.body, torsoMesh(mat));
  sleeves(ctx, mat2, false);
  collarRing(ctx, toon(ctx.runtime, shade(c, -0.15)));
}
// Migrasi seragam HQ: Jas Akademi Dongker, Hoodie Biru Langit, Hoodie Hijau Apel, Rompi Akademi
function bajuJasAkademi(ctx: BuildContext) {
  const c = ctx.color || '#1e3a6e',
    jacket = toon(ctx.runtime, c, { side: THREE.DoubleSide }),
    shirt = toon(ctx.runtime, '#f8fafc'),
    tieM = toon(ctx.runtime, '#dc2626'),
    gold = toon(ctx.runtime, '#fbbf24', { emissive: '#6b4a00', emissiveIntensity: 0.25 }),
    body = ctx.rig.body;
  ctx.attach(body, torsoMesh(jacket));
  sleeves(ctx, jacket, true);
  cuffs(ctx, shirt);
  // kerah kemeja V & dasi merah
  const vShirt = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shapeFrom([[-0.065, 0.14], [0.065, 0.14], [0, -0.09]]), { depth: 0.012, bevelEnabled: false }),
    shirt
  );
  vShirt.position.set(0, 1.0, frontZ(0, 1.0) + 0.002);
  ctx.attach(body, vShirt);
  const tie = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shapeFrom([[-0.02, 0.09], [0.02, 0.09], [0.026, -0.16], [0, -0.21], [-0.026, -0.16]]), {
      depth: 0.01,
      bevelEnabled: false,
    }),
    tieM
  );
  tie.position.set(0, 0.96, frontZ(0, 0.96) + 0.012);
  ctx.attach(body, tie);
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.01, 12), gold);
  pin.rotation.x = PI / 2;
  pin.position.set(0.105, 0.95, frontZ(0.105, 0.95) + 0.006);
  ctx.attach(body, pin);
  collarRing(ctx, toon(ctx.runtime, shade(c, -0.2)));
}
function bajuHoodieHQ(ctx: BuildContext) {
  bajuHoodie(ctx);
  const star = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shapeFrom(starPts(0.04, 0.018)), { depth: 0.01, bevelEnabled: false }),
    toon(ctx.runtime, '#fde047')
  );
  star.position.set(0.09, 0.92, frontZ(0.09, 0.92) + 0.002);
  ctx.attach(ctx.rig.body, star);
}
function bajuRompiAkademi(ctx: BuildContext) {
  const c = ctx.color || '#312e81',
    shirt = toon(ctx.runtime, '#f8fafc', { side: THREE.DoubleSide }),
    vest = toon(ctx.runtime, shade(c, -0.1)),
    ribbon = toon(ctx.runtime, '#e11d48'),
    body = ctx.rig.body;
  ctx.attach(body, torsoMesh(vest));
  sleeves(ctx, shirt, true);
  cuffs(ctx, toon(ctx.runtime, '#e2e8f0'));
  for (const s of [-1, 1]) {
    const sh = new THREE.Shape();
    sh.moveTo(0, 0);
    sh.lineTo(0.11, 0.01);
    sh.lineTo(0.032, -0.1);
    sh.closePath();
    const f = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false }), shirt);
    f.position.set(s * 0.012, 1.13, 0.1);
    f.scale.x = s;
    f.rotation.x = -0.7;
    ctx.attach(body, f);
  }
  const bow = makeBow(ctx.runtime);
  bow.scale.setScalar(0.5);
  bow.position.set(0, 1.03, frontZ(0, 1.03) + 0.025);
  ctx.attach(body, bow);
  const trim = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.015, 6, 36), ribbon);
  trim.scale.y = TZ;
  trim.rotation.x = PI / 2;
  trim.position.y = 0.59;
  ctx.attach(body, trim);
}

// 5 Kostum Baju Eksklusif dari index_ce04456e.html (Almamater, Haori Biru/Lime, Kostum Sekolah, Armor Kardus)
function profR(prof: number[][], y: number) {
  for (let i = 0; i < prof.length - 1; i++) {
    const [r0, y0] = prof[i],
      [r1, y1] = prof[i + 1];
    if (y0 !== y1 && (y - y0) * (y - y1) <= 0) return lerp(r0, r1, (y - y0) / (y1 - y0));
  }
  return y < prof[0][1] ? prof[0][0] : prof[prof.length - 1][0];
}
const shellZ = (prof: number[][], x: number, y: number) => {
  const r = profR(prof, y);
  return TZ * Math.sqrt(Math.max(0, r * r - x * x));
};
function onShell(prof: number[][], obj: THREE.Object3D, x: number, y: number, off = 0.004) {
  const z = shellZ(prof, x, y);
  obj.position.set(x, y, z + off);
  obj.rotation.y = Math.atan2(x, z / (TZ * TZ) + 1e-6);
  return obj;
}
function frontStrip(
  prof: number[][],
  pts: number[][],
  { w, d = 0.006, off = 0.008, pf = () => 1 }: { w: number; d?: number; off?: number; pf?: (t: number) => number }
) {
  return strandGeo(
    pts.map(([x, y]) => V3(x, y, shellZ(prof, x, y) + off)),
    { w, d, prof: pf, ref: V3(0, 0, 1), seg: 24, rad: 8 }
  );
}
interface ShellCanvasHelper {
  c: CanvasRenderingContext2D;
  W: number;
  H: number;
  X: (x: number, y: number) => number;
  Y: (y: number) => number;
  at: (x: number, y: number) => [number, number];
  path: (pts: number[][], closed?: boolean) => void;
  poly: (pts: number[][], fill?: string | null, stroke?: string | null, lw?: number) => void;
  line: (pts: number[][], stroke: string, lw?: number) => void;
}
function shellMesh(
  rt: SceneRuntime,
  prof: number[][],
  draw: (F: ShellCanvasHelper) => void,
  { W = 512, H = 256, bg = '#ffffff' } = {}
) {
  const ys = prof.map((p) => p[1]),
    y0 = Math.min(...ys),
    y1 = Math.max(...ys);
  const g = new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p[0], p[1])), 48);
  const p = g.attributes.position,
    uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setY(i, (p.getY(i) - y0) / (y1 - y0));
  g.scale(1, 1, TZ);
  const tex = canvasTex(W, H, (c) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);
    const F: ShellCanvasHelper = {
      c,
      W,
      H,
      X: (x, y) => W * (0.5 + Math.asin(clamp(x / profR(prof, Math.min(y, 1.125)), -1, 1)) / TAU),
      Y: (y) => H * (1 - (y - y0) / (y1 - y0)),
      at: (x, y) => [F.X(x, y), F.Y(y)],
      path(pts, closed = true) {
        c.beginPath();
        const n = closed ? pts.length : pts.length - 1;
        for (let i = 0; i < n; i++) {
          const a = pts[i],
            b = pts[(i + 1) % pts.length];
          for (let k = 0; k < 8; k++) {
            const x = lerp(a[0], b[0], k / 8),
              y = lerp(a[1], b[1], k / 8);
            if (i === 0 && k === 0) c.moveTo(F.X(x, y), F.Y(y));
            else c.lineTo(F.X(x, y), F.Y(y));
          }
        }
        if (closed) c.closePath();
        else {
          const e = pts[pts.length - 1];
          c.lineTo(F.X(e[0], e[1]), F.Y(e[1]));
        }
      },
      poly(pts, fill, stroke, lw = 3) {
        F.path(pts);
        if (fill) {
          c.fillStyle = fill;
          c.fill();
        }
        if (stroke) {
          c.strokeStyle = stroke;
          c.lineWidth = lw;
          c.lineJoin = 'round';
          c.stroke();
        }
      },
      line(pts, stroke, lw = 3) {
        F.path(pts, false);
        c.strokeStyle = stroke;
        c.lineWidth = lw;
        c.lineJoin = 'round';
        c.lineCap = 'round';
        c.stroke();
      },
    };
    draw(F);
  });
  tex.wrapS = THREE.RepeatWrapping;
  tex.offset.x = 0.5;
  return new THREE.Mesh(g, toon(rt, '#ffffff', { map: tex, side: THREE.DoubleSide }));
}
function innerCap(ctx: BuildContext, color: string, y = 0.6, r = 0.2) {
  const cap = new THREE.Mesh(new THREE.CircleGeometry(r, 28), toon(ctx.runtime, color, { side: THREE.DoubleSide }));
  cap.rotation.x = PI / 2;
  cap.scale.y = TZ;
  cap.position.y = y;
  ctx.attach(ctx.rig.body, cap, false);
}
function shirtCollar(ctx: BuildContext, mat: THREE.Material, z = 0.098) {
  for (const s of [-1, 1]) {
    const sh = new THREE.Shape();
    sh.moveTo(0, 0);
    sh.lineTo(0.12, 0.01);
    sh.lineTo(0.035, -0.11);
    sh.closePath();
    const f = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false }), mat);
    f.position.set(s * 0.012, 1.13, z);
    f.scale.x = s;
    f.rotation.x = -0.72;
    ctx.attach(ctx.rig.body, f);
  }
}
function kamon(c: CanvasRenderingContext2D, x: number, y: number, s: number, petal: string, mid: string) {
  c.fillStyle = petal;
  for (const [dx, dy] of [
    [0, -1],
    [-1, 0],
    [1, 0],
    [0, 1],
  ])
    c.fillRect(x + dx * s - s / 2, y + dy * s - s / 2, s, s);
  c.fillStyle = mid;
  c.fillRect(x - s / 2, y - s / 2, s, s);
}

const BLAZER_PROF = [[0.236, 0.52], [0.216, 0.58], [0.209, 0.62], ...TORSO_PROF.slice(3)];
function bajuAlmamater(ctx: BuildContext) {
  const body = ctx.rig.body,
    NAVY = '#273947',
    DARK = '#1a242e',
    LAPEL = '#30475a',
    SHIRT = '#eae7d6';
  ctx.attach(
    body,
    shellMesh(
      ctx.runtime,
      BLAZER_PROF,
      (F) => {
        F.poly([[-0.08, 1.142], [0.08, 1.142], [0, 0.8]], SHIRT);
        F.line([[-0.05, 1.142], [0, 0.86], [0.05, 1.142]], '#cfcdb8', 3);
        for (const s of [-1, 1])
          F.poly(
            [[s * 0.08, 1.142], [0, 0.8], [s * 0.03, 0.83], [s * 0.118, 1.055], [s * 0.098, 1.082], [s * 0.112, 1.142]],
            LAPEL,
            DARK,
            3
          );
        F.line([[0, 0.8], [0, 0.52]], DARK, 3);
        for (const s of [-1, 1])
          F.poly([[s * 0.07, 0.68], [s * 0.172, 0.68], [s * 0.172, 0.655], [s * 0.07, 0.655]], DARK);
        F.line([[0.07, 0.885], [0.165, 0.885]], DARK, 3);
        F.c.fillStyle = DARK;
        F.c.fillRect(0, F.Y(0.535), F.W, F.H);
      },
      { bg: NAVY }
    )
  );
  innerCap(ctx, DARK);
  sleeves(ctx, toon(ctx.runtime, NAVY, { side: THREE.DoubleSide }), true);
  cuffs(ctx, toon(ctx.runtime, DARK));
  collarRing(ctx, toon(ctx.runtime, '#2f4352'));
  shirtCollar(ctx, toon(ctx.runtime, SHIRT));
  const tie = toon(ctx.runtime, '#e0622e');
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 8), tie);
  knot.scale.set(1, 0.9, 0.6);
  ctx.attach(body, onShell(BLAZER_PROF, knot, 0, 1.095, 0.012));
  ctx.attach(
    body,
    new THREE.Mesh(
      frontStrip(BLAZER_PROF, [[0, 1.085], [0, 1.0], [0, 0.92], [0, 0.84]], {
        w: 0.026,
        d: 0.005,
        off: 0.01,
        pf: (t) => (t < 0.85 ? lerp(0.55, 1, t / 0.85) : lerp(1, 0.2, (t - 0.85) / 0.15)),
      }),
      tie
    )
  );
  const badge = new THREE.Mesh(
    new THREE.ExtrudeGeometry(
      shapeFrom([[-0.028, 0.03], [0.028, 0.03], [0.028, -0.004], [0, -0.034], [-0.028, -0.004]]),
      { depth: 0.008, bevelEnabled: false }
    ),
    toon(ctx.runtime, '#f0c93a')
  );
  ctx.attach(body, onShell(BLAZER_PROF, badge, 0.115, 0.93, -0.002));
  const gold = toon(ctx.runtime, '#d9b341');
  for (const y of [0.75, 0.65]) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 8), gold);
    b.scale.z = 0.6;
    ctx.attach(body, onShell(BLAZER_PROF, b, 0.012, y, 0.004));
  }
}

const HAORI_PROF = [[0.258, 0.42], [0.224, 0.55], [0.212, 0.62], ...TORSO_PROF.slice(3)];
interface HaoriPalette {
  light: string;
  shade: string;
  inner: string;
  band: string;
  speck?: string;
}
const HAORI: Record<'biru' | 'lime', HaoriPalette> = {
  biru: { light: '#2899e9', shade: '#0f74c2', inner: '#005fa3', band: '#111318' },
  lime: { light: '#98cb00', shade: '#7aa800', inner: '#669900', band: '#111318', speck: '#86b400' },
};
function bajuHaori(ctx: BuildContext, pal: HaoriPalette) {
  const body = ctx.rig.body;
  const specks = (c: CanvasRenderingContext2D, W: number, H: number) => {
    if (pal.speck)
      for (let i = 0; i < 110; i++) {
        c.fillStyle = pal.speck;
        c.fillRect(Math.floor((hash(i * 1.7) * W) / 6) * 6, Math.floor((hash(i * 5.3 + 2) * H) / 6) * 6, 6, 6);
      }
  };
  ctx.attach(
    body,
    shellMesh(
      ctx.runtime,
      HAORI_PROF,
      (F) => {
        const { c, W, H } = F;
        for (const cx of [W * 0.25, W * 0.75]) {
          const gr = c.createLinearGradient(cx - 70, 0, cx + 70, 0);
          gr.addColorStop(0, pal.light);
          gr.addColorStop(0.5, pal.shade);
          gr.addColorStop(1, pal.light);
          c.fillStyle = gr;
          c.fillRect(cx - 70, 0, 140, H);
        }
        specks(c, W, H);
        F.poly([[-0.07, 1.142], [0.07, 1.142], [0.052, 0.95], [0.055, 0.42], [-0.055, 0.42], [-0.052, 0.95]], pal.inner);
        for (const s of [-1, 1])
          F.poly(
            [[s * 0.07, 1.142], [s * 0.1, 1.142], [s * 0.083, 0.95], [s * 0.085, 0.42], [s * 0.055, 0.42], [s * 0.052, 0.95]],
            pal.band
          );
        for (const s of [-1, 1])
          for (const y of [0.98, 0.6]) {
            const [x, yy] = F.at(s * 0.145, y);
            kamon(c, x, yy, 7, '#ffffff', pal.light);
          }
        for (const x of [0, W]) kamon(c, x, F.Y(0.98), 11, '#ffffff', pal.light);
      },
      { bg: pal.light }
    )
  );
  innerCap(ctx, pal.inner);
  const band = toon(ctx.runtime, pal.band);
  const xb = (y: number) => (y > 0.95 ? lerp(0.0675, 0.085, (y - 0.95) / 0.192) : lerp(0.0675, 0.07, (0.95 - y) / 0.53));
  for (const s of [-1, 1])
    ctx.attach(
      body,
      new THREE.Mesh(
        frontStrip(HAORI_PROF, [1.11, 1.03, 0.95, 0.8, 0.62, 0.44].map((y) => [s * xb(y), y]), {
          w: 0.015,
          d: 0.006,
          off: 0.006,
        }),
        band
      )
    );
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.086, 0.02, 8, 24), band);
  ring.rotation.x = PI / 2;
  ring.scale.y = 0.9;
  ring.position.y = 1.13;
  ctx.attach(body, ring);
  const sTex = canvasTex(256, 256, (c) => {
    c.fillStyle = pal.light;
    c.fillRect(0, 0, 256, 256);
    const gr = c.createLinearGradient(70, 0, 186, 0);
    gr.addColorStop(0, pal.light);
    gr.addColorStop(0.5, pal.shade);
    gr.addColorStop(1, pal.light);
    c.fillStyle = gr;
    c.fillRect(70, 0, 116, 256);
    specks(c, 256, 256);
    for (const [u, v] of [
      [0, 0.72],
      [1, 0.72],
      [0, 0.3],
      [1, 0.3],
      [0.25, 0.5],
      [0.75, 0.5],
    ])
      kamon(c, u * 256, (1 - v) * 256, 9, '#ffffff', pal.light);
  });
  const sMat = toon(ctx.runtime, '#ffffff', { map: sTex, side: THREE.DoubleSide }),
    top = toon(ctx.runtime, pal.light),
    hem = toon(ctx.runtime, pal.shade);
  for (let i = 0; i < 2; i++) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.097, 16, 10, 0, TAU, 0, PI / 2), top));
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.097, 0.15, 0.36, 22, 1, true), sMat);
    cyl.position.y = -0.18;
    g.add(cyl);
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.008, 6, 26), hem);
    h.rotation.x = PI / 2;
    h.position.y = -0.36;
    g.add(h);
    ctx.attach(ctx.rig.arms[i], g);
  }
}

function bajuKostumSekolah(ctx: BuildContext) {
  const body = ctx.rig.body,
    LIGHT = '#6892f8',
    DARK = '#2651b9',
    NAVY = '#18367e',
    WHITE = '#f3f3f3';
  ctx.attach(
    body,
    shellMesh(
      ctx.runtime,
      TORSO_PROF,
      (F) => {
        const { c, W } = F;
        F.poly([[-0.3, 1.142], [0, 1.142], [0, 0.565], [-0.3, 0.565]], LIGHT);
        F.poly([[0, 1.142], [0.3, 1.142], [0.3, 0.565], [0, 0.565]], DARK);
        for (let i = 0; i < 26; i++) {
          const x = (hash(i * 3.3) - 0.5) * 0.4,
            y = lerp(0.62, 1.05, hash(i * 7.7 + 1));
          const [px, py] = F.at(x, y);
          c.fillStyle = x < 0 ? '#5a80e6' : '#3462cc';
          c.fillRect(Math.round(px / 6) * 6, Math.round(py / 6) * 6, 6, 6);
        }
        F.line([[0, 1.142], [0, 0.565]], NAVY, 4);
        F.poly([[-0.064, 1.142], [0.064, 1.142], [0, 0.93]], WHITE);
        F.line([[-0.064, 1.142], [0, 0.93], [0.064, 1.142]], '#bababa', 3);
        c.fillStyle = DARK;
        c.fillRect(0, F.Y(0.6), W, F.H);
      },
      { bg: '#3a68d8' }
    )
  );
  const rib = new THREE.Mesh(new THREE.TorusGeometry(torsoR(0.585) + 0.004, 0.016, 6, 40), toon(ctx.runtime, NAVY));
  rib.scale.y = TZ;
  rib.rotation.x = PI / 2;
  rib.position.y = 0.585;
  ctx.attach(body, rib);
  const white = toon(ctx.runtime, WHITE, { side: THREE.DoubleSide });
  collarRing(ctx, toon(ctx.runtime, WHITE));
  shirtCollar(ctx, toon(ctx.runtime, WHITE));
  const tie = toon(ctx.runtime, '#4a4a4f');
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), tie);
  knot.scale.set(1, 0.9, 0.6);
  ctx.attach(body, onShell(TORSO_PROF, knot, 0, 1.095, 0.012));
  ctx.attach(
    body,
    new THREE.Mesh(
      frontStrip(TORSO_PROF, [[0, 1.085], [0, 1.02], [0, 0.95]], {
        w: 0.022,
        d: 0.005,
        off: 0.01,
        pf: (t) => (t < 0.8 ? lerp(0.6, 1, t / 0.8) : lerp(1, 0.3, (t - 0.8) / 0.2)),
      }),
      tie
    )
  );
  const gold = toon(ctx.runtime, '#f0d040'),
    ringM = toon(ctx.runtime, NAVY);
  for (const y of [0.86, 0.74]) {
    const b = new THREE.Group();
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), gold);
    s.scale.z = 0.6;
    b.add(s);
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.019, 0.004, 6, 16), ringM);
    b.add(r);
    ctx.attach(body, onShell(TORSO_PROF, b, -0.028, y, 0.004));
  }
  const strap = toon(ctx.runtime, '#f2780f'),
    buckle = toon(ctx.runtime, '#4a4a4f');
  for (const s of [-1, 1]) {
    const x = s * 0.13,
      z = (y: number) => shellZ(TORSO_PROF, x, y) + 0.012;
    const pts = [
      V3(s * 0.125, 0.8, z(0.8)),
      V3(x, 0.95, z(0.95)),
      V3(x, 1.06, z(1.06)),
      V3(x, 1.138, 0),
      V3(x, 1.06, -z(1.06)),
      V3(x, 0.95, -z(0.95)),
      V3(s * 0.125, 0.8, -z(0.8)),
    ];
    ctx.attach(
      body,
      new THREE.Mesh(strandGeo(pts, { w: 0.024, d: 0.007, prof: () => 1, center: V3(x, 0.95, 0), seg: 40, rad: 8 }), strap)
    );
    const bk = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.036, 0.012), buckle);
    ctx.attach(body, onShell(TORSO_PROF, bk, x, 0.99, 0.02));
  }
  const blue = toon(ctx.runtime, LIGHT, { side: THREE.DoubleSide }),
    cuff = toon(ctx.runtime, DARK),
    seam = toon(ctx.runtime, NAVY);
  for (let i = 0; i < 2; i++) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 10, 0, TAU, 0, PI / 2), white));
    const up = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.088, 0.21, 16, 1, true), white);
    up.position.y = -0.105;
    g.add(up);
    const lo = new THREE.Mesh(new THREE.CylinderGeometry(0.089, 0.094, 0.18, 16, 1, true), blue);
    lo.position.y = -0.3;
    g.add(lo);
    const sm = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.007, 6, 18), seam);
    sm.rotation.x = PI / 2;
    sm.position.y = -0.21;
    g.add(sm);
    const cf = new THREE.Mesh(new THREE.TorusGeometry(0.093, 0.016, 8, 18), cuff);
    cf.rotation.x = PI / 2;
    cf.position.y = -0.385;
    g.add(cf);
    ctx.attach(ctx.rig.arms[i], g);
  }
}

const KARDUS = '#e6c262',
  KARDUS_TUA = '#9c742c';
const CJK =
  '"Noto Sans CJK KR", "Noto Sans KR", "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans CJK JP", "Hiragino Sans", "Microsoft YaHei", sans-serif';
function kardusBase(c: CanvasRenderingContext2D, W: number, H: number, { border = 10, seed = 1 } = {}) {
  c.fillStyle = KARDUS;
  c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(150,105,40,0.10)';
  for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2);
  for (let i = 0; i < 140; i++) {
    c.fillStyle = `rgba(120,80,30,${0.08 + hash(i * 2.3 + seed) * 0.12})`;
    c.fillRect(hash(i * 7.1 + seed) * W, hash(i * 3.7 + seed * 2) * H, 3, 3);
  }
  if (border) {
    c.strokeStyle = KARDUS_TUA;
    c.lineWidth = border;
    c.strokeRect(border / 2, border / 2, W - border, H - border);
  }
}
function selotip(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, rot = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.fillStyle = 'rgba(250,238,205,0.8)';
  c.fillRect(-w / 2, -h / 2, w, h);
  c.strokeStyle = 'rgba(160,120,60,0.35)';
  c.lineWidth = 2;
  c.strokeRect(-w / 2, -h / 2, w, h);
  c.restore();
}
function tulis(
  c: CanvasRenderingContext2D,
  s: string,
  x: number,
  y: number,
  size: number,
  color: string,
  { rot = 0, font = 'sans-serif', weight = 900, sx = 1 } = {}
) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(sx, 1);
  c.font = `${weight} ${size}px ${font}`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = color;
  c.fillText(s, 0, 0);
  c.restore();
}
function capSin(c: CanvasRenderingContext2D, x: number, y: number, r: number) {
  c.fillStyle = '#f7a021';
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fill();
  c.strokeStyle = '#d24b17';
  c.lineWidth = r * 0.14;
  c.stroke();
  tulis(c, '新', x, y + r * 0.04, r * 1.15, '#7a1608', { font: CJK });
}
function coretan(c: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  c.strokeStyle = color;
  c.lineWidth = s * 0.16;
  c.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    c.beginPath();
    for (let i = 0; i <= 12; i++) {
      const px = x + (i / 12) * s * 1.6,
        py = y + k * s * 0.42 + Math.sin((i / 12) * TAU * 1.5) * s * 0.12;
      if (i) c.lineTo(px, py);
      else c.moveTo(px, py);
    }
    c.stroke();
  }
}
function stikerHey(c: CanvasRenderingContext2D, x: number, y: number, s: number) {
  c.save();
  c.translate(x, y);
  c.rotate(-0.12);
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.ellipse(0, 0, s * 1.25, s * 0.7, 0, 0, TAU);
  c.fill();
  c.fillStyle = '#ffe14a';
  c.beginPath();
  c.ellipse(0, 0, s * 1.15, s * 0.6, 0, 0, TAU);
  c.fill();
  tulis(c, 'H', -s * 0.62, 0, s * 0.95, '#2fb24a');
  tulis(c, 'e', 0, s * 0.05, s * 0.9, '#2a7de1');
  tulis(c, 'y', s * 0.6, s * 0.05, s * 0.95, '#e53935');
  c.restore();
}
function stikerMatahari(c: CanvasRenderingContext2D, x: number, y: number, r: number) {
  c.strokeStyle = '#f08a1c';
  c.lineWidth = r * 0.22;
  c.lineCap = 'round';
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * TAU;
    c.beginPath();
    c.moveTo(x + Math.cos(a) * r * 1.15, y + Math.sin(a) * r * 1.15);
    c.lineTo(x + Math.cos(a) * r * 1.55, y + Math.sin(a) * r * 1.55);
    c.stroke();
  }
  c.fillStyle = '#ffcf3a';
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fill();
  c.fillStyle = '#8a3a10';
  c.beginPath();
  c.arc(x - r * 0.3, y - r * 0.15, r * 0.1, 0, TAU);
  c.arc(x + r * 0.3, y - r * 0.15, r * 0.1, 0, TAU);
  c.fill();
}
function stikerSpiral(c: CanvasRenderingContext2D, x: number, y: number, r: number) {
  c.fillStyle = '#26221e';
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fill();
  c.strokeStyle = '#cdb47a';
  c.lineWidth = r * 0.1;
  c.beginPath();
  for (let i = 0; i <= 80; i++) {
    const a = (i / 80) * TAU * 2.6,
      rr = (r * 0.85 * i) / 80;
    const px = x + Math.cos(a) * rr,
      py = y + Math.sin(a) * rr;
    if (i) c.lineTo(px, py);
    else c.moveTo(px, py);
  }
  c.stroke();
}
function barcode(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  c.fillStyle = '#f6f1e2';
  c.fillRect(x - 6, y - 6, w + 12, h + 12);
  c.fillStyle = '#1e1a16';
  for (let px = 0; px < w; ) {
    const bw = 2 + Math.floor(hash(px * 1.3 + x) * 4);
    if (hash(px * 2.9 + y) > 0.45) c.fillRect(x + px, y, bw, h);
    px += bw + 1;
  }
}
function panahAtas(c: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(x, y - s);
  c.lineTo(x + s * 0.7, y - s * 0.2);
  c.lineTo(x + s * 0.25, y - s * 0.2);
  c.lineTo(x + s * 0.25, y + s * 0.7);
  c.lineTo(x - s * 0.25, y + s * 0.7);
  c.lineTo(x - s * 0.25, y - s * 0.2);
  c.lineTo(x - s * 0.7, y - s * 0.2);
  c.closePath();
  c.fill();
}
function bajuArmorKardus(ctx: BuildContext) {
  const body = ctx.rig.body;
  const under = toon(ctx.runtime, '#6c63a6', { side: THREE.DoubleSide });
  ctx.attach(body, torsoMesh(under));
  sleeves(ctx, under, false);
  for (let i = 0; i < 2; i++)
    for (const [y, col] of [
      [-0.12, '#6fa8ff'],
      [-0.17, '#e57aa8'],
    ] as [number, string][]) {
      const t = new THREE.Mesh(new THREE.TorusGeometry(0.092, 0.01, 6, 18), toon(ctx.runtime, col));
      t.rotation.x = PI / 2;
      t.position.y = y;
      ctx.attach(ctx.rig.arms[i], t);
    }
  const plainTex = (w: number, h: number, seed: number, extra?: (c: CanvasRenderingContext2D, w: number, h: number) => void) =>
    canvasTex(w, h, (c) => {
      kardusBase(c, w, h, { border: 8, seed });
      if (extra) extra(c, w, h);
    });
  const PW = 0.43,
    PH = 0.35;
  const plate = (tex: THREE.Texture, z: number, back: boolean) => {
    const m = roundedBox(PW, PH, 0.024, 0.014, toon(ctx.runtime, '#ffffff', { map: tex }));
    remapUV(m.geometry, { minX: -PW / 2, minY: -PH / 2, w: PW, h: PH });
    m.position.set(0, 0.93, z);
    if (back) m.rotation.y = PI;
    ctx.attach(body, m);
  };
  plate(
    canvasTex(512, 416, (c) => {
      kardusBase(c, 512, 416, { border: 14, seed: 3 });
      capSin(c, 118, 118, 64);
      coretan(c, 225, 62, 52, '#e2671b');
      tulis(c, '라면', 392, 222, 96, '#3a2614', { rot: -0.08, font: CJK });
      tulis(c, 'Dragon Food', 178, 346, 46, '#2b1d10', { rot: -0.03, sx: 0.95 });
      c.fillStyle = '#c0392b';
      c.fillRect(46, 376, 270, 8);
      selotip(c, 38, 32, 130, 32, -0.65);
      selotip(c, 474, 32, 130, 32, 0.65);
    }),
    0.196,
    false
  );
  plate(
    canvasTex(512, 416, (c) => {
      kardusBase(c, 512, 416, { border: 14, seed: 7 });
      panahAtas(c, 120, 110, 52, '#3a2614');
      panahAtas(c, 200, 110, 52, '#3a2614');
      tulis(c, 'THIS SIDE UP', 160, 190, 34, '#3a2614');
      c.strokeStyle = '#c0392b';
      c.lineWidth = 7;
      c.strokeRect(300, 70, 170, 70);
      tulis(c, 'FRAGILE', 385, 106, 38, '#c0392b', { rot: -0.04 });
      tulis(c, 'Dragon Food', 256, 300, 58, '#2b1d10');
      selotip(c, 256, 208, 60, 416, 0);
    }),
    -0.196,
    true
  );
  const boxMat = (seed: number, extra?: (c: CanvasRenderingContext2D, w: number, h: number) => void) =>
    toon(ctx.runtime, '#ffffff', { map: plainTex(128, 128, seed, extra) });
  const stripM = boxMat(11, (c, w, h) => selotip(c, w / 2, h / 2, w, 26));
  for (const s of [-1, 1]) {
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.014, 0.42), stripM);
    st.position.set(s * 0.16, 1.122, 0);
    ctx.attach(body, st);
  }
  const flapM = boxMat(13, (c, w, h) => {
    c.strokeStyle = KARDUS_TUA;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(w * 0.5, 0);
    c.lineTo(w * 0.5, h);
    c.stroke();
  });
  for (let i = 0; i < 2; i++) {
    const s = i === 0 ? -1 : 1,
      g = new THREE.Group();
    const f1 = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.014, 0.16), flapM);
    f1.position.set(s * 0.07, 0.075, 0);
    f1.rotation.z = -s * 0.6;
    g.add(f1);
    const f2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.15), flapM);
    f2.position.set(s * 0.13, 0.02, 0);
    f2.rotation.z = -s * 0.9;
    g.add(f2);
    ctx.attach(ctx.rig.arms[i], g);
  }
  const skTex = canvasTex(1024, 256, (c) => {
    kardusBase(c, 1024, 256, { border: 0, seed: 5 });
    c.fillStyle = KARDUS_TUA;
    c.fillRect(0, 0, 1024, 14);
    c.fillRect(0, 248, 1024, 8);
    stikerMatahari(c, 34, 62, 18);
    stikerHey(c, 66, 150, 42);
    tulis(c, '간장', 192, 120, 64, '#2b1d10', { font: CJK, sx: 0.8 });
    barcode(c, 150, 186, 82, 34);
    stikerSpiral(c, 320, 128, 46);
    panahAtas(c, 448, 110, 38, '#3a2614');
    tulis(c, 'UP', 448, 182, 34, '#3a2614');
    tulis(c, 'Dragon Food', 576, 128, 26, '#2b1d10', { sx: 0.9 });
    selotip(c, 576, 128, 128, 22, 0.25);
    selotip(c, 704, 128, 30, 256, 0);
    capSin(c, 832, 110, 38);
    coretan(c, 800, 176, 28, '#e2671b');
    tulis(c, 'IN', 960, 92, 60, '#1e1a16');
    barcode(c, 916, 150, 88, 44);
    c.strokeStyle = KARDUS_TUA;
    c.lineWidth = 4;
    for (let k = 1; k < 8; k++) {
      c.beginPath();
      c.moveTo(k * 128, 0);
      c.lineTo(k * 128, 256);
      c.stroke();
    }
  });
  const sk0 = new THREE.LatheGeometry([new THREE.Vector2(0.312, 0.4), new THREE.Vector2(0.246, 0.765)], 8, -PI / 8, TAU);
  sk0.scale(1, 1, TZ);
  const sk = sk0.toNonIndexed();
  sk0.dispose();
  sk.computeVertexNormals();
  ctx.attach(body, new THREE.Mesh(sk, toon(ctx.runtime, '#ffffff', { map: skTex, side: THREE.DoubleSide })));
  const lgTex = canvasTex(384, 128, (c) => {
    kardusBase(c, 384, 128, { border: 0, seed: 9 });
    c.fillStyle = KARDUS_TUA;
    c.fillRect(0, 0, 384, 8);
    c.fillRect(0, 120, 384, 8);
    selotip(c, 192, 64, 384, 22, 0);
    c.strokeStyle = '#6b4a1c';
    c.lineWidth = 3;
    c.setLineDash([8, 7]);
    c.beginPath();
    c.moveTo(0, 30);
    c.lineTo(384, 30);
    c.moveTo(0, 98);
    c.lineTo(384, 98);
    c.stroke();
    c.setLineDash([]);
    c.strokeStyle = KARDUS_TUA;
    c.lineWidth = 3;
    for (let k = 1; k < 6; k++) {
      c.beginPath();
      c.moveTo(k * 64, 0);
      c.lineTo(k * 64, 128);
      c.stroke();
    }
  });
  const lgM = toon(ctx.runtime, '#ffffff', { map: lgTex, side: THREE.DoubleSide }),
    coverM = boxMat(17);
  for (let i = 0; i < 2; i++) {
    const g0 = new THREE.LatheGeometry([new THREE.Vector2(0.124, -0.475), new THREE.Vector2(0.117, -0.285)], 6, -PI / 6, TAU);
    const lg = g0.toNonIndexed();
    g0.dispose();
    lg.computeVertexNormals();
    const g = new THREE.Group();
    g.add(new THREE.Mesh(lg, lgM));
    const cover = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.1, 0.012), coverM);
    cover.position.set(0, -0.455, 0.1);
    cover.rotation.x = -1.2;
    g.add(cover);
    ctx.attach(ctx.rig.legs[i], g);
  }
}

/* =====================================================================
   CELANA
   ===================================================================== */
const PELVIS_PROF = [
  [0.001, 0.5],
  [0.12, 0.502],
  [0.172, 0.522],
  [0.193, 0.56],
  [0.19, 0.62],
  [0.178, 0.68],
];
function pelvis(mat: THREE.Material) {
  const g = new THREE.LatheGeometry(PELVIS_PROF.map((p) => new THREE.Vector2(p[0], p[1])), 36);
  g.scale(1, 1, TZ);
  return new THREE.Mesh(g, mat);
}
function pantLegs(
  ctx: BuildContext,
  mat: THREE.Material,
  { len, r0, r1, hem = 0, hemMat = null as THREE.Material | null }: { len: number; r0: number; r1: number; hem?: number; hemMat?: THREE.Material | null }
) {
  for (let i = 0; i < 2; i++) {
    const g = new THREE.Group();
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, len, 18, 1, true), mat);
    cyl.position.y = 0.02 - len / 2;
    g.add(cyl);
    if (hem) {
      const t = new THREE.Mesh(new THREE.TorusGeometry(r1 + 0.002, hem, 8, 20), hemMat || mat);
      t.rotation.x = PI / 2;
      t.position.y = 0.02 - len;
      g.add(t);
    }
    ctx.attach(ctx.rig.legs[i], g);
  }
}
function celanaPendek(ctx: BuildContext) {
  const mat = toon(ctx.runtime, ctx.color, { side: THREE.DoubleSide });
  ctx.attach(ctx.rig.body, pelvis(mat));
  pantLegs(ctx, mat, { len: 0.24, r0: 0.1, r1: 0.105, hem: 0.012, hemMat: toon(ctx.runtime, shade(ctx.color, -0.15)) });
}
function celanaPanjang(ctx: BuildContext) {
  const mat = toon(ctx.runtime, ctx.color, { side: THREE.DoubleSide });
  ctx.attach(ctx.rig.body, pelvis(mat));
  pantLegs(ctx, mat, { len: 0.5, r0: 0.098, r1: 0.09 });
}
function celanaJeans(ctx: BuildContext) {
  const tex = canvasTex(64, 64, (g, S) => {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, S, S);
    g.strokeStyle = 'rgba(30,40,80,0.10)';
    g.lineWidth = 1;
    for (let i = -S; i < S * 2; i += 4) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i + S, S);
      g.stroke();
    }
    for (let i = 0; i < 260; i++) {
      g.fillStyle = `rgba(255,255,255,${0.15 + hash(i) * 0.3})`;
      g.fillRect(hash(i * 3.1) * S, hash(i * 7.3) * S, 1, 1);
    }
  });
  const mat = toon(ctx.runtime, ctx.color, { map: tex, side: THREE.DoubleSide });
  ctx.attach(ctx.rig.body, pelvis(mat));
  pantLegs(ctx, mat, { len: 0.49, r0: 0.098, r1: 0.091, hem: 0.022, hemMat: toon(ctx.runtime, shade(ctx.color, 0.25)) });
}
function celanaJogger(ctx: BuildContext) {
  const mat = toon(ctx.runtime, ctx.color, { side: THREE.DoubleSide }),
    dark = toon(ctx.runtime, shade(ctx.color, -0.3)),
    white = toon(ctx.runtime, '#f4f4f6');
  ctx.attach(ctx.rig.body, pelvis(mat));
  pantLegs(ctx, mat, { len: 0.46, r0: 0.1, r1: 0.079 });
  for (let i = 0; i < 2; i++) {
    const s = i === 0 ? -1 : 1,
      g = new THREE.Group();
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.081, 0.081, 0.055, 18), dark);
    cuff.position.y = -0.455;
    g.add(cuff);
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.42, 0.022), white);
    st.position.set(s * 0.09, -0.2, 0);
    st.rotation.z = s * 0.045;
    g.add(st);
    ctx.attach(ctx.rig.legs[i], g);
  }
}
function rokPanjang(ctx: BuildContext) {
  const c = ctx.color,
    mat = toon(ctx.runtime, c, { side: THREE.DoubleSide });
  ctx.attach(
    ctx.rig.body,
    new THREE.Mesh(
      paramSheet(
        (u, v) => {
          const az = PI + u * TAU,
            y = lerp(0.68, 0.12, v),
            r = lerp(0.195, 0.33, Math.pow(v, 0.85)) * (1 + 0.04 * Math.cos(az * 16) * v);
          return V3(Math.sin(az) * r, y, Math.cos(az) * r * 0.86);
        },
        96,
        14
      ),
      mat
    )
  );
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.198, 0.018, 8, 40), toon(ctx.runtime, shade(c, -0.15)));
  band.scale.y = 0.86;
  band.rotation.x = PI / 2;
  band.position.y = 0.665;
  ctx.attach(ctx.rig.body, band);
}

/* =====================================================================
   AKSESORIS PUNGGUNG & SAHABAT ANJING
   ===================================================================== */
function wingRig(
  ctx: BuildContext,
  makeWing: (s: number) => THREE.Group,
  { base = 0.5, amp = 0.4, speed = 4, y = 1.0, z = -0.18, spread = 0.06, lean = -0.18, scale = 1 } = {}
) {
  const holder = new THREE.Group();
  holder.position.set(0, y, z);
  holder.rotation.x = lean;
  const piv: [THREE.Group, number][] = [];
  for (const s of [-1, 1]) {
    const p = new THREE.Group();
    p.position.x = s * spread;
    const w = makeWing(s);
    w.scale.multiplyScalar(scale);
    p.add(w);
    holder.add(p);
    piv.push([p, s]);
  }
  ctx.attach(ctx.rig.body, holder);
  ctx.anim((t) => {
    const a = base + amp * Math.sin(t * speed);
    for (const [p, s] of piv) p.rotation.y = s * a;
  });
  return holder;
}
function angelShape() {
  const s = new THREE.Shape();
  s.moveTo(0, 0.02);
  s.bezierCurveTo(0.12, 0.3, 0.35, 0.52, 0.62, 0.55);
  s.bezierCurveTo(0.78, 0.56, 0.9, 0.5, 0.92, 0.38);
  let px = 0.92,
    py = 0.38;
  for (let i = 1; i <= 6; i++) {
    const t = i / 6,
      x = lerp(0.92, 0.12, t),
      y = lerp(0.38, -0.3, t) - Math.sin(t * PI) * 0.18;
    const dx = x - px,
      dy = y - py,
      len = Math.hypot(dx, dy),
      nx = -dy / len,
      ny = dx / len;
    s.quadraticCurveTo((px + x) / 2 + nx * 0.09, (py + y) / 2 + ny * 0.09, x, y);
    px = x;
    py = y;
  }
  s.lineTo(0, -0.05);
  s.lineTo(0, 0.02);
  return s;
}
function backMalaikat(ctx: BuildContext) {
  const geoA = new THREE.ExtrudeGeometry(angelShape(), {
    depth: 0.03,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geoA.translate(0, 0, -0.015);
  const geoB = geoA.clone();
  geoB.scale(0.66, 0.6, 1);
  geoB.translate(0.02, 0.13, 0.03);
  const white = toon(ctx.runtime, '#ffffff'),
    cream = toon(ctx.runtime, '#eceeff');
  wingRig(
    ctx,
    (s) => {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(geoA, white), new THREE.Mesh(geoB, cream));
      g.scale.x = s;
      return g;
    },
    { base: 0.5, amp: 0.35, speed: 3.2, scale: 1.15 }
  );
}
function backKupu(ctx: BuildContext) {
  const mk = (pts: number[][]) => {
    const s = new THREE.Shape();
    s.moveTo(pts[0][0], pts[0][1]);
    s.splineThru(pts.slice(1).map((p) => new THREE.Vector2(p[0], p[1])));
    s.closePath();
    return s;
  };
  const shapes = [
    mk([[0, 0.04], [0.1, 0.25], [0.3, 0.52], [0.55, 0.68], [0.75, 0.62], [0.78, 0.42], [0.62, 0.22], [0.35, 0.08], [0.08, 0.0]]),
    mk([[0.02, -0.02], [0.25, -0.04], [0.46, -0.16], [0.52, -0.36], [0.4, -0.5], [0.22, -0.42], [0.1, -0.24], [0.02, -0.08]]),
  ];
  const polys = shapes.map((s) => s.getPoints(40).map((p) => [p.x, p.y]));
  const box = bbox([...polys[0], ...polys[1]]);
  const spots = [[0.6, 0.56, 0.035], [0.7, 0.47, 0.028], [0.5, 0.62, 0.022], [0.42, -0.4, 0.035], [0.33, -0.45, 0.022]];
  const tex = pixelTex(
    96,
    Math.round((96 * box.h) / box.w),
    (u, v) => {
      const x = box.minX + u * box.w,
        y = box.minY + v * box.h;
      let inside = false,
        dB = 9;
      for (const p of polys) {
        if (pip(x, y, p)) inside = true;
        dB = Math.min(dB, polyDist(x, y, p));
      }
      if (!inside || dB < 0.025) return '#3a1f63';
      for (const [sx, sy, sr] of spots) if (Math.hypot(x - sx, y - sy) < sr) return '#ffffff';
      if (dB < 0.06) return '#6a3fc0';
      const d = Math.hypot(x, y),
        ang = Math.atan2(y, x);
      if (d > 0.12 && Math.abs((((ang * 5) / PI) % 1 + 1) % 1 - 0.5) < 0.035) return '#c45fb8';
      const t = clamp(d / 0.75, 0, 1);
      return t < 0.5 ? mixHex('#fff0f8', '#ff8fd0', t / 0.5) : mixHex('#ff8fd0', '#8f62ff', (t - 0.5) / 0.5);
    },
    true
  );
  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth: 0.016,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 1,
    curveSegments: 10,
  });
  geo.translate(0, 0, -0.008);
  remapUV(geo, box);
  const mat = toon(ctx.runtime, '#ffffff', { map: tex });
  wingRig(
    ctx,
    (s) => {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo, mat));
      g.scale.x = s;
      return g;
    },
    { base: 0.6, amp: 0.55, speed: 7.5, lean: -0.1, scale: 1.1 }
  );
}
function backRansel(ctx: BuildContext) {
  const g = new THREE.Group();
  g.position.set(0, 0.84, -0.245);
  g.add(roundedBox(0.36, 0.42, 0.15, 0.06, toon(ctx.runtime, '#ffb703')));
  const pocket = roundedBox(0.26, 0.17, 0.06, 0.035, toon(ctx.runtime, '#fb8500'));
  pocket.position.set(0, -0.08, -0.09);
  g.add(pocket);
  const flap = roundedBox(0.3, 0.1, 0.03, 0.03, toon(ctx.runtime, '#e9a100'));
  flap.position.set(0, 0.15, -0.08);
  g.add(flap);
  ctx.attach(ctx.rig.body, g);
  const strap = toon(ctx.runtime, '#8f4a12');
  for (const s of [-1, 1]) {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 8, 20, PI), strap);
    arc.rotation.y = PI / 2;
    arc.position.set(s * 0.13, 0.95, 0);
    ctx.attach(ctx.rig.body, arc);
    const down = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8), strap);
    down.position.set(s * 0.13, 0.85, frontZ(0.13, 0.85) + 0.012);
    ctx.attach(ctx.rig.body, down);
  }
}
function backJubah(ctx: BuildContext) {
  const geo = new THREE.PlaneGeometry(0.5, 0.95, 10, 18);
  geo.translate(0, -0.475, 0);
  const base = geo.attributes.position.array.slice();
  const cape = new THREE.Mesh(geo, toon(ctx.runtime, '#d7263d', { side: THREE.DoubleSide }));
  cape.userData.noOutline = true;
  const g = new THREE.Group();
  g.position.set(0, 1.1, -0.15);
  g.add(cape);
  ctx.attach(ctx.rig.body, g);
  const gold = toon(ctx.runtime, '#ffc94a', { emissive: '#6b4a00', emissiveIntensity: 0.3 });
  for (const s of [-1, 1]) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 10), gold);
    b.position.set(s * 0.13, 1.06, frontZ(0.13, 1.06) + 0.01);
    ctx.attach(ctx.rig.body, b);
  }
  ctx.anim((t) => {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = base[i * 3],
        y = base[i * 3 + 1],
        d = -y / 0.95;
      p.setXYZ(
        i,
        x * lerp(0.62, 1.25, d),
        y,
        -0.04 - d * d * 0.22 - Math.sin(t * 3.2 + d * 5 + x * 3) * 0.035 * d - Math.sin(t * 1.7 + x * 6) * 0.015 * d
      );
    }
    p.needsUpdate = true;
    geo.computeVertexNormals();
  });
}
function backJetpack(ctx: BuildContext) {
  const g = new THREE.Group();
  g.position.set(0, 0.86, -0.27);
  const silver = toon(ctx.runtime, '#cfd6e3'),
    red = toon(ctx.runtime, '#e5484d'),
    dark = toon(ctx.runtime, '#3a3f4f');
  const plate = roundedBox(0.3, 0.3, 0.05, 0.04, dark);
  plate.position.z = 0.06;
  g.add(plate);
  const flames: THREE.Mesh[] = [];
  for (const s of [-1, 1]) {
    const bd = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.34, 20), silver);
    bd.position.x = s * 0.11;
    g.add(bd);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.14, 20), red);
    nose.position.set(s * 0.11, 0.24, 0);
    g.add(nose);
    const noz = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.07, 16), dark);
    noz.position.set(s * 0.11, -0.205, 0);
    g.add(noz);
    for (const [r, h, col] of [
      [0.058, 0.26, '#ff8a3d'],
      [0.032, 0.17, '#fff1a1'],
    ] as [number, number, string][]) {
      const fg = new THREE.ConeGeometry(r, h, 16, 1, true);
      fg.translate(0, h / 2, 0);
      const f = new THREE.Mesh(
        fg,
        new THREE.MeshBasicMaterial({
          color: col,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      );
      f.rotation.x = PI;
      f.position.set(s * 0.11, -0.24, 0);
      g.add(f);
      flames.push(f);
    }
  }
  ctx.attach(ctx.rig.body, g);
  ctx.anim((t) =>
    flames.forEach((f, i) => f.scale.set(1, 0.85 + 0.25 * Math.sin(t * 31 + i * 2.1) + 0.1 * Math.sin(t * 47 + i), 1))
  );
}

const DRAGON_A = [
  [0.03, -0.019], [0.053, 0.035], [0.105, 0.07], [0.14, 0.116], [0.133, 0.209], [0.105, 0.302], [0.088, 0.395],
  [0.105, 0.447], [0.174, 0.47], [0.256, 0.5], [0.337, 0.553], [0.407, 0.628], [0.477, 0.733], [0.547, 0.837],
  [0.598, 0.916], [0.656, 0.849], [0.656, 0.721], [0.635, 0.616], [0.598, 0.512], [0.6, 0.395], [0.667, 0.344],
  [0.607, 0.279], [0.584, 0.163], [0.6, 0.088], [0.674, 0.047], [0.607, -0.005], [0.577, -0.081], [0.616, -0.181],
  [0.547, -0.209], [0.481, -0.256], [0.442, -0.314], [0.398, -0.407], [0.351, -0.337], [0.302, -0.267],
  [0.244, -0.186], [0.186, -0.116], [0.116, -0.07], [0.058, -0.047],
];
const DRAGON_A_OUTER = DRAGON_A.slice(14, 32);
const DRAGON_A_BONES = [[0.12, 0.1, 0.598, 0.916], [0.1, 0.06, 0.667, 0.344], [0.1, 0.02, 0.674, 0.047], [0.1, -0.02, 0.616, -0.181], [0.08, -0.04, 0.398, -0.407]];
const DRAGON_B = [
  [0.006, 0.181], [0.07, 0.223], [0.145, 0.298], [0.219, 0.383], [0.294, 0.479], [0.357, 0.574], [0.421, 0.681],
  [0.485, 0.777], [0.549, 0.851], [0.619, 0.902], [0.655, 0.862], [0.645, 0.787], [0.591, 0.713], [0.538, 0.628],
  [0.496, 0.532], [0.464, 0.447], [0.443, 0.383], [0.517, 0.379], [0.591, 0.33], [0.662, 0.264], [0.623, 0.223],
  [0.538, 0.191], [0.464, 0.17], [0.421, 0.138], [0.432, 0.064], [0.457, -0.021], [0.485, -0.106], [0.517, -0.191],
  [0.538, -0.287], [0.564, -0.383], [0.572, -0.464], [0.517, -0.415], [0.457, -0.372], [0.4, -0.319],
  [0.336, -0.277], [0.262, -0.234], [0.177, -0.202], [0.091, -0.191], [0.017, -0.181], [0.06, -0.128],
  [0.123, -0.064], [0.151, 0.021], [0.123, 0.096], [0.074, 0.132], [0.032, 0.16],
];
const PAL_AMARIEL = { line: '#141018', band: ['#0f9e8e', '#1d6b5a', '#2f4f63', '#22b3a4', '#165447', '#0b7a6e'], bone: ['#d9b49c', '#e8c4a8'], speck: ['#c8f5d8', '#ffd0b8', '#ffffff', '#9fe3d0'], fill: ['#fffbd2', '#fff4bd', '#fdeaa8', '#fff8c8'] };
const PAL_MENYALA = { line: '#1a0a16', band: ['#3b1035', '#5c1f4f', '#24413f', '#1f2d4d', '#6b2a5a', '#401a3a'], bone: ['#ff9be0', '#ffb3ea'], speck: ['#ffffff', '#ffd0f4', '#7fe0ff'], fill: ['#ff66c4', '#e8479f', '#c93a8c', '#ff85d3'] };
function dragonTexFn(pal: typeof PAL_AMARIEL) {
  return (x: number, y: number, i: number, j: number) => {
    if (!pip(x, y, DRAGON_A)) return pal.line;
    const dB = polyDist(x, y, DRAGON_A, true);
    if (dB < 0.02) return pal.line;
    const n = hash2(i, j);
    const band = 0.12 + 0.06 * hash2(Math.floor(i / 3), Math.floor(j / 3) + 50);
    if (polyDist(x, y, DRAGON_A_OUTER, false) < band) return pal.band[Math.floor(n * pal.band.length)];
    let dBone = 9;
    for (const b of DRAGON_A_BONES) dBone = Math.min(dBone, segDist(x, y, b[0], b[1], b[2], b[3]));
    if (dBone < 0.026) return pal.bone[n < 0.5 ? 0 : 1];
    if (n > 0.93) return pal.speck[Math.floor(hash2(j + 7, i) * pal.speck.length)];
    return pal.fill[Math.floor(n * pal.fill.length) % pal.fill.length];
  };
}
function blueDragonTexFn() {
  const tips = [[0.619, 0.902], [0.662, 0.264], [0.572, -0.464]];
  const spines = [[0.06, 0.2, 0.6, 0.87], [0.12, 0.17, 0.64, 0.26], [0.08, -0.17, 0.55, -0.43], [0.15, 0.05, 0.45, 0.16]];
  return (x: number, y: number, i: number, j: number) => {
    if (!pip(x, y, DRAGON_B)) return '#0a0820';
    const dB = polyDist(x, y, DRAGON_B, true);
    if (dB < 0.02) return '#0a0820';
    const n = hash2(i, j);
    let dT = 9;
    for (const t of tips) dT = Math.min(dT, Math.hypot(x - t[0], y - t[1]));
    if (dT < 0.12) return n < 0.5 ? '#1a1060' : '#120c45';
    let dS = 9;
    for (const s of spines) dS = Math.min(dS, segDist(x, y, s[0], s[1], s[2], s[3]));
    if (dS < 0.026) return n < 0.6 ? '#2b34f5' : '#3b46ff';
    if (dS < 0.05) return n < 0.5 ? '#1c137a' : '#2a1d9a';
    if (x < 0.12 && n > 0.6) return '#e6e6f2';
    if (dB < 0.05) return n < 0.5 ? '#9b6fe6' : '#8a5ad8';
    return ['#b88cf3', '#c9a3fa', '#a77ae8', '#d9c0ff'][Math.floor(n * 4)];
  };
}
function dragonWings(
  ctx: BuildContext,
  poly: number[][],
  texFn: (x: number, y: number, i: number, j: number) => string,
  o: { glow?: number; halo?: string; sparkle?: string; speed?: number; scale?: number } = {}
) {
  const box = bbox(poly);
  const tex = pixelTex(Math.ceil(box.w / 0.021), Math.ceil(box.h / 0.021), (u, v, i, j) =>
    texFn(box.minX + u * box.w, box.minY + v * box.h, i, j)
  );
  const geo = new THREE.ExtrudeGeometry(shapeFrom(poly), {
    depth: 0.035,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.008,
    bevelSegments: 1,
    curveSegments: 2,
  });
  geo.translate(0, 0, -0.0175);
  remapUV(geo, box);
  const mat = toon(
    ctx.runtime,
    '#ffffff',
    o.glow ? { map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: o.glow } : { map: tex }
  );
  const halo = o.halo
    ? new THREE.MeshBasicMaterial({
        color: o.halo,
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    : null;
  wingRig(
    ctx,
    (s) => {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo, mat));
      if (halo) {
        const h = new THREE.Mesh(geo, halo);
        h.scale.set(1.08, 1.05, 1.8);
        h.position.z = -0.02;
        g.add(h);
      }
      g.scale.x = s;
      return g;
    },
    { base: 0.45, amp: 0.4, speed: o.speed || 4.2, scale: o.scale || 1.25, spread: 0.05, lean: -0.2 }
  );
  if (o.sparkle) {
    const col = new THREE.Color(o.sparkle);
    const pts = makeParticles(
      ctx.runtime,
      28,
      spriteTex(ctx.runtime, 'spark'),
      THREE.AdditiveBlending,
      (t, s, out) => {
        const side = s.e > 0.5 ? 1 : -1,
          f = (t * 0.35 * (0.6 + s.b) + s.a) % 1;
        out.x = side * (0.15 + s.c * 0.65);
        out.y = 0.6 + s.d * 1.3 + f * 0.25;
        out.z = -0.3 - s.b * 0.4;
        out.a = Math.sin(PI * f) * (0.5 + 0.5 * Math.sin(t * 8 + s.a * 30));
        out.size = 0.05 + 0.07 * s.c;
        out.rot = t * 2;
        out.color.copy(col);
      }
    );
    ctx.attach(ctx.rig.body, pts, false);
    ctx.anim((t) => pts.userData.tick(t));
  }
}
const backAmariel = (ctx: BuildContext) => dragonWings(ctx, DRAGON_A, dragonTexFn(PAL_AMARIEL), {});
const backNagaMenyala = (ctx: BuildContext) =>
  dragonWings(ctx, DRAGON_A, dragonTexFn(PAL_MENYALA), { glow: 0.6, halo: '#ff4fd8', sparkle: '#ff9be8', speed: 4.6 });
const backNagaBiru = (ctx: BuildContext) => dragonWings(ctx, DRAGON_B, blueDragonTexFn(), { scale: 1.2 });

function crescentShape(R1: number, cx: number, cy: number, R2: number) {
  const d = Math.hypot(cx, cy),
    base = Math.atan2(cy, cx),
    delta = Math.acos((R1 * R1 + d * d - R2 * R2) / (2 * R1 * d));
  const a1 = base + delta,
    a2 = base - delta + TAU;
  const p1 = [R1 * Math.cos(a1), R1 * Math.sin(a1)],
    p2 = [R1 * Math.cos(a2), R1 * Math.sin(a2)];
  const b1 = Math.atan2(p1[1] - cy, p1[0] - cx),
    b2 = Math.atan2(p2[1] - cy, p2[0] - cx);
  const s = new THREE.Shape();
  s.moveTo(p1[0], p1[1]);
  s.absarc(0, 0, R1, a1, a2, false);
  s.absarc(cx, cy, R2, b2, b1, true);
  return s;
}
function backBulanSabit(ctx: BuildContext) {
  const R1 = 0.6,
    cx = 0.243,
    cy = 0.1,
    R2 = 0.486;
  const pattern = [[-0.45, 0.22, -0.3, 0.22], [-0.38, 0.32, -0.38, 0.12], [-0.5, 0.0, -0.36, 0.0], [-0.42, -0.1, -0.42, -0.25], [-0.33, -0.33, -0.18, -0.33], [-0.25, -0.42, -0.25, -0.52], [-0.2, 0.45, -0.2, 0.34], [-0.3, 0.4, -0.15, 0.4], [-0.53, -0.2, -0.43, -0.2]];
  const box = { minX: -R1, minY: -R1, w: 2 * R1, h: 2 * R1 };
  const tex = pixelTex(56, 56, (u, v, i, j) => {
    const x = -R1 + u * 2 * R1,
      y = -R1 + v * 2 * R1,
      r1 = Math.hypot(x, y),
      r2 = Math.hypot(x - cx, y - cy);
    if (r1 > R1 || r2 < R2) return '#2a0c0c';
    if (Math.min(R1 - r1, r2 - R2) < 0.022) return '#140808';
    for (const p of pattern) if (segDist(x, y, p[0], p[1], p[2], p[3]) < 0.016) return '#2a1a1a';
    const n = hash2(i, j),
      t = (y + R1) / (2 * R1);
    if (t > 0.6) return ['#ffd24d', '#ffc83d', '#ffdb6e'][Math.floor(n * 3)];
    if (t > 0.36) return ['#ffb26a', '#ffa25e', '#ffbf7a'][Math.floor(n * 3)];
    return ['#ff6b6b', '#ff5d63', '#ff7a72'][Math.floor(n * 3)];
  });
  const geo = new THREE.ExtrudeGeometry(crescentShape(R1, cx, cy, R2), {
    depth: 0.07,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.014,
    bevelSegments: 2,
    curveSegments: 40,
  });
  geo.translate(0, 0, -0.035);
  remapUV(geo, box);
  const moon = new THREE.Mesh(
    geo,
    toon(ctx.runtime, '#ffffff', { map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.15 })
  );
  const sp = starPts(0.2, 0.09),
    sbox = bbox(sp);
  const stex = pixelTex(20, 20, (u, v) => {
    const x = sbox.minX + u * sbox.w,
      y = sbox.minY + v * sbox.h;
    if (!pip(x, y, sp) || polyDist(x, y, sp) < 0.02) return '#1a0a0a';
    if (Math.hypot(x + 0.045, y + 0.01) < 0.018 || Math.hypot(x - 0.045, y + 0.01) < 0.018) return '#3a1414';
    return mixHex('#ff6b6b', '#ffc56a', clamp((y - sbox.minY) / sbox.h, 0, 1));
  });
  const sgeo = new THREE.ExtrudeGeometry(shapeFrom(sp), {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.01,
    bevelSegments: 1,
  });
  sgeo.translate(0, 0, -0.03);
  remapUV(sgeo, sbox);
  const star = new THREE.Mesh(
    sgeo,
    toon(ctx.runtime, '#ffffff', { map: stex, emissive: '#ffffff', emissiveMap: stex, emissiveIntensity: 0.15 })
  );
  star.position.set(0.18, -0.132, 0.03);
  const halo = new THREE.Mesh(
    geo,
    new THREE.MeshBasicMaterial({
      color: '#ff9a4a',
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  halo.scale.set(1.08, 1.08, 1);
  halo.position.z = -0.05;
  const g = new THREE.Group();
  g.position.set(0, 1.3, -0.33);
  g.add(moon, star, halo);
  ctx.attach(ctx.rig.body, g);
  ctx.anim((t) => {
    g.position.y = 1.3 + Math.sin(t * 1.6) * 0.035;
    g.rotation.z = Math.sin(t * 0.8) * 0.08;
    star.rotation.z = Math.sin(t * 2.2) * 0.15;
  });
}

// Mahkota Bola Api Surya: 5 bola api matahari melayang seperti sayap halo di punggung
function backMahkotaBolaApiSurya(ctx: BuildContext) {
  const g = new THREE.Group();
  g.position.set(0, 1.18, -0.58);
  const ringMat = toon(ctx.runtime, '#f59e0b', { emissive: '#b45309', emissiveIntensity: 0.3 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.025, 10, 42), ringMat);
  g.add(ring);
  const orbCore = toon(ctx.runtime, '#fde047', { emissive: '#ff7b00', emissiveIntensity: 0.65 });
  const orbHalo = new THREE.MeshBasicMaterial({
    color: '#ff5500',
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const orbs: THREE.Group[] = [];
  for (let i = 0; i < 5; i++) {
    const a = lerp(-0.55, PI + 0.55, i / 4);
    const og = new THREE.Group();
    og.position.set(Math.cos(a) * 0.56, Math.sin(a) * 0.56, 0);
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 16), orbCore);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), orbHalo);
    og.add(core, h);
    g.add(og);
    orbs.push(og);
  }
  ctx.attach(ctx.rig.body, g);
  ctx.anim((t) => {
    g.position.y = 1.18 + Math.sin(t * 1.8) * 0.035;
    g.rotation.z = Math.sin(t * 1.0) * 0.08;
    orbs.forEach((o, i) => {
      const s = 0.92 + 0.14 * Math.sin(t * 4.5 + i * 1.1);
      o.scale.setScalar(s);
    });
  });
  const c0 = new THREE.Color('#fff1a1'),
    c1 = new THREE.Color('#ff4500');
  const sparks = makeParticles(
    ctx.runtime,
    36,
    spriteTex(ctx.runtime, 'soft'),
    THREE.AdditiveBlending,
    (t, s, out) => {
      const f = (t * 0.7 + s.a) % 1;
      const a = s.c * TAU + t * 0.8;
      const r = 0.38 + s.d * 0.35;
      out.x = Math.cos(a) * r;
      out.y = 1.18 + Math.sin(a) * r * 0.7 + f * 0.35;
      out.z = -0.58 + (s.b - 0.5) * 0.16;
      out.a = Math.sin(PI * f) * 0.85;
      out.size = lerp(0.14, 0.04, f);
      out.rot = 0;
      out.color.copy(c0).lerp(c1, f);
    }
  );
  ctx.attach(ctx.rig.body, sparks, false);
  ctx.anim((t) => sparks.userData.tick(t));
}

// Sahabat Anjing Pita Merah
function backSahabatAnjing(ctx: BuildContext) {
  const fur = toon(ctx.runtime, '#e8be8c'),
    belly = toon(ctx.runtime, '#fff3dc'),
    dark = toon(ctx.runtime, '#4a3022'),
    red = toon(ctx.runtime, '#e11d48');
  const dog = new THREE.Group();
  dog.position.set(-0.62, 0.0, 0.18);
  dog.rotation.y = 0.35;
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.22, 8, 16), fur);
  body.rotation.x = 0.6;
  body.position.set(0, 0.22, 0);
  dog.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 22, 16), fur);
  head.position.set(0, 0.43, 0.12);
  dog.add(head);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 12), belly);
  snout.scale.set(1.1, 0.85, 1.0);
  snout.position.set(0, 0.39, 0.26);
  dog.add(snout);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), dark);
  nose.position.set(0, 0.41, 0.34);
  dog.add(nose);
  for (const s of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), dark);
    eye.position.set(s * 0.065, 0.47, 0.26);
    dog.add(eye);
    const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.11, 6, 10), toon(ctx.runtime, '#c48f58'));
    ear.position.set(s * 0.15, 0.42, 0.08);
    ear.rotation.z = s * 0.35;
    dog.add(ear);
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), belly);
    paw.position.set(s * 0.08, 0.055, 0.16);
    dog.add(paw);
  }
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.02, 8, 22), red);
  collar.rotation.x = PI / 2;
  collar.position.set(0, 0.31, 0.08);
  dog.add(collar);
  const bow = makeBow(ctx.runtime);
  bow.scale.setScalar(0.55);
  bow.position.set(0, 0.31, 0.2);
  dog.add(bow);
  const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.13, 6, 10), fur);
  tail.position.set(0, 0.18, -0.18);
  tail.rotation.x = -0.65;
  dog.add(tail);
  ctx.attach(ctx.rig.root, dog);
  ctx.anim((t) => {
    tail.rotation.z = Math.sin(t * 7) * 0.35;
    dog.position.y = Math.abs(Math.sin(t * 2.5)) * 0.02;
  });
}

/* =====================================================================
   AKSESORIS KEPALA, WAJAH, TANGAN, PINGGANG
   ===================================================================== */
function kepalaTopi(ctx: BuildContext) {
  const c = '#e5484d',
    g = new THREE.Group();
  g.rotation.x = -0.12;
  g.add(new THREE.Mesh(new THREE.SphereGeometry(0.57, 40, 20, 0, TAU, 0, 0.42 * PI), toon(ctx.runtime, c, { side: THREE.DoubleSide })));
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.026, 32, 1, false, -PI / 2, PI), toon(ctx.runtime, c));
  brim.scale.z = 1.25;
  brim.position.set(0, 0.14, 0.36);
  brim.rotation.x = 0.1;
  g.add(brim);
  const btn = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 8), toon(ctx.runtime, '#ffffff'));
  btn.position.y = 0.57;
  g.add(btn);
  ctx.attach(ctx.rig.head, g);
}
function kepalaMahkota(ctx: BuildContext) {
  const gold = toon(ctx.runtime, '#f5c542', { emissive: '#7a5200', emissiveIntensity: 0.3, side: THREE.DoubleSide }),
    g = new THREE.Group();
  g.position.y = 0.47;
  g.rotation.z = 0.1;
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.25, 0.1, 32, 1, true), gold));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    const sp = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.13, 4), gold);
    sp.position.set(Math.sin(a) * 0.265, 0.11, Math.cos(a) * 0.265);
    g.add(sp);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), gold);
    ball.position.set(Math.sin(a) * 0.265, 0.185, Math.cos(a) * 0.265);
    g.add(ball);
    const gem = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 8), toon(ctx.runtime, i % 2 ? '#e2364b' : '#3d7bfd'));
    gem.position.set(Math.sin(a + PI / 6) * 0.264, 0, Math.cos(a + PI / 6) * 0.264);
    gem.rotation.y = a + PI / 6;
    gem.scale.z = 0.6;
    g.add(gem);
  }
  ctx.attach(ctx.rig.head, g);
}
function kepalaKucing(ctx: BuildContext) {
  const dark = toon(ctx.runtime, '#3b3340'),
    pink = toon(ctx.runtime, '#ff9fb8'),
    g = new THREE.Group();
  g.rotation.x = -0.12;
  g.add(new THREE.Mesh(new THREE.TorusGeometry(0.558, 0.024, 8, 48, PI), dark));
  const earShape = (w: number, h: number) => {
    const s = new THREE.Shape();
    s.moveTo(-w, 0);
    s.quadraticCurveTo(-w * 0.55, h * 0.75, 0, h);
    s.quadraticCurveTo(w * 0.55, h * 0.75, w, 0);
    s.lineTo(-w, 0);
    return s;
  };
  for (const s of [-1, 1]) {
    const a = PI / 2 - s * 0.6,
      e = new THREE.Group();
    e.position.set(Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0);
    e.rotation.z = -s * 0.6;
    const outer = new THREE.Mesh(
      new THREE.ExtrudeGeometry(earShape(0.11, 0.2), {
        depth: 0.04,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.012,
        bevelSegments: 2,
      }),
      dark
    );
    outer.position.z = -0.02;
    e.add(outer);
    const inner = new THREE.Mesh(new THREE.ExtrudeGeometry(earShape(0.065, 0.13), { depth: 0.01, bevelEnabled: false }), pink);
    inner.position.set(0, 0.02, 0.034);
    e.add(inner);
    g.add(e);
  }
  ctx.attach(ctx.rig.head, g);
}
function kepalaHeadphone(ctx: BuildContext) {
  const teal = toon(ctx.runtime, '#2bb3a8'),
    white = toon(ctx.runtime, '#f4f4f6'),
    g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.TorusGeometry(0.585, 0.032, 10, 48, PI), teal));
  for (const s of [-1, 1]) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.09, 28), white);
    cup.rotation.z = PI / 2;
    cup.position.set(s * 0.575, -0.02, 0);
    g.add(cup);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.04, 28), teal);
    cap.rotation.z = PI / 2;
    cap.position.set(s * 0.635, -0.02, 0);
    g.add(cap);
  }
  ctx.attach(ctx.rig.head, g);
}
function kepalaPeci(ctx: BuildContext) {
  const g = new THREE.Group();
  g.position.y = 0.42;
  g.rotation.x = -0.08;
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.468, 0.23, 44), toon(ctx.runtime, '#2a2833')));
  ctx.attach(ctx.rig.head, g);
}

function temples(rt: SceneRuntime, g: THREE.Group, mat: THREE.Material, s: number, fromAz: number) {
  const a = P(0.58 * PI, s * fromAz, 0.56),
    b = P(0.55 * PI, s * 1.05, 0.565),
    c = V3(s * 0.53, -0.08, -0.03);
  g.add(rod(a, b, 0.011, mat), rod(b, c, 0.011, mat));
  void rt;
}
function wajahBulat(ctx: BuildContext) {
  const frame = toon(ctx.runtime, '#3a2b55'),
    g = new THREE.Group();
  const lensM = new THREE.MeshBasicMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.22, depthWrite: false });
  for (const s of [-1, 1]) {
    const c = P(0.582 * PI, s * 0.3, 0.548),
      dir = c.clone().normalize();
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.013, 8, 36), frame);
    ring.position.copy(c);
    faceDir(ring, dir);
    ring.scale.y = 1.12;
    g.add(ring);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.1, 32), lensM);
    lens.position.copy(c).addScaledVector(dir, -0.004);
    faceDir(lens, dir);
    lens.scale.y = 1.12;
    lens.renderOrder = 2;
    g.add(lens);
    temples(ctx.runtime, g, frame, s, 0.49);
  }
  const bridge = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.011, 6, 14, PI), frame);
  bridge.position.copy(P(0.572 * PI, 0, 0.56));
  g.add(bridge);
  ctx.attach(ctx.rig.head, g);
}
function wajahHitam(ctx: BuildContext) {
  const m = toon(ctx.runtime, '#232a3d'),
    g = new THREE.Group();
  const shapes = [
    roundedRectShape(0.21, 0.23, 0.075, -0.155, -0.01),
    roundedRectShape(0.21, 0.23, 0.075, 0.155, -0.01),
    roundedRectShape(0.12, 0.026, 0.012, 0, 0.06),
  ];
  g.add(new THREE.Mesh(headDecal(shapes, { depth: 0.02, r: 0.548, thc: 0.575 * PI, levels: 2 }), m));
  const glint: THREE.Shape[] = [];
  for (const s of [-1, 1])
    glint.push(shapeFrom([[s * 0.155 - 0.075, -0.01], [s * 0.155 - 0.05, -0.01], [s * 0.155 - 0.01, 0.07], [s * 0.155 - 0.035, 0.07]]));
  g.add(new THREE.Mesh(headDecal(glint, { depth: 0.003, r: 0.5705, thc: 0.575 * PI, levels: 1 }), new THREE.MeshBasicMaterial({ color: '#ffffff' })));
  for (const s of [-1, 1]) temples(ctx.runtime, g, m, s, 0.5);
  ctx.attach(ctx.rig.head, g);
}
function wajahMasker(ctx: BuildContext) {
  const c = '#a8dcf4',
    g = new THREE.Group(),
    thc = 0.722 * PI;
  const bulge = (x: number, y: number) =>
    0.022 * Math.cos(clamp(x / 0.22, -1, 1) * (PI / 2)) * Math.cos(clamp(y / 0.1, -1, 1) * (PI / 2));
  g.add(new THREE.Mesh(headDecal(roundedRectShape(0.44, 0.2, 0.06), { depth: 0.012, r: 0.512, thc, levels: 3, bulge }), toon(ctx.runtime, c)));
  const pleats = [
    roundedRectShape(0.36, 0.009, 0.004, 0, 0.035),
    roundedRectShape(0.38, 0.009, 0.004, 0, -0.01),
    roundedRectShape(0.34, 0.009, 0.004, 0, -0.055),
  ];
  g.add(
    new THREE.Mesh(
      headDecal(pleats, { depth: 0.003, r: 0.5245, thc, levels: 2, bulge }),
      toon(ctx.runtime, shade(c, -0.18))
    )
  );
  const loopMat = toon(ctx.runtime, '#f4f8fb');
  for (const s of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.405, 0.008, 6, 24, 1.01), loopMat);
    loop.rotation.x = PI / 2;
    loop.position.y = 0.512 * Math.cos(thc) + 0.02;
    const holder = new THREE.Group();
    holder.add(loop);
    holder.scale.x = s;
    holder.rotation.z = s * 0.25;
    g.add(holder);
  }
  ctx.attach(ctx.rig.head, g);
}
function wajahBajak(ctx: BuildContext) {
  const m = toon(ctx.runtime, '#1d1b24'),
    g = new THREE.Group();
  const s = new THREE.Shape();
  s.absellipse(-0.158, 0, 0.085, 0.1, 0, TAU, false);
  g.add(new THREE.Mesh(headDecal(s, { depth: 0.02, r: 0.538, thc: 0.578 * PI, levels: 2 }), m));
  const n = P(0.578 * PI, -0.3, 1).cross(P(0.22 * PI, 1.4, 1)).normalize();
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.556, 0.012, 6, 64), m);
  faceDir(strap, n);
  g.add(strap);
  ctx.attach(ctx.rig.head, g);
}
function wajahPesta(ctx: BuildContext) {
  const g = new THREE.Group();
  const right = [[0, 0.08], [0.09, 0.11], [0.18, 0.125], [0.27, 0.17], [0.33, 0.21], [0.31, 0.1], [0.28, 0.0], [0.23, -0.09], [0.14, -0.12], [0.06, -0.095], [0, -0.045]];
  const outline = [...right, ...right.slice(1, -1).reverse().map(([x, y]) => [-x, y])];
  const shape = shapeFrom(outline);
  for (const s of [-1, 1]) {
    const h = new THREE.Path();
    h.absellipse(s * 0.152, -0.003, 0.07, 0.075, 0, TAU, true);
    shape.holes.push(h);
  }
  const TH = 0.58 * PI,
    R = 0.545,
    SC = Math.sin(TH);
  g.add(new THREE.Mesh(headDecal(shape, { depth: 0.018, r: R, thc: TH, levels: 3 }), toon(ctx.runtime, '#7a3fc9')));
  const gold = toon(ctx.runtime, '#ffd36b', { emissive: '#6b4a00', emissiveIntensity: 0.3 });
  for (const s of [-1, 1]) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), gold);
    b.position.copy(P(TH - 0.2 / R, (s * 0.325) / (R * SC), 0.57));
    g.add(b);
  }
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.032, 0), toon(ctx.runtime, '#ff5fa2'));
  gem.position.copy(P(TH - 0.085 / R, 0, 0.572));
  g.add(gem);
  ctx.attach(ctx.rig.head, g);
}
function wajahPixel(ctx: BuildContext) {
  const q = 0.024,
    rows = [[-11, 10], [1, 10], [1, 10], [1, 10], [1, 10], [2, 10], [2, 9], [3, 8], [4, 7]];
  const rect = (x0: number, x1: number, y0: number, y1: number) => shapeFrom([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
  const shapes: THREE.Shape[] = [],
    glints: THREE.Shape[] = [];
  rows.forEach(([c0, c1], i) => {
    const y1 = 0.108 - i * q,
      y0 = y1 - q;
    if (i === 0) shapes.push(rect(c0 * q, (c1 + 1) * q, y0, y1));
    else
      for (const s of [-1, 1]) {
        const a = s * c0 * q,
          b = s * (c1 + 1) * q;
        shapes.push(rect(Math.min(a, b), Math.max(a, b), y0, y1));
      }
  });
  for (const s of [-1, 1]) {
    const a = s * 3 * q,
      b = s * 5 * q;
    glints.push(rect(Math.min(a, b), Math.max(a, b), 0.108 - 4 * q, 0.108 - 2 * q));
  }
  const thc = 0.5816 * PI,
    black = toon(ctx.runtime, '#141418'),
    g = new THREE.Group();
  g.add(new THREE.Mesh(headDecal(shapes, { depth: 0.02, r: 0.548, thc, levels: 3 }), black));
  g.add(new THREE.Mesh(headDecal(glints, { depth: 0.003, r: 0.569, thc, levels: 1 }), new THREE.MeshBasicMaterial({ color: '#ffffff' })));
  for (const s of [-1, 1]) temples(ctx.runtime, g, black, s, 0.5);
  ctx.attach(ctx.rig.head, g);
}

function tanganJam(ctx: BuildContext) {
  const g = new THREE.Group();
  g.position.y = 0.05;
  const strap = toon(ctx.runtime, '#ff7a45');
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.074, 0.017, 8, 24), strap);
  band.rotation.x = PI / 2;
  g.add(band);
  const face = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.022, 20), toon(ctx.runtime, '#ffffff'));
  face.rotation.x = PI / 2;
  face.position.z = 0.085;
  g.add(face);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.008, 6, 20), strap);
  rim.position.z = 0.097;
  g.add(rim);
  ctx.attach(ctx.rig.hands[1], g);
}
function tanganGelang(ctx: BuildContext) {
  const cols = ['#ff5c5c', '#ffb340', '#ffe14d', '#4cd37a', '#4aa8ff', '#9b6bff'];
  for (let i = 0; i < 2; i++) {
    const g = new THREE.Group();
    g.position.y = 0.045;
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * TAU,
        b = new THREE.Mesh(new THREE.SphereGeometry(0.019, 10, 8), toon(ctx.runtime, cols[k % cols.length]));
      b.position.set(Math.cos(a) * 0.079, 0, Math.sin(a) * 0.079);
      g.add(b);
    }
    ctx.attach(ctx.rig.hands[i], g);
  }
}
function tanganTinju(ctx: BuildContext, colA = '#e2483d', colB = '#ffffff') {
  const red = toon(ctx.runtime, colA),
    white = toon(ctx.runtime, colB);
  for (let i = 0; i < 2; i++) {
    const s = i === 0 ? -1 : 1,
      g = new THREE.Group();
    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.13, 22, 16), red);
    glove.scale.set(1, 1.08, 1.05);
    glove.position.y = -0.01;
    g.add(glove);
    const thumb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), red);
    thumb.position.set(-s * 0.08, 0.01, 0.07);
    g.add(thumb);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.08, 18), white);
    cuff.position.y = 0.11;
    g.add(cuff);
    ctx.attach(ctx.rig.hands[i], g);
  }
}
function tanganMerahPutih(ctx: BuildContext) {
  tanganTinju(ctx, '#e11d48', '#f8fafc');
}
function tanganAwanSalju(ctx: BuildContext) {
  const cloud = toon(ctx.runtime, '#f8fafc'),
    ice = toon(ctx.runtime, '#38bdf8', { emissive: '#0284c7', emissiveIntensity: 0.2 }),
    gold = toon(ctx.runtime, '#fde047');
  for (let i = 0; i < 2; i++) {
    const s = i === 0 ? -1 : 1;
    const g = new THREE.Group();
    const mitten = new THREE.Mesh(new THREE.SphereGeometry(0.125, 22, 16), cloud);
    g.add(mitten);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * TAU;
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), cloud);
      puff.position.set(Math.cos(a) * 0.075, 0.11, Math.sin(a) * 0.075);
      g.add(puff);
    }
    const wing = new THREE.Mesh(new THREE.ExtrudeGeometry(angelShape(), { depth: 0.018, bevelEnabled: false }), ice);
    wing.scale.set(s * 0.26, 0.26, 1);
    wing.position.set(s * 0.09, 0.06, -0.02);
    g.add(wing);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.028, 0), gold);
    gem.position.set(0, 0.03, 0.12);
    g.add(gem);
    ctx.attach(ctx.rig.hands[i], g);
  }
}
function tanganTongkat(ctx: BuildContext) {
  const g = new THREE.Group();
  g.position.set(0, 0, 0.03);
  g.rotation.x = 0.95;
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.017, 0.44, 8), toon(ctx.runtime, '#4a2f5e'));
  stick.position.y = 0.14;
  g.add(stick);
  const sg = new THREE.ExtrudeGeometry(shapeFrom(starPts(0.075, 0.032)), {
    depth: 0.025,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.006,
    bevelSegments: 1,
  });
  sg.translate(0, 0, -0.0125);
  const star = new THREE.Mesh(sg, toon(ctx.runtime, '#ffd84d', { emissive: '#ffb000', emissiveIntensity: 0.45 }));
  star.position.y = 0.4;
  g.add(star);
  const col = new THREE.Color('#fff2a8');
  const sp = makeParticles(
    ctx.runtime,
    16,
    spriteTex(ctx.runtime, 'spark'),
    THREE.AdditiveBlending,
    (t, s, o) => {
      const f = (t * 0.9 * (0.6 + s.b) + s.a) % 1,
        a = s.c * TAU + t * 2,
        r = 0.05 + f * 0.12;
      o.x = Math.cos(a) * r;
      o.z = Math.sin(a) * r;
      o.y = 0.4 + (s.d - 0.5) * 0.1 + f * 0.05;
      o.a = Math.sin(PI * f);
      o.size = 0.05 + 0.05 * s.e;
      o.rot = t * 3;
      o.color.copy(col);
    }
  );
  g.add(sp);
  ctx.attach(ctx.rig.hands[0], g);
  ctx.anim((t) => {
    star.rotation.y = t * 2.2;
    sp.userData.tick(t);
  });
}
function tanganBuku(ctx: BuildContext) {
  const g = new THREE.Group();
  g.position.set(0.03, -0.03, 0.08);
  g.rotation.set(0.1, -0.5, 0.08);
  const cover = toon(ctx.runtime, '#3e7be0'),
    pages = toon(ctx.runtime, '#fffdf5');
  const front = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.008), cover);
  front.position.z = 0.021;
  g.add(front);
  const back = front.clone();
  back.position.z = -0.021;
  g.add(back);
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.26, 0.05), cover);
  spine.position.x = -0.094;
  g.add(spine);
  const pg = new THREE.Mesh(new THREE.BoxGeometry(0.188, 0.248, 0.034), pages);
  pg.position.x = 0.003;
  g.add(pg);
  const title = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.022, 0.004), toon(ctx.runtime, '#ffc94a'));
  title.position.set(0, 0.06, 0.026);
  g.add(title);
  ctx.attach(ctx.rig.hands[1], g);
}
function tanganCakar(ctx: BuildContext) {
  const white = toon(ctx.runtime, '#fbf7f2'),
    blue = toon(ctx.runtime, '#5b9cf0'),
    yellow = toon(ctx.runtime, '#f7d94c', { emissive: '#5a4a00', emissiveIntensity: 0.2 });
  for (let i = 0; i < 2; i++) {
    const g = new THREE.Group();
    g.position.y = -0.005;
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.125, 24, 18), white);
    paw.scale.set(1.05, 1, 1);
    g.add(paw);
    for (let k = 0; k < 4; k++) {
      const a = (k - 1.5) * 0.42;
      const toe = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 10), white);
      toe.position.set(Math.sin(a) * 0.1, -0.085, Math.cos(a) * 0.06 + 0.03);
      g.add(toe);
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.085, 8), yellow);
      claw.position.set(Math.sin(a) * 0.11, -0.12, Math.cos(a) * 0.07 + 0.06);
      claw.rotation.x = PI * 0.8;
      g.add(claw);
    }
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.115, 0.09, 20), blue);
    cuff.position.y = 0.12;
    g.add(cuff);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * TAU,
        sp = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.07, 6), yellow);
      sp.position.set(Math.sin(a) * 0.1, 0.19, Math.cos(a) * 0.1);
      g.add(sp);
    }
    ctx.attach(ctx.rig.hands[i], g);
  }
}

function rectPts(x0: number, x1: number, w: number, ang = 0, ox = 0, oy = 0) {
  const c = Math.cos(ang),
    s = Math.sin(ang),
    h = w / 2;
  return [
    [x0, -h],
    [x1, -h],
    [x1, h],
    [x0, h],
  ].map(([x, y]) => [ox + x * c - y * s, oy + x * s + y * c]);
}
const vcol = (rt: SceneRuntime) => toon(rt, '#ffffff', { vertexColors: true });
function pointAlong(mesh: THREE.Object3D, dir: THREE.Vector3) {
  mesh.quaternion.setFromUnitVectors(YAXIS, dir.clone().normalize());
  return mesh;
}

function tanganGitar(ctx: BuildContext) {
  const body = [[0.11, 0.035], [0.07, 0.07], [-0.3, 0.275], [-0.375, 0.215], [-0.15, 0.0], [-0.375, -0.215], [-0.3, -0.275], [0.07, -0.07], [0.11, -0.035]];
  const box = bbox(body);
  const tex = pixelTex(Math.ceil(box.w / 0.018), Math.ceil(box.h / 0.018), (u, v, i, j) => {
    const x = box.minX + u * box.w,
      y = box.minY + v * box.h;
    if (!pip(x, y, body)) return '#1a0a0e';
    if (polyDist(x, y, body) < 0.016) return '#5a1018';
    const n = hash2(i, j);
    if (y > 0.1 && n > 0.6) return ['#ffb0a8', '#ff8a7a', '#ffd0c0'][Math.floor(hash2(j, i) * 3)];
    if (y < -0.12 && n > 0.7) return '#9e1f2a';
    if (n > 0.86) return '#ff5a36';
    return ['#d9343a', '#e3403f', '#c92a33'][Math.floor(n * 3)];
  });
  const bodyGeo = new THREE.ExtrudeGeometry(shapeFrom(body), {
    depth: 0.05,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2,
    curveSegments: 2,
  });
  bodyGeo.translate(0, 0, -0.025);
  remapUV(bodyGeo, box);
  const red = toon(ctx.runtime, '#d9343a'),
    dark = toon(ctx.runtime, '#2e2633'),
    metal = toon(ctx.runtime, '#c9ccd6'),
    gold = toon(ctx.runtime, '#e8c25a');
  const G = new THREE.Group();
  G.position.set(0.03, 0.77, 0.27);
  G.rotation.set(0, -0.15, 0.36);
  G.add(new THREE.Mesh(bodyGeo, toon(ctx.runtime, '#ffffff', { map: tex })));
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.03), dark);
  neck.position.set(0.36, 0, 0.012);
  G.add(neck);
  for (const x of [0.2, 0.3, 0.4, 0.5]) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), toon(ctx.runtime, '#ffc8b0'));
    d.position.set(x, 0, 0.028);
    G.add(d);
  }
  const head = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shapeFrom([[0.62, -0.032], [0.8, -0.052], [0.845, 0], [0.8, 0.052], [0.62, 0.032]]), {
      depth: 0.03,
      bevelEnabled: false,
    }),
    red
  );
  head.position.z = -0.005;
  G.add(head);
  for (const s of [-1, 1])
    for (const x of [0.68, 0.73, 0.78]) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), metal);
      p.position.set(x, s * (0.045 + (x - 0.62) * 0.08), 0.03);
      G.add(p);
    }
  for (const x of [-0.04, 0.03]) {
    const pu = roundedBox(0.035, 0.1, 0.012, 0.006, toon(ctx.runtime, '#1c1820'));
    pu.position.set(x, 0, 0.04);
    G.add(pu);
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.08, 0.01), metal);
  bridge.position.set(-0.11, 0, 0.042);
  G.add(bridge);
  for (const [x, y] of [
    [-0.16, -0.1],
    [-0.2, -0.125],
    [-0.24, -0.15],
  ]) {
    const k = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.014, 12), gold);
    k.rotation.x = PI / 2;
    k.position.set(x, y, 0.042);
    G.add(k);
  }
  const strMat = new THREE.MeshBasicMaterial({ color: '#eef0f6' });
  for (const y of [-0.012, -0.004, 0.004, 0.012]) {
    const r = rod(V3(-0.11, y, 0.05), V3(0.63, y, 0.03), 0.0016, strMat);
    r.userData.noOutline = true;
    G.add(r);
  }
  ctx.attach(ctx.rig.body, G);
  const strapG = new THREE.Group();
  strapG.position.set(0, 0.9, 0);
  strapG.rotation.z = 0.75;
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.016, 6, 48), toon(ctx.runtime, '#3a2b55'));
  strap.rotation.x = PI / 2;
  strap.scale.y = 0.8;
  strapG.add(strap);
  ctx.attach(ctx.rig.body, strapG);
  ctx.pose((t) => {
    const A = ctx.rig.arms;
    A[0].rotation.set(-0.82 + Math.sin(t * 9) * 0.09, 0, 0.43);
    A[1].rotation.set(-1.25, 0, 0.68 + Math.sin(t * 1.8) * 0.03);
  }, true);
  const cols = ['#ff7aa8', '#7ad7ff', '#ffd36b', '#b99bff', '#7dffb2'];
  makeAura(ctx, { n: 26, tex: 'note', colors: cols, size: [0.13, 0.21], speed: 0.13, height: 2.6, radius: [0.5, 1.0], down: true, sway: 0.35 });
  makeAura(ctx, { n: 18, tex: 'notes', colors: cols, size: [0.15, 0.23], speed: 0.11, height: 2.6, radius: [0.5, 1.0], down: true, sway: 0.3 });
}

function backDomba(ctx: BuildContext) {
  const wool = toon(ctx.runtime, '#f3e6cc'),
    face = toon(ctx.runtime, '#f9dccb'),
    dark = toon(ctx.runtime, '#3b2d36'),
    blush = toon(ctx.runtime, '#ff9fb1'),
    red = toon(ctx.runtime, '#d8333a');
  const gold = toon(ctx.runtime, '#ffd34d', { emissive: '#6b4a00', emissiveIntensity: 0.3 });
  const g = new THREE.Group();
  g.position.set(0, 0.8, -0.36);
  const bumpy = (r: number, k: number) =>
    paramSheet((u, v) => {
      const az = PI + u * TAU,
        th = v * PI;
      return P(th, az, r * (1 + k * Math.pow(Math.abs(Math.sin(3 * az) * Math.sin(3 * th)), 0.6)));
    }, 48, 24);
  const bodyM = new THREE.Mesh(bumpy(0.2, 0.08), wool);
  bodyM.scale.set(1, 1.05, 0.72);
  g.add(bodyM);
  for (const s of [-1, 1]) {
    const f = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), red);
    f.scale.set(0.05, 0.035, 0.05);
    f.position.set(s * 0.09, -0.2, -0.1);
    g.add(f);
  }
  const headG = new THREE.Group();
  headG.position.set(0, 0.12, -0.1);
  g.add(headG);
  const scarfTex = canvasTex(
    16,
    4,
    (c) => {
      c.fillStyle = '#d8333a';
      c.fillRect(0, 0, 16, 4);
      c.fillStyle = '#ffffff';
      for (const x of [1, 5, 9, 13]) c.fillRect(x, 0, 1, 4);
    },
    { nearest: true }
  );
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 8, 28), toon(ctx.runtime, '#ffffff', { map: scarfTex }));
  scarf.rotation.x = PI / 2;
  scarf.position.y = -0.01;
  headG.add(scarf);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.032, 14, 10), gold);
  bell.position.set(0, -0.05, -0.12);
  headG.add(bell);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.125, 22, 16), face);
  hd.position.y = 0.09;
  headG.add(hd);
  for (const [x, y, z, r] of [
    [-0.06, 0.19, 0, 0.06],
    [0, 0.21, 0.01, 0.065],
    [0.06, 0.19, 0, 0.06],
    [0.02, 0.17, 0.07, 0.05],
  ]) {
    const w = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), wool);
    w.position.set(x, y, z);
    headG.add(w);
  }
  const curl = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), toon(ctx.runtime, '#f5cf5f'));
  curl.position.set(-0.08, 0.18, -0.06);
  headG.add(curl);
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), dark);
    ear.scale.set(0.07, 0.032, 0.035);
    ear.position.set(s * 0.14, 0.1, 0);
    ear.rotation.z = -s * 0.45;
    headG.add(ear);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.017, 10, 8), toon(ctx.runtime, '#1b1420'));
    eye.position.set(s * 0.045, 0.1, -0.118);
    headG.add(eye);
    const ch = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), blush);
    ch.scale.z = 0.4;
    ch.position.set(s * 0.075, 0.06, -0.11);
    headG.add(ch);
  }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), blush);
  nose.position.set(0, 0.07, -0.124);
  headG.add(nose);
  ctx.attach(ctx.rig.body, g);
  const strapM = toon(ctx.runtime, '#c8483a');
  for (const s of [-1, 1]) {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 8, 20, PI), strapM);
    arc.rotation.y = PI / 2;
    arc.position.set(s * 0.13, 0.95, 0);
    ctx.attach(ctx.rig.body, arc);
    const down = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8), strapM);
    down.position.set(s * 0.13, 0.85, frontZ(0.13, 0.85) + 0.012);
    ctx.attach(ctx.rig.body, down);
  }
  ctx.anim((t) => {
    headG.rotation.z = Math.sin(t * 2) * 0.08;
    bell.rotation.z = Math.sin(t * 4) * 0.4;
  });
}

function kepalaNaga(ctx: BuildContext) {
  const pal = ['#2a2430', '#3a3344', '#4d6650', '#5f5470', '#6b7d6a', '#2f4a35', '#5c4b68', '#3e5a46', '#1f2a22', '#4a4156'];
  const tex = pixelTex(64, 32, (_u, _v, i, j) => {
    const n = hash2(i, j);
    return n > 0.95 ? ['#c9b8d8', '#a6b39d', '#d6cce0'][Math.floor(hash2(j, i) * 3)] : pal[Math.floor(n * pal.length) % pal.length];
  });
  const scale = toon(ctx.runtime, '#ffffff', { map: tex }),
    spike = toon(ctx.runtime, '#2f4a35'),
    black = toon(ctx.runtime, '#0e0b12');
  const g = new THREE.Group();
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.61, 40, 28), scale);
  dome.scale.set(1, 0.97, 1.02);
  g.add(dome);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), scale);
  snout.scale.set(0.3, 0.2, 0.3);
  snout.position.set(0, -0.14, 0.48);
  g.add(snout);
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14), toon(ctx.runtime, '#2a3a2e'));
  jaw.scale.set(0.26, 0.1, 0.27);
  jaw.position.set(0, -0.4, 0.44);
  g.add(jaw);
  for (const s of [-1, 1]) {
    const n = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), black);
    n.position.set(s * 0.08, -0.08, 0.755);
    n.scale.set(1, 0.7, 0.6);
    g.add(n);
  }
  for (let k = -2; k <= 2; k++) {
    const a = k * 0.36,
      tooth = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.06, 6), toon(ctx.runtime, '#f4efe6'));
    tooth.rotation.x = PI;
    tooth.position.set(Math.sin(a) * 0.2, -0.32, 0.48 + Math.cos(a) * 0.2);
    g.add(tooth);
  }
  const eyeMat = toon(ctx.runtime, '#e8ff8a', { emissive: '#b6e04a', emissiveIntensity: 0.8 });
  for (const s of [-1, 1]) {
    const p = V3(s * 0.25, 0.1, Math.sqrt(0.61 * 0.61 - 0.0625 - 0.0094) * 1.02),
      nrm = p.clone().normalize();
    const eye = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), eyeMat);
    eye.scale.set(0.085, 0.055, 0.03);
    eye.position.copy(p).multiplyScalar(0.99);
    faceDir(eye, nrm);
    eye.rotateZ(s * 0.3);
    g.add(eye);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), black);
    pupil.scale.set(0.014, 0.046, 0.02);
    pupil.position.copy(p).addScaledVector(nrm, 0.012);
    faceDir(pupil, nrm);
    g.add(pupil);
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.14, 4, 10), toon(ctx.runtime, '#1f2a22'));
    brow.position.copy(p).multiplyScalar(1.02).add(V3(0, 0.075, 0));
    brow.rotation.z = PI / 2 + s * 0.35;
    g.add(brow);
    const horn = [V3(s * 0.26, 0.48, 0.02), V3(s * 0.36, 0.68, -0.08), V3(s * 0.4, 0.86, -0.28), V3(s * 0.34, 0.96, -0.52)];
    g.add(
      new THREE.Mesh(
        strandGeo(horn, { w: 0.085, d: 0.085, prof: taper(0.9), seg: 20, rad: 10, colors: (t) => mixHex('#3a3245', '#d4c8e0', smooth(0.45, 1, t)) }),
        vcol(ctx.runtime)
      )
    );
    for (let k = 0; k < 3; k++) {
      const th = (0.6 + k * 0.07) * PI,
        dir = P(th, s * 1.5, 1).add(V3(0, -0.4, 0));
      const c = pointAlong(new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16 - k * 0.025, 6), spike), dir);
      c.position.copy(P(th, s * 1.45, 0.58));
      g.add(c);
    }
  }
  for (let k = 0; k < 6; k++) {
    const th = (0.12 + k * 0.12) * PI,
      pos = P(th, PI, 0.58);
    const c = pointAlong(new THREE.Mesh(new THREE.ConeGeometry(0.05 - k * 0.004, 0.15 - k * 0.012, 6), spike), pos.clone().normalize());
    c.position.copy(pos);
    g.add(c);
  }
  const nh = pointAlong(new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.1, 6), spike), V3(0, 1, 0.5));
  nh.position.set(0, 0.04, 0.68);
  g.add(nh);
  ctx.attach(ctx.rig.head, g);
  ctx.anim((t) => {
    eyeMat.emissiveIntensity = 0.6 + 0.35 * Math.sin(t * 3);
  });
}

function pinggangBan(ctx: BuildContext) {
  const pal = [['#3d9be0', '#5ec8e8', '#8ed8ee', '#2f7fd0'], ['#ffffff', '#d6f2fa', '#bfe9f5', '#e8fbff']];
  const tex = pixelTex(48, 12, (u, _v, i, j) => {
    const p = pal[Math.floor(u * 8) % 2];
    return p[Math.floor(hash2(i, j) * p.length)];
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.1, 14, 40), toon(ctx.runtime, '#ffffff', { map: tex }));
  ring.rotation.x = PI / 2;
  ring.scale.y = 0.88;
  const g = new THREE.Group();
  g.position.y = 0.66;
  g.add(ring);
  const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.03, 10), toon(ctx.runtime, '#f4f4f6'));
  valve.position.set(0.21, 0.1, 0.17);
  g.add(valve);
  ctx.attach(ctx.rig.body, g);
  ctx.pose((t) => {
    const k = Math.sin(t * 2.1) * 0.03;
    ctx.rig.arms[0].rotation.z = -0.62 - k;
    ctx.rig.arms[1].rotation.z = 0.62 + k;
  });
  ctx.anim((t) => {
    g.rotation.y = Math.sin(t * 0.8) * 0.08;
    g.rotation.z = Math.sin(t * 1.3) * 0.03;
  });
  makeAura(ctx, { ...AURA.gelembung, n: 40, ring: null });
}

function pinggangEkorApi(ctx: BuildContext) {
  const tail = new THREE.Group();
  tail.position.set(0, 0.6, -0.14);
  const pts = [V3(0, 0, 0), V3(0, -0.04, -0.2), V3(0.04, 0.06, -0.42), V3(0.14, 0.26, -0.5), V3(0.3, 0.36, -0.44), V3(0.42, 0.26, -0.36), V3(0.47, 0.06, -0.3), V3(0.5, -0.08, -0.26)];
  const prof = (t: number) => (t < 0.8 ? lerp(1, 0.5, t / 0.8) : t < 0.9 ? lerp(0.5, 0.85, (t - 0.8) / 0.1) : lerp(0.85, 0.12, (t - 0.9) / 0.1));
  const colors = (t: number, a: number) => {
    if (t > 0.86) return '#e0222f';
    if (t > 0.82) return '#7a2a14';
    if (((t > 0.3 && t < 0.52) || (t > 0.6 && t < 0.72)) && a > 0.12 && a < 0.4) return '#e8d35a';
    return t < 0.1 ? '#4a3218' : '#6b4a26';
  };
  tail.add(new THREE.Mesh(strandGeo(pts, { w: 0.075, d: 0.075, prof, seg: 40, rad: 12, colors }), vcol(ctx.runtime)));
  const tip = pts[pts.length - 1];
  const flames: THREE.Mesh[] = [];
  for (const [r, h, col] of [
    [0.06, 0.22, '#ff6a1f'],
    [0.034, 0.14, '#fff1a1'],
  ] as [number, number, string][]) {
    const fg = new THREE.ConeGeometry(r, h, 14, 1, true);
    fg.translate(0, h / 2, 0);
    const f = new THREE.Mesh(
      fg,
      new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    f.position.copy(tip).add(V3(0.01, 0.02, 0));
    tail.add(f);
    flames.push(f);
  }
  const c0 = new THREE.Color('#fff4b0'),
    c1 = new THREE.Color('#ff3a14');
  const fire = makeParticles(
    ctx.runtime,
    36,
    spriteTex(ctx.runtime, 'soft'),
    THREE.AdditiveBlending,
    (t, s, o) => {
      const f = (t * (1.6 + s.b) + s.a) % 1;
      o.x = tip.x + 0.02 + (s.c - 0.5) * 0.07 + f * 0.08;
      o.y = tip.y + 0.02 + f * 0.34;
      o.z = tip.z + (s.d - 0.5) * 0.07;
      o.a = Math.min(1, f * 6) * (1 - f) * 0.9;
      o.size = lerp(0.17, 0.04, f) * (0.7 + 0.5 * s.e);
      o.rot = 0;
      o.color.copy(c0).lerp(c1, f);
    }
  );
  tail.add(fire);
  ctx.attach(ctx.rig.body, tail);
  ctx.anim((t) => {
    tail.rotation.y = Math.sin(t * 2.4) * 0.18;
    tail.rotation.x = Math.sin(t * 1.7) * 0.05;
    flames.forEach((f, i) => f.scale.set(1, 0.8 + 0.3 * Math.sin(t * 23 + i * 2) + 0.12 * Math.sin(t * 41 + i), 1));
    fire.userData.tick(t);
  });
}

function tanganCakarTiga(ctx: BuildContext) {
  const red = toon(ctx.runtime, '#d8343a'),
    dark = toon(ctx.runtime, '#8f1d22');
  for (let i = 0; i < 2; i++) {
    const g = new THREE.Group();
    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.11, 22, 16), red);
    glove.scale.set(1, 1.12, 1.05);
    g.add(glove);
    const knuckle = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.1, 4, 10), dark);
    knuckle.rotation.z = PI / 2;
    knuckle.position.set(0, -0.05, 0.085);
    g.add(knuckle);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.09, 20), dark);
    cuff.position.y = 0.11;
    g.add(cuff);
    for (const x of [-0.045, 0, 0.045]) {
      const pts = [V3(x, -0.06, 0.09), V3(x * 1.15, -0.2, 0.13), V3(x * 1.3, -0.34, 0.14), V3(x * 1.4, -0.47, 0.12)];
      g.add(
        new THREE.Mesh(
          strandGeo(pts, {
            w: 0.022,
            d: 0.007,
            ref: V3(1, 0, 0),
            prof: (t) => 1 - 0.85 * t,
            seg: 16,
            rad: 8,
            colors: (t) => (t < 0.12 ? '#e2562c' : t < 0.3 ? '#f7c9a8' : '#fff6e8'),
          }),
          vcol(ctx.runtime)
        )
      );
    }
    ctx.attach(ctx.rig.hands[i], g);
  }
}

function backKristalSalju(ctx: BuildContext) {
  const arms: THREE.Shape[] = [],
    dots: THREE.Shape[] = [];
  const hex = (r: number, rot = PI / 6) =>
    Array.from({ length: 6 }, (_, k) => {
      const a = rot + (k * PI) / 3;
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
  for (let k = 0; k < 6; k++) {
    const a = PI / 2 + (k * PI) / 3,
      c = Math.cos(a),
      s = Math.sin(a);
    arms.push(shapeFrom(rectPts(0.1, 0.47, 0.055, a)));
    for (const [d, len] of [
      [0.24, 0.11],
      [0.36, 0.085],
    ])
      for (const sg of [-1, 1]) arms.push(shapeFrom(rectPts(0, len, 0.038, a + sg * 0.95, c * d, s * d)));
    arms.push(
      shapeFrom(
        [[0.46, 0], [0.52, 0.04], [0.58, 0], [0.52, -0.04]].map(([x, y]) => [x * c - y * s, x * s + y * c])
      )
    );
    const b = a + PI / 6;
    dots.push(shapeFrom(hex(0.03).map(([x, y]) => [x + Math.cos(b) * 0.2, y + Math.sin(b) * 0.2])));
  }
  const ring = shapeFrom(hex(0.15));
  ring.holes.push(new THREE.Path(hex(0.075).map((p) => new THREE.Vector2(p[0], p[1]))));
  const ex = (shapes: THREE.Shape | THREE.Shape[], depth: number) => {
    const geo = new THREE.ExtrudeGeometry(shapes, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 1,
      curveSegments: 4,
    });
    geo.translate(0, 0, -depth / 2);
    return geo;
  };
  const armsGeo = ex(arms, 0.04);
  const glow = { emissive: '#7dff9a', emissiveIntensity: 0.18 };
  const g = new THREE.Group();
  g.position.set(0, 1.15, -0.6);
  g.add(
    new THREE.Mesh(armsGeo, toon(ctx.runtime, '#bdf0a0', glow)),
    new THREE.Mesh(ex(ring, 0.07), toon(ctx.runtime, '#79c95f', glow)),
    new THREE.Mesh(ex(dots, 0.055), toon(ctx.runtime, '#9bdc82', glow))
  );
  const halo = new THREE.Mesh(
    armsGeo,
    new THREE.MeshBasicMaterial({
      color: '#b9ffb0',
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  halo.scale.set(1.08, 1.08, 1);
  halo.position.z = -0.04;
  g.add(halo);
  ctx.attach(ctx.rig.body, g);
  ctx.anim((t) => {
    g.rotation.z = t * 0.4;
    g.position.y = 1.15 + Math.sin(t * 1.5) * 0.03;
  });
  makeAura(ctx, {
    n: 90,
    tex: 'flake',
    colors: ['#ffffff', '#eef8ff', '#e6ffe9'],
    size: [0.06, 0.13],
    speed: 0.1,
    height: 2.8,
    radius: [0.25, 1.05],
    down: true,
    wobble: 0.08,
    spin: 1.3,
    swirl: 0.15,
  });
}

function tomoeTex() {
  return canvasTex(
    32,
    32,
    (g, S) => {
      const c = S / 2;
      g.fillStyle = '#3a0c0c';
      g.beginPath();
      g.arc(c, c, 16, 0, TAU);
      g.fill();
      g.fillStyle = '#ffb38a';
      g.beginPath();
      g.arc(c, c, 14, 0, TAU);
      g.fill();
      const gr = g.createRadialGradient(c - 3, c - 3, 2, c, c, 13);
      gr.addColorStop(0, '#ff7a3a');
      gr.addColorStop(1, '#d92a26');
      g.fillStyle = gr;
      g.beginPath();
      g.arc(c, c, 12.5, 0, TAU);
      g.fill();
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#ffffff';
      g.lineCap = 'round';
      g.lineWidth = 3;
      for (let k = 0; k < 3; k++) {
        const a = (k * TAU) / 3 - PI / 2;
        g.beginPath();
        g.arc(c + Math.cos(a) * 5, c + Math.sin(a) * 5, 3.4, 0, TAU);
        g.fill();
        g.beginPath();
        g.arc(c, c, 8.5, a + 0.25, a + 1.7);
        g.stroke();
      }
    },
    { nearest: true }
  );
}
function boltFrom(pts: THREE.Vector3[], core: THREE.Material, glow: THREE.Material) {
  const o = new THREE.Group(),
    seg = (pts.length - 1) * 3;
  o.add(new THREE.Mesh(strandGeo(pts, { w: 0.011, d: 0.011, prof: () => 1, linear: true, seg, rad: 4, ref: ZAXIS }), core));
  o.add(new THREE.Mesh(strandGeo(pts, { w: 0.035, d: 0.035, prof: () => 1, linear: true, seg, rad: 6, ref: ZAXIS }), glow));
  o.visible = false;
  return o;
}
function boltMesh(len: number, seed: number, core: THREE.Material, glow: THREE.Material) {
  const pts: THREE.Vector3[] = [],
    n = 6;
  for (let i = 0; i <= n; i++) {
    const e = i === 0 || i === n ? 0 : 1;
    pts.push(
      V3((hash(seed * 13.1 + i) - 0.5) * 0.18 * e, (-len * i) / n, (hash(seed * 7.7 + i * 3.1) - 0.5) * 0.12 * e)
    );
  }
  return boltFrom(pts, core, glow);
}
function backDrumPetir(ctx: BuildContext) {
  const faceTex = tomoeTex(),
    face = toon(ctx.runtime, '#ffffff', { map: faceTex, emissive: '#ffffff', emissiveMap: faceTex, emissiveIntensity: 0.12 });
  const side = toon(ctx.runtime, '#8a2a1c'),
    rim = toon(ctx.runtime, '#3a140e'),
    wood = toon(ctx.runtime, '#6b3a12');
  const core = new THREE.MeshBasicMaterial({ color: '#e8fbff', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const glow = new THREE.MeshBasicMaterial({ color: '#57b8ff', transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
  const g = new THREE.Group();
  g.position.set(0, 1.18, -0.62);
  const R = 0.6,
    angs = [-0.6, 0.49, PI / 2, PI - 0.49, PI + 0.6];
  const centers = angs.map((a) => V3(Math.cos(a) * R, Math.sin(a) * R, 0));
  for (let i = 0; i < angs.length - 1; i++) {
    const pts: THREE.Vector3[] = [];
    for (let k = 0; k <= 6; k++) {
      const a = lerp(angs[i], angs[i + 1], k / 6);
      pts.push(V3(Math.cos(a) * R, Math.sin(a) * R, 0.02));
    }
    g.add(new THREE.Mesh(strandGeo(pts, { w: 0.028, d: 0.028, prof: () => 1, ref: ZAXIS, seg: 12, rad: 8 }), wood));
  }
  const drums: THREE.Mesh[] = [];
  for (const c of centers) {
    const d = new THREE.Group();
    d.position.copy(c);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 28), [side, face, face]);
    body.rotation.x = PI / 2;
    d.add(body);
    for (const z of [-0.06, 0.06]) {
      const r = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.014, 6, 28), rim);
      r.position.z = z;
      d.add(r);
    }
    g.add(d);
    drums.push(body);
  }
  const arcs: { o: THREE.Group; next: number; until: number }[] = [];
  for (let i = 0; i < centers.length - 1; i++) {
    const a = centers[i],
      b = centers[i + 1],
      pts: THREE.Vector3[] = [];
    for (let k = 0; k <= 5; k++) {
      const e = k === 0 || k === 5 ? 0 : 1,
        p = a.clone().lerp(b, k / 5);
      p.x += (hash(i * 9.1 + k) - 0.5) * 0.12 * e;
      p.y += (hash(i * 4.3 + k * 2.2) - 0.5) * 0.12 * e;
      p.z = -0.1;
      pts.push(p);
    }
    const o = boltFrom(pts, core, glow);
    g.add(o);
    arcs.push({ o, next: hash(i) * 2, until: 0 });
  }
  ctx.attach(ctx.rig.body, g);
  const bolts: { o: THREE.Group; next: number; until: number }[] = [],
    zone = new THREE.Group();
  for (let i = 0; i < 7; i++) {
    const o = boltMesh(0.45 + hash(i * 3.3) * 0.25, i + 1, core, glow);
    zone.add(o);
    bolts.push({ o, next: hash(i * 5.1) * 1.5, until: 0 });
  }
  ctx.attach(ctx.rig.root, zone, false);
  makeAura(ctx, { n: 36, tex: 'spark', add: true, colors: ['#9fe8ff', '#fff6a8', '#6fb8ff'], size: [0.05, 0.12], speed: 0.3, height: 2.4, radius: [0.5, 0.95], swirl: 1.2, twinkle: 25, ring: '#7cc8ff' });
  const flick = (b: { o: THREE.Group; next: number; until: number }, t: number, place: (o: THREE.Group) => void) => {
    if (t > b.next) {
      place(b.o);
      b.until = t + 0.07 + Math.random() * 0.1;
      b.next = t + 0.45 + Math.random() * 1.6;
    }
    b.o.visible = t < b.until && Math.sin(t * 90) > -0.4;
  };
  ctx.anim((t) => {
    g.position.y = 1.18 + Math.sin(t * 1.4) * 0.03;
    g.rotation.z = Math.sin(t * 0.9) * 0.06;
    drums.forEach((d, i) => {
      d.rotation.y = t * 1.5 + i;
    });
    arcs.forEach((b) => flick(b, t, () => {}));
    bolts.forEach((b) =>
      flick(b, t, (o) => {
        const a = Math.random() * TAU,
          r = 0.55 + Math.random() * 0.35;
        o.position.set(Math.cos(a) * r, 0.6 + Math.random() * 1.6, Math.sin(a) * r);
        o.rotation.set(0, Math.random() * TAU, (Math.random() - 0.5) * 0.6);
        o.scale.setScalar(0.7 + Math.random() * 0.6);
      })
    );
  });
}

export const AVATAR_BUILDERS: Record<string, (ctx: BuildContext) => void> = {
  r1: hairPendek,
  r2: hairAcak,
  r3: hairBob,
  r4: hairKuncir,
  r5: hairKerudung,
  r6: hairPitaSilang,
  r7: hairBobClaire,
  r8: hairBelahTengah,
  r9: hairPoniAkon,
  rx1: hairTandukEmas,
  rx2: hairHime,
  rx3: hairJambul,
  rx4: hairJabrik,
  rx5: hairKuncirDuaBiru,
  rx6: hairOdangoMerah,
  rx7: hairMahkotaOranye,
  rx8: hairCepolOranye,
  rx9: hairOmbakPink,
  rx10: hairBobBiru,
  rx11: hairAfroHijau,
  rx12: hairDarekPerak,
  rx13: hairJambulCokelat,
  rx14: hairKuncirPirangJn,
  rx15: hairJabrikBiru,
  rx16: hairBelahHijau,
  rx17: hairTiraiPerak,
  rx18: hairRuncingCokelat,
  rx19: hairPoniSalmon,
  rx20: hairKuncirPirangRapi,
  b1: bajuKaos,
  b2: bajuKemeja,
  b3: bajuHoodie,
  b4: bajuVarsity,
  b5: bajuGaris,
  bx1: bajuJasAkademi,
  bx2: bajuHoodieHQ,
  bx3: bajuHoodieHQ,
  bx4: bajuRompiAkademi,
  bx5: bajuAlmamater,
  bx6: (ctx) => bajuHaori(ctx, HAORI.biru),
  bx7: (ctx) => bajuHaori(ctx, HAORI.lime),
  bx8: bajuKostumSekolah,
  bx9: bajuArmorKardus,
  c1: celanaPendek,
  c2: celanaPanjang,
  c3: celanaJeans,
  c4: celanaJogger,
  c5: rokPanjang,
  p1: backMalaikat,
  p2: backKupu,
  p3: backRansel,
  p4: backJubah,
  p5: backJetpack,
  px1: backAmariel,
  px2: backNagaMenyala,
  px3: backNagaBiru,
  px4: backBulanSabit,
  px5: backDomba,
  px6: backKristalSalju,
  px7: backDrumPetir,
  px_surya: backMahkotaBolaApiSurya,
  px_dog: backSahabatAnjing,
  k1: kepalaTopi,
  k2: kepalaMahkota,
  k3: kepalaKucing,
  k4: kepalaHeadphone,
  k5: kepalaPeci,
  kx1: kepalaNaga,
  w1: wajahBulat,
  w2: wajahHitam,
  w3: wajahMasker,
  w4: wajahBajak,
  w5: wajahPesta,
  wx1: wajahPixel,
  t1: tanganJam,
  t2: tanganGelang,
  t3: tanganTinju,
  t4: tanganTongkat,
  t5: tanganBuku,
  tx1: tanganCakar,
  tx2: tanganCakarTiga,
  tx3: tanganGitar,
  tx_mp: tanganMerahPutih,
  tx_salju: tanganAwanSalju,
  gx1: pinggangBan,
  gx2: pinggangEkorApi,
  a1: (ctx) => makeAura(ctx, AURA.emas),
  a2: (ctx) => makeAura(ctx, AURA.api),
  a3: (ctx) => makeAura(ctx, AURA.gelembung),
  a4: (ctx) => makeAura(ctx, AURA.hati),
  a5: (ctx) => makeAura(ctx, AURA.sakura),
  ax_es: (ctx) => makeAura(ctx, AURA.es),
};
