/**
 * "The Architecture of Progress" — Dorsyven signature WebGL scene.
 *
 * A procedurally modelled six-part robotic arm assembles from an exploded
 * view, picks a 96 well microplate from a pedestal, places it on a laboratory
 * deck, retracts, and an 8 channel pipetting head fills the plate while an
 * illustrative molecular structure rises above it.
 *
 * Every state is a pure function of `progress` (0–1) plus small time-based
 * idle motion, so scrolling backwards plays the story in reverse and a single
 * static frame can be rendered for reduced-motion users.
 *
 * No external models, textures or HDRIs: all geometry and lighting are
 * generated here (see docs/ASSET-LICENSES.md).
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type SceneMode = "home" | "industrial" | "lab";
export type Quality = "high" | "low";
export interface SceneController {
  setProgress(p: number): void;
  setPointer(x: number, y: number): void;
  setActive(active: boolean): void;
  setPaused(paused: boolean): void;
  renderOnce(): void;
  resize(): void;
  dispose(): void;
}

// ---------- maths helpers ----------
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Pose = [number, number, number, number]; // j1 yaw, j2 shoulder, j3 elbow, j4 wrist
const PI = Math.PI;
const toolDown = (j2: number, j3: number) => PI - j2 - j3;
const REST: Pose = [0.55, 0.25, 1.05, 0.95];
const PICK: Pose = [2.4, 1.0, 1.2, toolDown(1.0, 1.2)];
const PLACE: Pose = [1.5, 0.9, 1.3, toolDown(0.9, 1.3)];

// Story timeline (progress units)
const T = { assembled: 0.26, reach: 0.38, grip: 0.43, carry: 0.58, release: 0.62, retract: 0.74, labIn: 0.66, fillA: 0.72, fillB: 0.9, molA: 0.78, molB: 1.0 };

function poseAt(p: number): { pose: Pose; grip: number } {
  const lp = (a: Pose, b: Pose, t: number): Pose => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(a[3], b[3], t)];
  if (p < T.assembled) return { pose: REST, grip: 0 };
  if (p < T.reach) return { pose: lp(REST, PICK, ease(smooth(T.assembled, T.reach, p))), grip: 0 };
  if (p < T.grip) return { pose: PICK, grip: smooth(T.reach, T.grip, p) };
  if (p < T.carry) {
    const t = ease(smooth(T.grip, T.carry, p));
    const lift = Math.sin(PI * t);
    const j2 = lerp(PICK[1], PLACE[1], t) - 0.45 * lift;
    const j3 = lerp(PICK[2], PLACE[2], t) - 0.25 * lift;
    return { pose: [lerp(PICK[0], PLACE[0], t), j2, j3, toolDown(j2, j3)], grip: 1 };
  }
  if (p < T.release) return { pose: PLACE, grip: 1 - smooth(T.carry, T.release, p) };
  return { pose: lp(PLACE, REST, ease(smooth(T.release, T.retract, p))), grip: 0 };
}

// ---------- scene factory ----------
const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

/** Built in yielding steps (environment → geometry → async shader compile) so
 *  initialisation never blocks the main thread for long. */
export async function createProgressScene(canvas: HTMLCanvasElement, opts: { mode: SceneMode; quality: Quality; offsetRight?: boolean }): Promise<SceneController> {
  const { mode, quality } = opts;
  const hi = quality === "high";
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: hi, alpha: false, powerPreference: "high-performance" });
  let dprMax = hi ? 1.75 : 1.25;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprMax));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const BG = new THREE.Color("#0a0f1f");
  scene.background = BG;
  scene.fog = new THREE.Fog(BG, 11, 28);
  const pmrem = new THREE.PMREMGenerator(renderer);
  await nextFrame();
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  await nextFrame();
  scene.environment = envTex;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);

  // Lights
  const key = new THREE.DirectionalLight("#eaf2fa", 2.2); key.position.set(5, 9, 6); scene.add(key);
  const rim = new THREE.PointLight("#5cb8ff", 28, 14, 1.6); rim.position.set(-3, 4, -2); scene.add(rim);
  const sci = new THREE.PointLight("#2fe3c6", 0, 7, 1.8); scene.add(sci);
  // Colour roles from the brand: violet (the future) behind, warm (the human side) in front.
  const violet = new THREE.PointLight("#a58bff", 22, 16, 1.6); violet.position.set(4, 5, -5); scene.add(violet);
  const warm = new THREE.PointLight("#ff8f5e", 9, 12, 1.8); warm.position.set(5, 1.2, 5); scene.add(warm);
  scene.add(new THREE.HemisphereLight("#9fb6cc", "#0a0f1f", 0.35));

  // Materials
  const mTitanium = new THREE.MeshPhysicalMaterial({ color: "#c7d0d9", metalness: 1, roughness: 0.3, clearcoat: 0.35, clearcoatRoughness: 0.25 });
  const mGraphite = new THREE.MeshPhysicalMaterial({ color: "#1a2344", metalness: 0.75, roughness: 0.42 });
  const mSteel = new THREE.MeshStandardMaterial({ color: "#2a3866", metalness: 0.6, roughness: 0.5 });
  const mAccent = new THREE.MeshStandardMaterial({ color: "#5cb8ff", emissive: "#5cb8ff", emissiveIntensity: 1.6 });
  const mPlate = new THREE.MeshPhysicalMaterial({ color: "#e6eef3", metalness: 0, roughness: 0.25, transmission: hi ? 0.35 : 0, thickness: 0.2, transparent: true, opacity: 0.95 });
  const mDeck = new THREE.MeshPhysicalMaterial({ color: "#dfe9f0", metalness: 0.1, roughness: 0.18, transparent: true, opacity: 0, clearcoat: 1 });
  const mGantry = new THREE.MeshStandardMaterial({ color: "#a8b5c2", metalness: 0.9, roughness: 0.3, transparent: true, opacity: 0 });
  const mAtom = new THREE.MeshPhysicalMaterial({ color: "#bff3ef", emissive: "#14b89c", emissiveIntensity: 0.45, metalness: 0.1, roughness: 0.15, clearcoat: 1 });
  const mBond = new THREE.MeshStandardMaterial({ color: "#5ff0d8", emissive: "#0f7d6c", emissiveIntensity: 0.5, transparent: true, opacity: 0.8 });

  const disposables: { dispose(): void }[] = [renderer, pmrem, envTex, mTitanium, mGraphite, mSteel, mAccent, mPlate, mDeck, mGantry, mAtom, mBond];
  const geo = <G extends THREE.BufferGeometry>(g: G) => { disposables.push(g); return g; };
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material) => new THREE.Mesh(g, m);

  // ---------- floor: procedural engineering grid ----------
  const gridMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uColor: { value: new THREE.Color("#5b6fa8") }, uOpacity: { value: 1 }, uSci: { value: 0 } },
    vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",
    fragmentShader: `
      varying vec3 vW; uniform vec3 uColor; uniform float uOpacity; uniform float uSci;
      float grid(vec2 p, float s){ vec2 q=p/s; vec2 g=abs(fract(q-0.5)-0.5)/fwidth(q); return 1.0-min(min(g.x,g.y),1.0); }
      void main(){
        float d=length(vW.xz);
        float minor=grid(vW.xz,0.5)*0.22; float major=grid(vW.xz,2.5)*0.55;
        float fade=1.0-smoothstep(3.0,15.0,d);
        vec3 c=mix(uColor, vec3(0.40,0.82,0.77), uSci*smoothstep(4.0,0.0,length(vW.xz-vec2(-0.2,2.9))));
        gl_FragColor=vec4(c, max(minor,major)*fade*uOpacity);
      }`,
  });
  disposables.push(gridMat);
  const floor = mesh(geo(new THREE.PlaneGeometry(40, 40)), gridMat);
  floor.rotation.x = -PI / 2; scene.add(floor);

  // Contact shadow
  const shCanvas = document.createElement("canvas"); shCanvas.width = shCanvas.height = 128;
  const sctx = shCanvas.getContext("2d")!;
  const grad = sctx.createRadialGradient(64, 64, 0, 64, 64, 64); grad.addColorStop(0, "rgba(0,0,0,0.75)"); grad.addColorStop(1, "rgba(0,0,0,0)");
  sctx.fillStyle = grad; sctx.fillRect(0, 0, 128, 128);
  const shTex = new THREE.CanvasTexture(shCanvas); disposables.push(shTex);
  const shMat = new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }); disposables.push(shMat);
  const shadow = mesh(geo(new THREE.PlaneGeometry(3.2, 3.2)), shMat); shadow.rotation.x = -PI / 2; shadow.position.y = 0.002; scene.add(shadow);

  // Workspace envelope + annotations (technical geometry)
  const lineMat = new THREE.LineDashedMaterial({ color: "#5cb8ff", dashSize: 0.12, gapSize: 0.1, transparent: true, opacity: 0.45 }); disposables.push(lineMat);
  const circle = (r: number, seg = 128) => { const pts: THREE.Vector3[] = []; for (let i = 0; i <= seg; i++) { const a = (i / seg) * PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r)); } return geo(new THREE.BufferGeometry().setFromPoints(pts)); };
  const envelope = new THREE.Line(circle(3.35), lineMat); envelope.computeLineDistances(); envelope.position.y = 0.01; scene.add(envelope);
  const ringMat = new THREE.MeshBasicMaterial({ color: "#5cb8ff", transparent: true, opacity: 0.5 }); disposables.push(ringMat);
  const baseRing = mesh(geo(new THREE.RingGeometry(1.12, 1.135, 96)), ringMat); baseRing.rotation.x = -PI / 2; baseRing.position.y = 0.01; scene.add(baseRing);
  const axisLine = new THREE.Line(geo(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 6.5, 0)])), lineMat.clone());
  disposables.push(axisLine.material as THREE.Material); axisLine.computeLineDistances(); scene.add(axisLine);

  // ---------- robot arm ----------
  type Part = { obj: THREE.Object3D; home: THREE.Vector3; off: THREE.Vector3; spin: number };
  const parts: Part[] = [];
  const part = (obj: THREE.Object3D, off: [number, number, number], spin = 0) => { parts.push({ obj, home: obj.position.clone(), off: new THREE.Vector3(...off), spin }); return obj; };

  const arm = new THREE.Group(); scene.add(arm);
  const base = new THREE.Group(); arm.add(base);
  const baseMesh = mesh(geo(new THREE.CylinderGeometry(0.95, 1.02, 0.22, 64)), mGraphite); baseMesh.position.y = 0.11;
  const baseCap = mesh(geo(new THREE.CylinderGeometry(0.78, 0.78, 0.02, 64)), mSteel); baseCap.position.y = 0.23;
  base.add(baseMesh, baseCap);

  const yaw = new THREE.Group(); arm.add(yaw);
  const turret = mesh(geo(new THREE.CylinderGeometry(0.62, 0.7, 0.5, 64)), mTitanium); turret.position.y = 0.47; yaw.add(part(turret, [0, 1.3, 0], 0.6));

  const shoulder = new THREE.Group(); shoulder.position.y = 0.95; yaw.add(shoulder);
  const shoulderHousing = new THREE.Group();
  const sh = mesh(geo(new THREE.CylinderGeometry(0.4, 0.4, 0.82, 48)), mGraphite); sh.rotation.x = PI / 2;
  const shRing = mesh(geo(new THREE.TorusGeometry(0.405, 0.012, 8, 96)), mAccent); shRing.position.z = 0.3;
  const shRing2 = shRing.clone(); shRing2.position.z = -0.3;
  shoulderHousing.add(sh, shRing, shRing2); shoulder.add(part(shoulderHousing, [1.6, 0.8, 0.4], -0.8));

  const upper = mesh(geo(new RoundedBoxGeometry(0.46, 2.0, 0.52, 4, 0.08)), mTitanium); upper.position.y = 1.0; shoulder.add(part(upper, [0.9, 0.7, 1.5], 0.5));
  const elbow = new THREE.Group(); elbow.position.y = 2.0; shoulder.add(elbow);
  const elbowHousing = new THREE.Group();
  const eh = mesh(geo(new THREE.CylinderGeometry(0.3, 0.3, 0.66, 48)), mGraphite); eh.rotation.x = PI / 2;
  const ehRing = mesh(geo(new THREE.TorusGeometry(0.305, 0.01, 8, 96)), mAccent); ehRing.position.z = 0.24;
  elbowHousing.add(eh, ehRing); elbow.add(part(elbowHousing, [1.5, 0.6, -0.5], 0.9));
  const fore = mesh(geo(new THREE.CylinderGeometry(0.16, 0.21, 1.7, 48)), mTitanium); fore.position.y = 0.85; elbow.add(part(fore, [1.3, 1.0, -1.1], -0.6));
  const wrist = new THREE.Group(); wrist.position.y = 1.7; elbow.add(wrist);
  const wristHousing = mesh(geo(new THREE.CylinderGeometry(0.17, 0.17, 0.4, 40)), mGraphite); wristHousing.rotation.x = PI / 2; wrist.add(part(wristHousing, [1.1, 1.6, 0.6], 0.7));
  const tool = new THREE.Group(); wrist.add(part(tool, [0.4, 1.1, 0], 0.4));
  const flange = mesh(geo(new THREE.CylinderGeometry(0.14, 0.14, 0.1, 32)), mSteel); flange.position.y = 0.12;
  const gripBody = mesh(geo(new RoundedBoxGeometry(0.44, 0.12, 0.18, 2, 0.02)), mGraphite); gripBody.position.y = 0.22;
  const fingerG = geo(new THREE.BoxGeometry(0.04, 0.2, 0.14));
  const fingerL = mesh(fingerG, mTitanium); const fingerR = mesh(fingerG, mTitanium);
  fingerL.position.set(-0.2, 0.36, 0); fingerR.position.set(0.2, 0.36, 0);
  const toolLed = mesh(geo(new THREE.BoxGeometry(0.2, 0.012, 0.012)), mAccent); toolLed.position.set(0, 0.22, 0.095);
  tool.add(flange, gripBody, fingerL, fingerR, toolLed);
  part(base, [0, -0.4, 0], 0);

  // Forward kinematics → tool-point world position for a given pose.
  const toolPoint = new THREE.Object3D(); toolPoint.position.set(0, 0.5, 0); wrist.add(toolPoint);
  const applyPose = (q: Pose) => { yaw.rotation.y = q[0]; shoulder.rotation.z = q[1]; elbow.rotation.z = q[2]; wrist.rotation.z = q[3]; };
  const fk = (q: Pose) => { applyPose(q); arm.updateMatrixWorld(true); return toolPoint.getWorldPosition(new THREE.Vector3()); };
  const pickPt = fk(PICK);
  const placePt = fk(PLACE);

  // ---------- pick pedestal ----------
  const PLATE_H = 0.11;
  // Plate nest: a slim column with a machined top plate (light visual mass).
  const pedestalH = pickPt.y - PLATE_H;
  const pedestal = new THREE.Group(); pedestal.position.set(pickPt.x, 0, pickPt.z); pedestal.rotation.y = PICK[0]; scene.add(pedestal);
  const pedFoot = mesh(geo(new THREE.CylinderGeometry(0.34, 0.38, 0.05, 48)), mGraphite); pedFoot.position.y = 0.025;
  const pedCol = mesh(geo(new THREE.CylinderGeometry(0.07, 0.07, pedestalH - 0.09, 24)), mTitanium); pedCol.position.y = (pedestalH - 0.09) / 2 + 0.05;
  const pedTop = mesh(geo(new RoundedBoxGeometry(1.36, 0.04, 0.94, 2, 0.015)), mTitanium); pedTop.position.y = pedestalH - 0.02;
  const pedLed = mesh(geo(new THREE.TorusGeometry(0.075, 0.008, 8, 48)), mAccent); pedLed.rotation.x = PI / 2; pedLed.position.y = pedestalH - 0.12;
  pedestal.add(pedFoot, pedCol, pedTop, pedLed);

  // ---------- microplate (96 well, SBS-like proportions, illustrative) ----------
  const plate = new THREE.Group(); scene.add(plate);
  const plateBody = mesh(geo(new RoundedBoxGeometry(1.28, PLATE_H, 0.86, 2, 0.02)), mPlate); plateBody.position.y = PLATE_H / 2; plate.add(plateBody);
  const wellGeo = geo(new THREE.CylinderGeometry(0.036, 0.036, 0.012, 16));
  const wellMat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.4 }); disposables.push(wellMat);
  const wells = new THREE.InstancedMesh(wellGeo, wellMat, 96); plate.add(wells);
  const m4 = new THREE.Matrix4();
  for (let c = 0; c < 12; c++) for (let r = 0; r < 8; r++) {
    m4.makeTranslation(-0.495 + c * 0.09, PLATE_H + 0.001, -0.315 + r * 0.09);
    wells.setMatrixAt(c * 8 + r, m4);
  }
  const wellEmpty = new THREE.Color("#2c3a63"), wellFull = new THREE.Color("#2fe3c6"), tmpC = new THREE.Color();

  // Carried object variant for the industrial page: a machined billet.
  const billet = mesh(geo(new RoundedBoxGeometry(0.5, 0.3, 0.5, 2, 0.03)), mTitanium); billet.position.y = 0.15;
  if (mode === "industrial") { plateBody.visible = false; wells.visible = false; plate.add(billet); }

  // ---------- laboratory deck + gantry + 8 channel head ----------
  const lab = new THREE.Group(); lab.position.set(placePt.x, 0, placePt.z); lab.rotation.y = PLACE[0]; scene.add(lab);
  const deckTop = placePt.y - PLATE_H;
  const deck = mesh(geo(new RoundedBoxGeometry(2.4, 0.08, 1.7, 3, 0.03)), mDeck); deck.position.y = deckTop - 0.04; lab.add(deck);
  const legG = geo(new THREE.BoxGeometry(0.06, deckTop - 0.08, 0.06));
  for (const [x, z] of [[-1.1, -0.75], [1.1, -0.75], [-1.1, 0.75], [1.1, 0.75]]) { const l = mesh(legG, mGantry); l.position.set(x, (deckTop - 0.08) / 2, z); lab.add(l); }
  const gantry = new THREE.Group(); lab.add(gantry);
  const postG = geo(new THREE.BoxGeometry(0.08, 0.9, 0.08));
  const postA = mesh(postG, mGantry); postA.position.set(-0.78, deckTop + 0.45, 0); const postB = postA.clone(); postB.position.x = 0.78;
  const beam = mesh(geo(new THREE.BoxGeometry(1.64, 0.1, 0.12)), mGantry); beam.position.set(0, deckTop + 0.9, 0);
  gantry.add(postA, postB, beam);
  const head = new THREE.Group(); head.position.y = deckTop + 0.68; gantry.add(head);
  const headBody = mesh(geo(new RoundedBoxGeometry(0.82, 0.26, 0.16, 2, 0.02)), mGantry); head.add(headBody);
  const tipG = geo(new THREE.CylinderGeometry(0.008, 0.014, 0.2, 8));
  for (let r = 0; r < 8; r++) { const t = mesh(tipG, mBond); t.position.set(-0.315 + r * 0.09, -0.23, 0); head.add(t); }
  gantry.rotation.y = PI / 2; // beam spans the 8 rows; it travels along the 12 columns

  // ---------- molecular structure (illustrative double helix) ----------
  const molecule = new THREE.Group(); lab.add(molecule);
  molecule.position.y = deckTop + PLATE_H + 0.18;
  const N = hi ? 26 : 18; const HEIGHT = 1.9, RADIUS = 0.34;
  const atomG = geo(new THREE.SphereGeometry(1, hi ? 20 : 12, hi ? 14 : 8));
  const atoms = new THREE.InstancedMesh(atomG, mAtom, N * 2);
  const bondG = geo(new THREE.CylinderGeometry(0.012, 0.012, 1, 6));
  const bonds = new THREE.InstancedMesh(bondG, mBond, N * 2);
  molecule.add(atoms, bonds);
  atoms.frustumCulled = bonds.frustumCulled = wells.frustumCulled = false;
  const atomPos: THREE.Vector3[] = [];
  for (let i = 0; i < N; i++) for (let s = 0; s < 2; s++) {
    const a = (i / N) * PI * 3.2 + s * PI;
    atomPos.push(new THREE.Vector3(Math.cos(a) * RADIUS, (i / (N - 1)) * HEIGHT, Math.sin(a) * RADIUS));
  }
  const up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), sc = new THREE.Vector3(), mid = new THREE.Vector3(), dir = new THREE.Vector3();
  const setBond = (idx: number, a: THREE.Vector3, b: THREE.Vector3, k: number) => {
    dir.subVectors(b, a); const len = dir.length(); mid.addVectors(a, b).multiplyScalar(0.5);
    q.setFromUnitVectors(up, dir.normalize()); sc.set(k, len * k, k); m4.compose(mid, q, sc); bonds.setMatrixAt(idx, m4);
  };

  // ---------- particles ----------
  const PCOUNT = hi ? 700 : 220;
  const pGeo = geo(new THREE.BufferGeometry());
  const pArr = new Float32Array(PCOUNT * 3); const pSpeed = new Float32Array(PCOUNT);
  for (let i = 0; i < PCOUNT; i++) { pArr[i * 3] = (Math.random() - 0.5) * 18; pArr[i * 3 + 1] = Math.random() * 7; pArr[i * 3 + 2] = (Math.random() - 0.5) * 18; pSpeed[i] = 0.04 + Math.random() * 0.12; }
  pGeo.setAttribute("position", new THREE.BufferAttribute(pArr, 3));
  const pMat = new THREE.PointsMaterial({ color: "#a8b5c2", size: hi ? 0.022 : 0.03, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }); disposables.push(pMat);
  scene.add(new THREE.Points(pGeo, pMat));

  // ---------- camera path ----------
  const D = new THREE.Vector3(placePt.x, deckTop, placePt.z);
  const keys: { p: number; pos: THREE.Vector3; tgt: THREE.Vector3 }[] = [
    { p: 0.0, pos: new THREE.Vector3(9.8, 5.4, 11.9), tgt: new THREE.Vector3(0, 2.1, 0) },
    { p: T.assembled, pos: new THREE.Vector3(6.6, 3.7, 7.8), tgt: new THREE.Vector3(0.2, 1.9, 0.2) },
    { p: 0.5, pos: new THREE.Vector3(9.2, 4.4, 7.4), tgt: new THREE.Vector3(0.6, 1.5, 1.0) },
    { p: 0.7, pos: new THREE.Vector3(D.x + 6.2, 3.8, D.z + 6.4), tgt: new THREE.Vector3(D.x - 0.6, 1.3, D.z - 0.8) },
    { p: 1.0, pos: new THREE.Vector3(D.x + 4.6, 3.1, D.z + 4.9), tgt: new THREE.Vector3(D.x - 0.3, 1.5, D.z - 0.2) },
  ];
  const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3();
  const cameraAt = (p: number) => {
    let i = 0; while (i < keys.length - 2 && p > keys[i + 1].p) i++;
    const a = keys[i], b = keys[i + 1]; const t = ease(clamp01((p - a.p) / (b.p - a.p)));
    camPos.lerpVectors(a.pos, b.pos, t); camTgt.lerpVectors(a.tgt, b.tgt, t);
  };

  // ---------- state ----------
  let progress = mode === "lab" ? 0.95 : mode === "industrial" ? 0.5 : 0;
  let targetProgress = progress;
  const pointer = new THREE.Vector2(), pointerS = new THREE.Vector2();
  let active = true, paused = false, raf = 0, last = performance.now(), time = 0;
  let slowFrames = 0, frames = 0;
  const gripWorld = new THREE.Vector3();

  function update(dt: number) {
    if (!paused) time += dt;
    // Pages without scroll story loop their segment (ping-pong) over time.
    if (mode === "industrial" && !paused) { const c = (time * 0.07) % 2; targetProgress = lerp(T.assembled, T.retract, ease(c < 1 ? c : 2 - c)); }
    if (mode === "lab" && !paused) { const c = (time * 0.05) % 2; targetProgress = lerp(0.8, 1.0, c < 1 ? c : 2 - c); }
    progress += (targetProgress - progress) * Math.min(1, dt * 6);
    const p = progress;

    // Exploded → assembled
    const asm = ease(smooth(0.02, T.assembled, p));
    for (const pt of parts) {
      pt.obj.position.copy(pt.home).addScaledVector(pt.off, 1 - asm);
      pt.obj.rotation.y = pt.spin * (1 - asm);
    }
    (axisLine.material as THREE.LineDashedMaterial).opacity = 0.5 * (1 - asm);

    // Kinematics
    const { pose, grip } = poseAt(p);
    const idle = paused ? 0 : Math.sin(time * 0.8) * 0.015;
    applyPose([pose[0] + idle, pose[1], pose[2] + idle * 0.6, pose[3]]);
    const open = 0.2 - 0.07 * grip; fingerL.position.x = -open; fingerR.position.x = open;
    arm.updateMatrixWorld(true);
    toolPoint.getWorldPosition(gripWorld);

    // Plate / billet transport
    if (p < T.grip) { plate.position.set(pickPt.x, pickPt.y - PLATE_H, pickPt.z); plate.rotation.y = PICK[0]; }
    else if (p < T.carry + 0.0001) { plate.position.set(gripWorld.x, gripWorld.y - PLATE_H, gripWorld.z); plate.rotation.y = yaw.rotation.y; }
    else { plate.position.set(placePt.x, placePt.y - PLATE_H, placePt.z); plate.rotation.y = PLACE[0]; }

    // Laboratory environment
    const labK = mode === "industrial" ? 0 : smooth(T.labIn - 0.06, T.labIn + 0.06, p);
    mDeck.opacity = labK * 0.55; mGantry.opacity = labK;
    deck.visible = gantry.visible = labK > 0.01;
    lab.children.forEach((c) => { if (c !== molecule) c.visible = labK > 0.01; });
    gridMat.uniforms.uSci.value = labK;
    sci.intensity = labK * 9; sci.position.set(D.x, D.y + 1.6, D.z);
    pMat.color.lerpColors(new THREE.Color("#a8b5c2"), new THREE.Color("#5ff0d8"), labK);

    // 8 channel head sweeps 12 columns
    const fill = smooth(T.fillA, T.fillB, p);
    const col = Math.min(11, fill * 12);
    head.position.y = deckTop + 0.68 - Math.cos(col * PI) ** 2 * 0.05; // dip as it reaches each column
    gantry.position.x = -0.495 + col * 0.09; // beam tracks the current plate column
    if (mode !== "industrial") {
      for (let c = 0; c < 12; c++) {
        const k = clamp01(fill * 12 - c);
        tmpC.lerpColors(wellEmpty, wellFull, k);
        for (let r = 0; r < 8; r++) wells.setColorAt(c * 8 + r, tmpC);
      }
      if (wells.instanceColor) wells.instanceColor.needsUpdate = true;
    }

    // Molecule growth
    const grow = mode === "industrial" ? 0 : smooth(T.molA, T.molB, p);
    molecule.visible = grow > 0.001;
    molecule.rotation.y = time * 0.25 + p * 2;
    if (molecule.visible) {
      const nVis = grow * N;
      for (let i = 0; i < N; i++) {
        const k = ease(clamp01(nVis - i));
        for (let s = 0; s < 2; s++) {
          const idx = i * 2 + s; const r = 0.05 * k;
          m4.compose(atomPos[idx], q.identity(), sc.set(r, r, r)); atoms.setMatrixAt(idx, m4);
        }
        setBond(i * 2, atomPos[i * 2], atomPos[i * 2 + 1], k);
        const j = Math.min(N - 1, i + 1);
        setBond(i * 2 + 1, atomPos[i * 2], atomPos[j * 2], j === i ? 0 : ease(clamp01(nVis - j)));
      }
      atoms.instanceMatrix.needsUpdate = true; bonds.instanceMatrix.needsUpdate = true;
    }
    mAtom.emissiveIntensity = 0.35 + 0.15 * Math.sin(time * 1.4);

    // Particles drift
    if (!paused) {
      for (let i = 0; i < PCOUNT; i++) { let y = pArr[i * 3 + 1] + pSpeed[i] * dt; if (y > 7) y -= 7; pArr[i * 3 + 1] = y; }
      (pGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    // Pointer-responsive lighting + camera parallax
    pointerS.lerp(pointer, Math.min(1, dt * 3));
    rim.position.set(-3 + pointerS.x * 5, 4 + pointerS.y * 2, -2 + pointerS.x * 1.5);
    cameraAt(p);
    camera.position.copy(camPos).add(new THREE.Vector3(pointerS.x * 0.35, pointerS.y * 0.2, 0));
    camera.lookAt(camTgt);
    envelope.rotation.y = time * 0.03;
  }

  function frame(now: number) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    update(dt);
    renderer.render(scene, camera);
    // Adaptive quality: if the first ~90 frames are slow, drop resolution.
    if (frames < 90) { frames++; if (dt > 0.028) slowFrames++; if (frames === 90 && slowFrames > 45 && dprMax > 1) { dprMax = 1; renderer.setPixelRatio(1); resize(); } }
    if (active) raf = requestAnimationFrame(frame);
  }

  function resize() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 44 : 32;
    // On wide layouts shift the subject right so headline copy stays clear.
    if (opts.offsetRight !== false && w / h > 1.25) camera.setViewOffset(w, h, -w * 0.2, 0, w, h);
    else if (w / h <= 0.8) camera.setViewOffset(w, h, 0, h * 0.3, w, h); // portrait: lift subject above the copy
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }

  resize();
  update(0);
  await nextFrame();
  // Compiles shader programs in parallel where KHR_parallel_shader_compile is available.
  await renderer.compileAsync(scene, camera);
  renderer.render(scene, camera);
  raf = requestAnimationFrame(frame);

  return {
    setProgress(p) { targetProgress = clamp01(p); },
    setPointer(x, y) { pointer.set(x, y); },
    setActive(a) {
      if (a === active) return; active = a;
      if (a && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      if (!a && raf) { cancelAnimationFrame(raf); raf = 0; }
    },
    setPaused(v) { paused = v; },
    renderOnce() { progress = targetProgress; update(0); renderer.render(scene, camera); },
    resize,
    dispose() {
      cancelAnimationFrame(raf); active = false;
      atoms.dispose(); bonds.dispose(); wells.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.forceContextLoss?.();
    },
  };
}
