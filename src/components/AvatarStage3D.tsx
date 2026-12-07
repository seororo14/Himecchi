import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  AvatarConfig,
  AvatarShopCatalogItem,
  AvatarSlot,
} from '../types/app';
import { findAvatarItem, SKIN_PALETTE } from '../data/avatar3dCatalog';
import {
  addOutlines,
  AVATAR_BUILDERS,
  AvatarRig,
  BuildContext,
  canvasTex,
  createSceneRuntime,
  disposeObj,
  disposeRuntime,
  drawFaceCanvas,
  SceneRuntime,
  sharedMat,
  smooth,
  toon,
} from './avatar3dBuilders';

const PI = Math.PI;
const TAU = PI * 2;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

interface EquippedSlotRecord {
  key: string;
  objs: THREE.Object3D[];
  update: ((t: number, dt: number) => void) | null;
  pose: ((t: number) => void) | null;
  lockArms: boolean;
}

export interface AvatarStage3DHandle {
  takePhoto: () => void;
}

interface AvatarStage3DProps {
  avatar: AvatarConfig;
  preview: { slot: AvatarSlot; item: AvatarShopCatalogItem } | null;
  autoRotate: boolean;
  onWebglError?: (msg: string) => void;
}

function getEffectiveSlotId(
  avatar: AvatarConfig,
  preview: AvatarStage3DProps['preview'],
  slot: AvatarSlot
): string {
  if (preview && preview.slot === slot) return preview.item.id;
  return avatar.outfit[slot];
}

function resolveColorForSlot(
  avatar: AvatarConfig,
  slot: AvatarSlot,
  item: AvatarShopCatalogItem
): string {
  if (slot === 'rambut') return item.fixedColor || avatar.colors.rambut || '#4a3026';
  if (slot === 'baju') return avatar.colors.baju || item.color || '#3d8bfd';
  if (slot === 'celana') return avatar.colors.celana || item.color || '#2c3e75';
  return item.color || '#ffffff';
}

export const AvatarStage3D = React.forwardRef<AvatarStage3DHandle, AvatarStage3DProps>(
  ({ avatar, preview, autoRotate, onWebglError }, ref) => {
    const stageRef = useRef<HTMLDivElement | null>(null);
    const [loading, setLoading] = useState(true);
    const [errorText, setErrorText] = useState<string | null>(null);

    const avatarRef = useRef(avatar);
    const previewRef = useRef(preview);
    const autoRotateRef = useRef(autoRotate);
    avatarRef.current = avatar;
    previewRef.current = preview;
    autoRotateRef.current = autoRotate;

    const engineRef = useRef<{
      applyState: (cfg: AvatarConfig, prev: AvatarStage3DProps['preview']) => void;
      setAutoRotate: (v: boolean) => void;
      takePhoto: () => void;
    } | null>(null);

    useImperativeHandle(ref, () => ({
      takePhoto: () => engineRef.current?.takePhoto(),
    }));

    useEffect(() => {
      const container = stageRef.current;
      if (!container) return;

      let disposed = false;
      let timerId: number | null = null;
      let rafId = 0;

      try {
        const probe = document.createElement('canvas');
        const gl2 = probe.getContext('webgl2') as WebGL2RenderingContext | null;
        const dbg = gl2?.getExtension('WEBGL_debug_renderer_info');
        const rawRenderer = dbg && gl2 ? String(gl2.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
        const isSoftwareGl = /SwiftShader|llvmpipe|Softpipe|Microsoft Basic Render/i.test(rawRenderer);

        const renderer = new THREE.WebGLRenderer({
          antialias: !isSoftwareGl,
          alpha: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.style.display = 'block';
        renderer.domElement.style.position = 'absolute';
        renderer.domElement.style.inset = '0';
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.touchAction = 'none';
        container.prepend(renderer.domElement);

        const rt: SceneRuntime = createSceneRuntime();
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
        camera.position.set(1.02, 1.46, 5.7);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.target.set(0, 1.05, 0);
        controls.enableDamping = true;
        controls.enablePan = false;
        controls.minDistance = 2.6;
        controls.maxDistance = 9.5;
        controls.minPolarAngle = 0.35;
        controls.maxPolarAngle = 1.72;
        controls.autoRotateSpeed = 1.6;
        controls.autoRotate = autoRotateRef.current;
        controls.update();

        scene.add(new THREE.AmbientLight(0xffffff, 1.1));
        const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
        keyLight.position.set(2.5, 4, 4.5);
        scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0xb9a8ff, 1.0);
        rimLight.position.set(-3, 2.5, -4);
        scene.add(rimLight);

        // Panggung & bayangan lantai
        const pedestal = new THREE.Mesh(
          new THREE.CylinderGeometry(1.05, 1.12, 0.14, 64),
          toon(rt, '#3b2f7d')
        );
        pedestal.position.y = -0.07;
        scene.add(pedestal);
        addOutlines(rt, pedestal);

        const pedRing = new THREE.Mesh(
          new THREE.RingGeometry(0.9, 0.97, 64),
          new THREE.MeshBasicMaterial({ color: '#8b7bff', transparent: true, opacity: 0.55 })
        );
        pedRing.rotation.x = -PI / 2;
        pedRing.position.y = 0.003;
        scene.add(pedRing);

        const blob = new THREE.Mesh(
          new THREE.CircleGeometry(0.62, 40),
          new THREE.MeshBasicMaterial({
            transparent: true,
            depthWrite: false,
            map: canvasTex(128, 128, (g, S) => {
              const gr = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
              gr.addColorStop(0, 'rgba(10,5,30,0.55)');
              gr.addColorStop(1, 'rgba(10,5,30,0)');
              g.fillStyle = gr;
              g.fillRect(0, 0, S, S);
            }),
          })
        );
        blob.rotation.x = -PI / 2;
        blob.position.y = 0.005;
        scene.add(blob);

        // Tubuh dasar chibi proporsional Seal Online (~2.5x rasio kepala ke tinggi badan)
        const HEAD_Y = 1.5;
        const HEAD_R = 0.5;
        const skinMat = sharedMat(toon(rt, '#f6d2a8'));
        const shoeMat = sharedMat(toon(rt, '#33395a'));
        const soleMat = sharedMat(toon(rt, '#f4f1ea'));

        const faceCanvasO = document.createElement('canvas');
        const faceCanvasC = document.createElement('canvas');
        const faceCanvasH = document.createElement('canvas');
        faceCanvasO.width = faceCanvasC.width = faceCanvasH.width = 1024;
        faceCanvasO.height = faceCanvasC.height = faceCanvasH.height = 512;
        const faceTexO = new THREE.CanvasTexture(faceCanvasO);
        const faceTexC = new THREE.CanvasTexture(faceCanvasC);
        const faceTexH = new THREE.CanvasTexture(faceCanvasH);
        for (const t of [faceTexO, faceTexC, faceTexH]) {
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = 4;
          t.userData.shared = true;
        }
        const faceMat = sharedMat(
          toon(rt, '#ffffff', {
            map: faceTexO,
            transparent: true,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -2,
            polygonOffsetUnits: -2,
          })
        );

        const root = new THREE.Group();
        scene.add(root);
        const body = new THREE.Group();
        body.scale.setScalar(1.06);
        root.add(body);
        const head = new THREE.Group();
        head.position.y = HEAD_Y;
        head.scale.setScalar(0.74);
        body.add(head);

        head.add(new THREE.Mesh(new THREE.SphereGeometry(HEAD_R, 48, 32), skinMat));
        for (const s of [-1, 1]) {
          const ear = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), skinMat);
          ear.scale.set(0.05, 0.085, 0.065);
          ear.position.set(s * 0.468, -0.03, 0);
          head.add(ear);
        }
        const face = new THREE.Mesh(
          new THREE.SphereGeometry(0.503, 48, 24, 0.15 * PI, 0.7 * PI, 0.38 * PI, 0.36 * PI),
          faceMat
        );
        face.userData.noOutline = true;
        face.renderOrder = 1;
        head.add(face);
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.074, 0.16, 16), skinMat);
        neck.position.y = 1.105;
        body.add(neck);

        const arms: THREE.Group[] = [];
        const hands: THREE.Group[] = [];
        const legs: THREE.Group[] = [];
        for (const s of [-1, 1]) {
          const arm = new THREE.Group();
          arm.position.set(s * 0.235, 1.03, 0);
          arm.rotation.z = s * 0.16;
          body.add(arm);
          const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.3, 6, 14), skinMat);
          upper.position.y = -0.2;
          arm.add(upper);
          const hand = new THREE.Group();
          hand.position.y = -0.44;
          arm.add(hand);
          hand.add(new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 14), skinMat));
          arms.push(arm);
          hands.push(hand);

          const leg = new THREE.Group();
          leg.position.set(s * 0.11, 0.6, 0);
          body.add(leg);
          const lm = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.36, 6, 14), skinMat);
          lm.position.y = -0.25;
          leg.add(lm);
          const shoe = new THREE.Group();
          shoe.position.set(0, -0.525, 0.03);
          leg.add(shoe);
          const up = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), shoeMat);
          up.scale.set(0.095, 0.07, 0.14);
          shoe.add(up);
          const sole = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 20), soleMat);
          sole.scale.set(0.1, 0.028, 0.145);
          sole.position.y = -0.06;
          shoe.add(sole);
          legs.push(leg);
        }
        addOutlines(rt, root);

        const rig: AvatarRig = { root, body, head, arms, hands, legs };
        const equipped: Partial<Record<AvatarSlot, EquippedSlotRecord>> = {};
        let lastEyeHex = '';
        let lastFaceStyle = '';
        let lastFaceGender = '';
        let lastSkinId = '';

        const unequipSlot = (slot: AvatarSlot) => {
          const rec = equipped[slot];
          if (!rec) return;
          for (const o of rec.objs) {
            if (o.parent) o.parent.remove(o);
            disposeObj(o);
          }
          delete equipped[slot];
        };

        const syncHidden = (cfg: AvatarConfig, prev: AvatarStage3DProps['preview']) => {
          const kepalaId = getEffectiveSlotId(cfg, prev, 'kepala');
          const kItem = findAvatarItem('kepala', kepalaId);
          const hideHair = Boolean(kItem?.hidesHair);
          const hideFace = Boolean(kItem?.hidesFace);

          const rRec = equipped.rambut;
          if (rRec) rRec.objs.forEach((o) => (o.visible = !hideHair));
          const wRec = equipped.wajah;
          if (wRec) wRec.objs.forEach((o) => (o.visible = !hideFace));
        };

        const applyState = (cfg: AvatarConfig, prev: AvatarStage3DProps['preview']) => {
          const eyeHex = cfg.colors.mata || '#5b3a29';
          const faceStyle = cfg.colors.faceStyle || 'normal';
          const faceGender = cfg.colors.faceGender || 'female';
          if (
            eyeHex !== lastEyeHex ||
            faceStyle !== lastFaceStyle ||
            faceGender !== lastFaceGender
          ) {
            drawFaceCanvas(faceCanvasO, eyeHex, 'open', faceStyle, faceGender);
            drawFaceCanvas(faceCanvasC, eyeHex, 'closed', faceStyle, faceGender);
            drawFaceCanvas(faceCanvasH, eyeHex, 'happy', faceStyle, faceGender);
            faceTexO.needsUpdate = true;
            faceTexC.needsUpdate = true;
            faceTexH.needsUpdate = true;
            lastEyeHex = eyeHex;
            lastFaceStyle = faceStyle;
            lastFaceGender = faceGender;
          }

          const skinId = getEffectiveSlotId(cfg, prev, 'kulit');
          if (skinId !== lastSkinId) {
            const skinItem = SKIN_PALETTE.find((s) => s.id === skinId) || SKIN_PALETTE[1];
            skinMat.color.set(skinItem.color || '#f6d2a8');
            lastSkinId = skinId;
          }

          const slots: AvatarSlot[] = [
            'rambut',
            'baju',
            'celana',
            'punggung',
            'kepala',
            'wajah',
            'tangan',
            'pinggang',
            'aura',
          ];

          for (const slot of slots) {
            const id = getEffectiveSlotId(cfg, prev, slot);
            const item = findAvatarItem(slot, id);
            if (!item) {
              unequipSlot(slot);
              continue;
            }
            const col = resolveColorForSlot(cfg, slot, item);
            const key = `${id}:${col}`;
            if (equipped[slot]?.key === key) continue;

            unequipSlot(slot);
            const rec: EquippedSlotRecord = {
              key,
              objs: [],
              update: null,
              pose: null,
              lockArms: false,
            };
            equipped[slot] = rec;

            const builder = AVATAR_BUILDERS[id];
            if (builder) {
              const ctx: BuildContext = {
                rig,
                cat: slot,
                color: col,
                particleScale: rt.particleScale,
                runtime: rt,
                attach(parent, obj, outline = true) {
                  parent.add(obj);
                  rec.objs.push(obj);
                  if (outline) addOutlines(rt, obj);
                  return obj;
                },
                anim(fn) {
                  const prevFn = rec.update;
                  rec.update = prevFn ? (t, dt) => { prevFn(t, dt); fn(t, dt); } : fn;
                },
                pose(fn, lockArms = false) {
                  rec.pose = fn;
                  rec.lockArms = lockArms;
                },
              };
              builder(ctx);
            }
          }
          syncHidden(cfg, prev);
        };

        // Ketuk karakter untuk melambai
        const raycaster = new THREE.Raycaster();
        const ndc = new THREE.Vector2();
        let downXY: [number, number] | null = null;
        let waveStart = -10;
        const onPointerDown = (e: PointerEvent) => {
          downXY = [e.clientX, e.clientY];
        };
        const onPointerUp = (e: PointerEvent) => {
          if (!downXY || Math.hypot(e.clientX - downXY[0], e.clientY - downXY[1]) > 6) return;
          const r = renderer.domElement.getBoundingClientRect();
          ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
          raycaster.setFromCamera(ndc, camera);
          if (raycaster.intersectObject(rig.body, true).length) {
            waveStart = clock.elapsedTime;
          }
        };
        renderer.domElement.addEventListener('pointerdown', onPointerDown);
        renderer.domElement.addEventListener('pointerup', onPointerUp);

        const resize = () => {
          const w = Math.max(1, container.clientWidth);
          const h = Math.max(1, container.clientHeight);
          renderer.setSize(w, h);
          camera.aspect = w / h;
          camera.fov = w / h < 0.85 ? 38 : 32;
          camera.updateProjectionMatrix();
          rt.particleScale.value =
            (h * renderer.getPixelRatio()) / (2 * Math.tan((camera.fov * PI) / 360));
        };

        const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
        if (ro) ro.observe(container);
        else window.addEventListener('resize', resize);

        applyState(avatarRef.current, previewRef.current);
        resize();

        const clock = new THREE.Clock();
        const POSE_ORDER: AvatarSlot[] = ['pinggang', 'tangan'];
        let nextBlink = 2;
        let blinkUntil = 0;

        const stepFrame = () => {
          if (disposed) return;
          const dt = Math.min(clock.getDelta(), 0.05);
          const t = clock.elapsedTime;
          const sw = Math.sin(t * 2.1) * 0.035;
          rig.body.position.y = Math.sin(t * 2.1) * 0.012;
          rig.head.rotation.z = Math.sin(t * 0.9) * 0.035;
          rig.head.rotation.y = Math.sin(t * 0.55) * 0.07;
          for (const A of rig.arms) {
            A.rotation.x = 0;
            A.rotation.y = 0;
          }
          rig.arms[0].rotation.z = -0.16 - sw;
          rig.arms[1].rotation.z = 0.16 + sw;
          for (const c of POSE_ORDER) {
            const r = equipped[c];
            if (r?.pose) r.pose(t);
          }
          const wt = t - waveStart;
          const k = smooth(0, 0.3, wt) * (1 - smooth(1.9, 2.3, wt));
          if (k > 0 && !equipped.tangan?.lockArms) {
            const A = rig.arms[1];
            A.rotation.z = lerp(A.rotation.z, 2.55 + Math.sin(t * 12) * 0.25, k);
            A.rotation.x = lerp(A.rotation.x, 0, k);
          }
          if (t > nextBlink) {
            blinkUntil = t + 0.12;
            nextBlink = t + 2.2 + Math.random() * 3;
          }
          if (blinkUntil && t > blinkUntil) {
            blinkUntil = 0;
          }
          if (k > 0.08) {
            faceMat.map = faceTexH;
          } else if (blinkUntil > 0 && t <= blinkUntil) {
            faceMat.map = faceTexC;
          } else {
            faceMat.map = faceTexO;
          }
          for (const key of Object.keys(equipped) as AvatarSlot[]) {
            const u = equipped[key]?.update;
            if (u) u(t, dt);
          }
          controls.update();
          renderer.render(scene, camera);

          if (isSoftwareGl) {
            const glCtx = renderer.getContext() as WebGL2RenderingContext;
            if (glCtx?.fenceSync) {
              const fence = glCtx.fenceSync(glCtx.SYNC_GPU_COMMANDS_COMPLETE, 0);
              if (fence) {
                glCtx.flush();
                glCtx.deleteSync(fence);
              }
            }
            timerId = window.setTimeout(() => {
              rafId = requestAnimationFrame(stepFrame);
            }, 80);
          } else {
            rafId = requestAnimationFrame(stepFrame);
          }
        };

        engineRef.current = {
          applyState,
          setAutoRotate: (v: boolean) => {
            controls.autoRotate = v;
          },
          takePhoto: () => {
            renderer.render(scene, camera);
            const src = renderer.domElement;
            const c = document.createElement('canvas');
            c.width = src.width;
            c.height = src.height;
            const g = c.getContext('2d');
            if (!g) return;
            const gr = g.createRadialGradient(
              c.width / 2,
              c.height * 0.36,
              10,
              c.width / 2,
              c.height * 0.36,
              Math.max(c.width, c.height) * 0.75
            );
            gr.addColorStop(0, '#4b3b9e');
            gr.addColorStop(0.45, '#2d2366');
            gr.addColorStop(1, '#120d2b');
            g.fillStyle = gr;
            g.fillRect(0, 0, c.width, c.height);
            g.drawImage(src, 0, 0);
            const a = document.createElement('a');
            a.download = 'karakterku-3d.png';
            a.href = c.toDataURL('image/png');
            document.body.appendChild(a);
            a.click();
            a.remove();
          },
        };

        // Render frame awal seketika sebelum membuka tabir loading
        stepFrame();
        setLoading(false);

        return () => {
          disposed = true;
          engineRef.current = null;
          if (timerId !== null) clearTimeout(timerId);
          if (rafId) cancelAnimationFrame(rafId);
          if (ro) ro.disconnect();
          else window.removeEventListener('resize', resize);
          renderer.domElement.removeEventListener('pointerdown', onPointerDown);
          renderer.domElement.removeEventListener('pointerup', onPointerUp);
          controls.dispose();
          for (const slot of Object.keys(equipped) as AvatarSlot[]) {
            unequipSlot(slot);
          }
          disposeObj(scene);
          faceTexO.dispose();
          faceTexC.dispose();
          faceTexH.dispose();
          skinMat.dispose();
          shoeMat.dispose();
          soleMat.dispose();
          faceMat.dispose();
          disposeRuntime(rt);
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : 'WebGL tidak tersedia di perangkat ini.';
        setErrorText(message);
        setLoading(false);
        onWebglError?.(message);
      }
    }, [onWebglError]);

    useEffect(() => {
      engineRef.current?.applyState(avatar, preview);
    }, [avatar, preview]);

    useEffect(() => {
      engineRef.current?.setAutoRotate(autoRotate);
    }, [autoRotate]);

    return (
      <div
        ref={stageRef}
        data-testid="avatar-3d-stage"
        aria-label="Panggung karakter 3D interaktif"
        className="relative h-full w-full overflow-hidden select-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 36%, #4b3b9e 0%, #2d2366 38%, #120d2b 82%)',
        }}
      >
        {loading && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#120d2b]/90 text-white">
            <div className="mb-3 h-10 w-10 animate-spin rounded-full border-4 border-white/20 border-t-amber-300" />
            <p className="text-sm font-bold">Menyiapkan Lemari Karakter 3D...</p>
          </div>
        )}
        {errorText && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#120d2b] p-6 text-center text-white">
            <p className="mb-2 text-lg font-extrabold text-amber-300">Panggung 3D Gagal Dimuat</p>
            <p className="max-w-md text-xs text-slate-300">{errorText}</p>
          </div>
        )}
      </div>
    );
  }
);

AvatarStage3D.displayName = 'AvatarStage3D';
