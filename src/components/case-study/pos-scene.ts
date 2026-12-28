import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Escena 3D del posnet. `t` va de 0 a 4: cada unidad es un paso (Cargá, Acercá, Confirmá, Cobrá). */
export type PosScene = {
  render: (t: number) => void;
  resize: (width: number, height: number, shiftX: number, shiftY: number) => void;
  dispose: () => void;
};

const BASE = "/images/postsmart/3d/";
const FILES = ["inicio", "carga", "acercar", "confirmar", "aprobado", "vieja-monto", "vieja-tarjeta", "tarjeta", "ticket", "nfc"] as const;
type FileName = (typeof FILES)[number];

const SCREEN_W = 0.86;
const SCREEN_H = SCREEN_W * (1334 / 600);
const SCREEN_Y = -0.1;
const SCREEN_Z = 0.352;
const PX = SCREEN_W / 600;
const TICKET_W = 0.8;
const TICKET_L = TICKET_W * (760 / 512);
const TICKET_SEG = 28;

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
/** Avance suave de 0 a 1 mientras t va de a a b. */
const ease = (t: number, a: number, b: number) => { const x = clamp((t - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

function roundedShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** Bloque de bordes redondeados. `bevel` suaviza las aristas. */
function block(w: number, h: number, depth: number, r: number, bevel: number) {
  const g = new THREE.ExtrudeGeometry(roundedShape(w - bevel * 2, h - bevel * 2, Math.max(r - bevel, 0.001)), {
    depth: Math.max(depth - bevel * 2, 0.0001), bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 6, curveSegments: 14,
  });
  g.translate(0, 0, bevel);
  return g;
}

/** Placa fina con una imagen al frente. `crop` = [y inicial, y final] en px de una pantalla de 600 × 1334. */
function plate(map: THREE.Texture, w: number, h: number, r: number, depth: number, crop?: [number, number, number, number]) {
  const g = block(w, h, depth, r, 0);
  const pos = g.attributes.position, uv = g.attributes.uv;
  const [x0, x1, y0, y1] = crop ?? [0, 600, 0, 1334];
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) / w + 0.5, v = pos.getY(i) / h + 0.5;
    uv.setXY(i, mix(x0 / 600, x1 / 600, u), mix(1 - y1 / 1334, 1 - y0 / 1334, v));
  }
  const face = new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false });
  const side = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, transparent: true });
  const mesh = new THREE.Mesh(g, [face, side]);
  mesh.castShadow = true;
  return { mesh, fade: (o: number) => { face.opacity = o; side.opacity = o; mesh.visible = o > 0.01; mesh.castShadow = o > 0.6; } };
}

export async function createPosScene(canvas: HTMLCanvasElement, options: { accent: string; accentLight: string; dark: string; compact: boolean }): Promise<PosScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, options.compact ? 1.75 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;

  const loader = new THREE.TextureLoader();
  let loaded: THREE.Texture[];
  try {
    loaded = await Promise.all(FILES.map((f) => loader.loadAsync(`${BASE}${f}.webp`)));
  } catch (error) { renderer.dispose(); throw error; }
  const tex = Object.fromEntries(FILES.map((f, i) => {
    loaded[i].colorSpace = THREE.SRGBColorSpace;
    loaded[i].anisotropy = renderer.capabilities.getMaxAnisotropy();
    return [f, loaded[i]];
  })) as Record<FileName, THREE.Texture>;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.3;

  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(-2.6, 3, 6);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(options.compact ? 1024 : 2048);
  key.shadow.radius = 9;
  key.shadow.blurSamples = 16;
  key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, near: 1, far: 14 });
  scene.add(key);
  const rim = new THREE.DirectionalLight(new THREE.Color(options.accentLight), 1.6);
  rim.position.set(4, 2, 1.5);
  scene.add(rim);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.5 }));
  floor.receiveShadow = true;
  scene.add(floor);

  // Posnet
  const world = new THREE.Group();
  scene.add(world);
  const accent = new THREE.Color(options.accent);
  const plastic = new THREE.MeshPhysicalMaterial({ color: accent, roughness: 0.62, specularIntensity: 0.45, clearcoat: 0.08, clearcoatRoughness: 0.6 });
  const glass = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(options.dark), roughness: 0.38, specularIntensity: 0.35, envMapIntensity: 0.35 });
  const matte = new THREE.MeshStandardMaterial({ color: new THREE.Color(options.dark), roughness: 0.8 });
  const add = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, shadow = true) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(x, y, z); mesh.castShadow = shadow; mesh.receiveShadow = shadow;
    world.add(mesh);
    return mesh;
  };
  add(block(1.2, 3, 0.34, 0.2, 0.07), plastic, 0, -0.06, 0);
  add(block(1.24, 0.6, 0.6, 0.17, 0.09), plastic, 0, 1.19, 0);
  add(block(0.1, 1.15, 0.22, 0.05, 0.03), plastic, 0.61, 0.1, 0.05);
  add(block(1.06, 2.32, 0.02, 0.12, 0.006), glass, 0, -0.27, 0.33, false);
  add(block(0.92, 0.07, 0.03, 0.03, 0.005), matte, 0, 1.36, 0.585, false);
  for (const x of [-0.31, 0, 0.31]) add(block(0.25, 0.15, 0.06, 0.045, 0.018), plastic, x, -1.25, 0.34);

  const nfc = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshBasicMaterial({ map: tex.nfc, transparent: true, toneMapped: false }));
  nfc.position.set(0, 1.12, 0.603);
  world.add(nfc);

  const screens = (["inicio", "carga", "acercar", "confirmar", "aprobado"] as const).map((name, i) => {
    const p = plate(tex[name], SCREEN_W, SCREEN_H, 0.045, 0.0005);
    p.mesh.position.set(0, SCREEN_Y, SCREEN_Z + i * 0.0012);
    p.mesh.renderOrder = i;
    world.add(p.mesh);
    return p;
  });

  // Paso 1: los tres datos que antes estaban separados
  const fields = ([[24, 576, 146, 330], [24, 576, 378, 606], [24, 576, 660, 1062]] as [number, number, number, number][]).map((crop, i) => {
    const [x0, x1, y0, y1] = crop;
    const p = plate(tex.carga, (x1 - x0) * PX, (y1 - y0) * PX, 0.045, 0.014, crop);
    const home = new THREE.Vector3(0, SCREEN_Y + SCREEN_H / 2 - ((y0 + y1) / 2) * PX, SCREEN_Z + 0.008);
    p.mesh.renderOrder = 8 + i;
    world.add(p.mesh);
    return { ...p, home };
  });

  // Paso 2: tarjeta y ondas del lector
  const card = plate(tex.tarjeta, 1.12, 0.706, 0.06, 0.018);
  world.add(card.mesh);
  const rings = [0, 1, 2].map(() => {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.965, 1, 72), new THREE.MeshBasicMaterial({ color: new THREE.Color(options.accentLight), transparent: true, depthWrite: false, toneMapped: false }));
    m.position.set(0, 1.12, 0.62);
    world.add(m);
    return m;
  });

  // Paso 3: las dos confirmaciones de antes
  const olds = (["vieja-monto", "vieja-tarjeta"] as const).map((name, i) => {
    const p = plate(tex[name], 0.96, 0.96 * [583, 462][i] / 600, 0.07, 0.016);
    p.mesh.renderOrder = 12 + i;
    world.add(p.mesh);
    return p;
  });

  // Paso 4: ticket que sale del cabezal
  const ticketGeo = new THREE.PlaneGeometry(1, 1, 1, TICKET_SEG);
  const ticket = new THREE.Mesh(ticketGeo, new THREE.MeshStandardMaterial({ map: tex.ticket, side: THREE.DoubleSide, roughness: 0.85, emissive: 0xffffff, emissiveMap: tex.ticket, emissiveIntensity: 0.22 }));
  ticket.castShadow = true;
  world.add(ticket);
  const layTicket = (k: number) => {
    const L = TICKET_L * k;
    ticket.visible = k > 0.01;
    const pos = ticketGeo.attributes.position, uv = ticketGeo.attributes.uv;
    for (let row = 0; row <= TICKET_SEG; row++) {
      const f = 1 - row / TICKET_SEG; // 1 = punta del ticket
      const s = L * f;
      const angle = 0.95 - 0.62 * (s / TICKET_L); // sale hacia arriba y se recuesta
      const y = 1.36 + s * Math.cos(angle * 0.8), z = 0.6 + s * Math.sin(angle * 0.8);
      for (let c = 0; c < 2; c++) {
        const i = row * 2 + c;
        pos.setXYZ(i, (c - 0.5) * TICKET_W, y, z);
        uv.setXY(i, c, 1 - k + k * f);
      }
    }
    pos.needsUpdate = true; uv.needsUpdate = true;
    ticketGeo.computeVertexNormals();
    ticketGeo.computeBoundingSphere();
  };

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  let fit = 1;
  // Encuadre por paso: giro del posnet, inclinación de cámara, punto de mira y distancia
  const shots = [
    { spin: -0.42, tilt: 0.62, x: 0.1, y: 0, dist: 9.6 },
    { spin: -0.2, tilt: 0.78, x: 0.2, y: 0.42, dist: 8.6 },
    { spin: 0, tilt: 0.42, x: 0, y: -0.05, dist: 9.2 },
    { spin: 0.3, tilt: 0.6, x: -0.1, y: 0.62, dist: 10.6 },
  ];

  const render = (t: number) => {
    const shot = { ...shots[0] };
    for (let i = 1; i < shots.length; i++) {
      const k = ease(t, i - 0.2, i + 0.3);
      (Object.keys(shot) as (keyof typeof shot)[]).forEach((p) => { shot[p] = mix(shot[p], shots[i][p], k); });
    }
    world.rotation.z = shot.spin + (t - Math.floor(t) - 0.5) * 0.05;
    world.position.z = 0.16;
    const d = shot.dist * fit;
    camera.position.set(shot.x, shot.y - Math.sin(shot.tilt) * d, Math.cos(shot.tilt) * d);
    camera.lookAt(shot.x, shot.y, 0.3);

    screens[1].fade(ease(t, 0.62, 0.78));
    screens[2].fade(ease(t, 0.98, 1.14));
    screens[3].fade(ease(t, 2.66, 2.8));
    screens[4].fade(ease(t, 3.02, 3.16));

    fields.forEach((f, i) => {
      const enter = ease(t, 0.02 + i * 0.07, 0.3 + i * 0.07), land = ease(t, 0.48 + i * 0.05, 0.74 + i * 0.05);
      const side = i === 1 ? -1 : 1;
      f.mesh.position.set(
        mix(mix(side * 2.2, side * 0.42, enter), f.home.x, land),
        mix(f.home.y + (1 - i) * 0.16, f.home.y, land),
        mix(mix(1.5, 0.95, enter), f.home.z, land),
      );
      f.mesh.rotation.set(0, mix(side * 0.5, 0, Math.max(enter * 0.7, land)), 0);
      f.mesh.scale.setScalar(mix(1.22, 1, land));
      f.fade(ease(t, 0.02 + i * 0.07, 0.14 + i * 0.07) * (1 - ease(t, 0.86, 0.95)));
    });

    const near = ease(t, 1.12, 1.52), away = ease(t, 1.96, 2.22);
    card.mesh.position.set(mix(mix(2.6, 0.3, near), 2.8, away), mix(mix(0.2, 1.02, near), 1.6, away), mix(mix(1.9, 0.98, near), 1.9, away));
    card.mesh.rotation.set(0.12, mix(-0.7, -0.14, near), mix(0.9, 0.16, near) - away * 0.5);
    card.fade(ease(t, 1.08, 1.2) * (1 - ease(t, 2.08, 2.2)));
    rings.forEach((r, i) => {
      const p = (t - 1.48) * 2.4 - i * 0.28;
      const on = p > 0 && p < 1 && t < 2.1;
      r.visible = on;
      if (on) { r.scale.setScalar(mix(0.3, 1.25, p)); (r.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.9; }
    });

    olds.forEach((o, i) => {
      const side = i ? 1 : -1;
      const enter = ease(t, 2.04 + i * 0.07, 2.34 + i * 0.07), join = ease(t, 2.54, 2.78);
      o.mesh.position.set(mix(mix(side * 0.95, side * 0.66, enter), 0, join), mix(mix(-1.7, side * -0.2, enter), SCREEN_Y, join), mix(0.95 + i * 0.16, SCREEN_Z + 0.03 + i * 0.02, join));
      o.mesh.rotation.set(0, mix(side * -0.5, 0, Math.max(enter * 0.72, join)), mix(side * -0.07, 0, join));
      o.mesh.scale.setScalar(mix(1, SCREEN_W / 0.96, join));
      o.fade(ease(t, 2.04 + i * 0.07, 2.16 + i * 0.07) * (1 - ease(t, 2.7, 2.82)));
    });

    layTicket(ease(t, 3.16, 3.72));
    renderer.render(scene, camera);
  };

  return {
    render,
    resize(width, height, shiftX, shiftY) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.setViewOffset(width, height, -shiftX * width, -shiftY * height, width, height);
      // Que el posnet entre también en pantallas angostas
      const room = Math.min((width * (1 - Math.abs(shiftX) * 1.3)) / 640, (height * (1 - Math.abs(shiftY) * 1.6)) / 640);
      fit = Math.max(height / 640 / room, 1);
      camera.updateProjectionMatrix();
    },
    dispose() {
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.geometry.dispose();
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: THREE.Material) => m.dispose());
      });
      Object.values(tex).forEach((x) => x.dispose());
      env.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
}
