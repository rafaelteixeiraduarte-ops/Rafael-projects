import * as THREE from "three";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import fonteJson from "three/examples/fonts/helvetiker_bold.typeface.json";
import { random } from "remotion";
import { T } from "./tempo";

// Mundo 3D do vídeo. O caminhão fica parado na origem, virado para -z, e o cenário corre.
// atualizar(frame) é uma função pura do quadro: mesma entrada, mesma imagem.

const LARANJA = 0xee6a12;
const { sin, cos, PI, abs, floor, max, min, pow } = Math;
const lim = (x: number, a = 0, b = 1) => max(a, min(b, x));
const suave = (f: number, a: number, b: number) => {
  const x = lim((f - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const sai = (f: number, a: number, b: number) => 1 - pow(1 - lim((f - a) / (b - a)), 3);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// Distância percorrida (m): arranca na partida e segue a ~32 m/s até a meia-noite
const VEL = 1.05;
export const distancia = (f: number) => {
  const x = f - T.partida;
  if (x <= 0) return 0;
  const arr = 24;
  const g = x < arr ? (x * x) / (2 * arr) : x - arr / 2;
  return VEL * (f >= T.meiaNoite ? T.meiaNoite - T.partida - arr / 2 : g);
};

const tela2d = (w: number, h: number, pinta: (c: CanvasRenderingContext2D) => void) => {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  pinta(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

export const criarMundo = async (canvas: HTMLCanvasElement, largura: number, altura: number, logoUrl: string) => {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(largura, altura, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const cena = new THREE.Scene();
  cena.fog = new THREE.Fog(0x0b0d16, 60, 420);
  const pmrem = new THREE.PMREMGenerator(renderer);
  cena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  cena.environmentIntensity = 0.3;
  const cam = new THREE.PerspectiveCamera(50, largura / altura, 0.1, 1500);

  const logo = await new THREE.TextureLoader().loadAsync(logoUrl);
  logo.colorSpace = THREE.SRGBColorSpace;
  logo.anisotropy = 8;

  const std = (color: number, o: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05, ...o });
  const luz = (color: number, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) });
  const caixa = (w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0, r = 0) => {
    const g = r ? new RoundedBoxGeometry(w, h, d, 4, r) : new THREE.BoxGeometry(w, h, d);
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    return o;
  };
  const halo = tela2d(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,.45)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const brilho = (color: number, tam: number, op = 1) => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: halo, color, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
    );
    s.scale.setScalar(tam);
    return s;
  };

  // ---------- Céu ----------
  const ceuMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: { festa: { value: 0 } },
    vertexShader: "varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec3 p;uniform float festa;void main(){float h=clamp(p.y,0.,1.);
      vec3 topo=vec3(.004,.007,.022),meio=vec3(.018,.024,.07),hz=mix(vec3(.13,.05,.028),vec3(.34,.12,.04),festa);
      vec3 c=mix(hz,meio,smoothstep(0.,.22,h));c=mix(c,topo,smoothstep(.2,.8,h));gl_FragColor=vec4(c,1.);}`,
  });
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 24), ceuMat);
  cena.add(ceu);
  const est = new Float32Array(900 * 3);
  for (let i = 0; i < 900; i++) {
    const a = random(`ea${i}`) * PI * 2;
    const e = 0.08 + random(`ee${i}`) * 1.3;
    est.set([cos(a) * cos(e) * 800, sin(e) * 800, sin(a) * cos(e) * 800], i * 3);
  }
  const estG = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(est, 3));
  const estrelas = new THREE.Points(estG, new THREE.PointsMaterial({ color: 0xbfcaff, size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0.75, fog: false }));
  cena.add(estrelas);

  // ---------- Luzes ----------
  const lua = new THREE.DirectionalLight(0x8fa6ff, 1.3);
  lua.position.set(-30, 40, 30);
  const rim = new THREE.DirectionalLight(0xffa765, 1);
  rim.position.set(20, 14, -30);
  const amb = new THREE.HemisphereLight(0x5566aa, 0x1a120c, 0.7);
  cena.add(lua, rim, amb);

  // ---------- Caminhão ----------
  const caminhao = new THREE.Group();
  cena.add(caminhao);
  const branco = std(0xf6f6f6, { roughness: 0.32 });
  const grafite = std(0x23262b, { roughness: 0.5, metalness: 0.4 });
  const laranja = std(LARANJA, { roughness: 0.4 });
  const vidro = std(0x0a1018, { roughness: 0.06, metalness: 0.9 });
  const preto = std(0x0c0c0e, { roughness: 0.85 });
  const BY = 0.95, BH = 2.6, BZ0 = -2.05, BZ1 = 3.25, BC = (BZ0 + BZ1) / 2, BL = BZ1 - BZ0;
  const interno = std(0xd9cfc4, { roughness: 0.8, side: THREE.DoubleSide });
  caminhao.add(
    caixa(2.4, 0.08, BL, interno, 0, BY, BC),
    caixa(2.44, 0.08, BL, branco, 0, BY + BH, BC),
    caixa(0.06, BH, BL, branco, -1.19, BY + BH / 2, BC),
    caixa(0.06, BH, BL, branco, 1.19, BY + BH / 2, BC),
    caixa(2.4, BH, 0.06, interno, 0, BY + BH / 2, BZ0),
    // cantoneiras e faixas
    caixa(2.48, 0.12, 0.1, grafite, 0, BY + BH, BZ1),
    caixa(2.48, 0.16, BL + 0.02, grafite, 0, BY - 0.06, BC),
    caixa(2.47, 0.13, BL + 0.01, laranja, 0, BY + 0.22, BC),
    caixa(0.9, 0.24, 7, preto, 0, 0.7, -0.4),
  );
  // a faixa atravessa o baú por fora: abre o vão de trás
  const logoMat = std(0xffffff, { map: logo, roughness: 0.32 });
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(4.1, 2.066), logoMat);
    p.position.set(s * 1.226, BY + BH / 2 + 0.14, BC);
    p.rotation.y = (s * PI) / 2;
    caminhao.add(p);
  }
  // cabine
  const perfil = new THREE.Shape();
  perfil.moveTo(-2.2, 0.62);
  perfil.lineTo(-4.1, 0.62);
  perfil.lineTo(-4.18, 1.55);
  perfil.lineTo(-3.72, 2.78);
  perfil.quadraticCurveTo(-3.6, 2.95, -3.3, 2.96);
  perfil.lineTo(-2.2, 2.96);
  const cabG = new THREE.ExtrudeGeometry(perfil, { depth: 2.04, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 4 });
  cabG.translate(0, 0, -1.02);
  cabG.rotateY(-PI / 2);
  caminhao.add(new THREE.Mesh(cabG, branco));
  const paraB = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.12), vidro);
  paraB.position.set(0, 2.17, -4.045);
  paraB.rotation.set(-Math.atan2(0.46, 1.23), PI, 0, "YXZ");
  caminhao.add(paraB);
  for (const s of [-1, 1]) {
    const jan = new THREE.Shape();
    jan.moveTo(-2.55, 1.68);
    jan.lineTo(-3.95, 1.68);
    jan.lineTo(-3.58, 2.66);
    jan.lineTo(-2.55, 2.66);
    const g = new THREE.ShapeGeometry(jan);
    g.rotateY(-PI / 2);
    const m = new THREE.Mesh(g, std(0x0a1018, { roughness: 0.06, metalness: 0.9, side: THREE.DoubleSide }));
    m.position.x = s * 1.1;
    caminhao.add(m);
    caminhao.add(caixa(0.1, 0.5, 0.24, grafite, s * 1.33, 2.15, -4.02, 0.04));
    caminhao.add(caixa(0.03, 0.12, 1.7, laranja, s * 1.095, 1.17, -3.15));
  }
  caminhao.add(caixa(2.24, 0.34, 0.24, grafite, 0, 0.66, -4.16, 0.06), caixa(1.1, 0.1, 0.06, preto, 0, 0.98, -4.2));
  const logoF = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.433), logoMat);
  logoF.position.set(0, 1.33, -4.245);
  logoF.rotation.set(0, PI, 0);
  caminhao.add(logoF);
  // rodas
  const rodas: THREE.Group[] = [];
  for (const z of [-3.1, 1.6]) for (const s of [-1, 1]) {
    const r = new THREE.Group();
    const pneu = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.36, 36), preto);
    pneu.rotation.z = PI / 2;
    const aro = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.38, 24), std(0xb9bec6, { metalness: 0.8, roughness: 0.3 }));
    aro.rotation.z = PI / 2;
    r.add(pneu, aro);
    for (let k = 0; k < 6; k++) {
      const f = caixa(0.4, 0.09, 0.09, preto, 0, cos((k * PI) / 3) * 0.18, sin((k * PI) / 3) * 0.18);
      r.add(f);
    }
    r.position.set(s * 0.98, 0.5, z);
    rodas.push(r);
    caminhao.add(r);
  }
  const sombra = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 11),
    new THREE.MeshBasicMaterial({ map: halo, color: 0x000000, transparent: true, opacity: 0.85, depthWrite: false }),
  );
  sombra.rotation.x = -PI / 2;
  sombra.position.set(0, 0.03, -0.4);
  cena.add(sombra);
  // faróis e lanternas
  const farolMat = luz(0xfff2d8, 1);
  const farois = new THREE.Group();
  const cones: THREE.Mesh<THREE.ConeGeometry, THREE.ShaderMaterial>[] = [];
  for (const s of [-1, 1]) {
    caminhao.add(caixa(0.42, 0.2, 0.08, farolMat, s * 0.8, 1.05, -4.2, 0.03));
    const b = brilho(0xffe2b0, 1.9);
    b.position.set(s * 0.8, 1.05, -4.4);
    farois.add(b);
    const cg = new THREE.ConeGeometry(2.6, 16, 32, 1, true);
    cg.translate(0, -8, 0);
    const cone = new THREE.Mesh(
      cg,
      new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
        uniforms: { k: { value: 0 } },
        vertexShader: "varying float d;void main(){d=-position.y/16.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: "varying float d;uniform float k;void main(){gl_FragColor=vec4(1.,.82,.55,pow(1.-d,2.2)*.16*k);}",
      }),
    );
    cone.position.set(s * 0.8, 1.05, -4.25);
    cone.rotation.x = PI / 2 + 0.06;
    cones.push(cone);
    farois.add(cone);
  }
  caminhao.add(farois);
  const spot = new THREE.SpotLight(0xffe0ae, 0, 70, 0.5, 0.7, 1.2);
  spot.position.set(0, 1.4, -4.4);
  spot.target.position.set(0, -1, -26);
  caminhao.add(spot, spot.target);
  const lantMat = luz(0xff1c10, 1.6);
  const lanternas = new THREE.Group();
  for (const s of [-1, 1]) {
    caminhao.add(caixa(0.34, 0.14, 0.06, lantMat, s * 0.98, 0.78, BZ1 + 0.04));
    const b = brilho(0xff2412, 1.5, 0.75);
    b.position.set(s * 0.98, 0.78, BZ1 + 0.15);
    lanternas.add(b);
  }
  caminhao.add(lanternas);
  // portas: cada uma leva metade da logo
  const portas = [-1, 1].map((s) => {
    const g = new THREE.Group();
    g.position.set(s * 1.2, BY + 0.04, BZ1);
    g.add(caixa(1.2, BH - 0.06, 0.06, branco, -s * 0.6, (BH - 0.06) / 2, 0));
    g.add(caixa(1.2, 0.13, 0.085, laranja, -s * 0.6, 0.18, 0));
    const pg = new THREE.PlaneGeometry(1.15, 1.16);
    const uv = pg.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 0.5 + (s > 0 ? 0.5 : 0));
    const p = new THREE.Mesh(pg, logoMat);
    p.position.set(-s * 0.575, 1.5, 0.034);
    g.add(p, caixa(0.035, BH - 0.3, 0.035, grafite, -s * 1.08, BH / 2, 0.05));
    caminhao.add(g);
    return g;
  });
  // luz da carga: vaza pelas frestas e estoura quando as portas abrem
  const luzCarga = new THREE.PointLight(0xffa040, 0, 26, 1.3);
  luzCarga.position.set(0, 2.2, 1.4);
  const fresta = new THREE.Mesh(new THREE.PlaneGeometry(0.016, BH - 0.1), luz(0xffc070, 1.5));
  fresta.position.set(0, BY + BH / 2, BZ1 + 0.04);
  const clarao = brilho(0xffa640, 1);
  clarao.position.set(0, 2.2, BZ1 + 0.3);
  caminhao.add(luzCarga, fresta, clarao);

  // ---------- Os números 2027 ----------
  const fonte = new FontLoader().parse(fonteJson as never);
  const ouro = new THREE.MeshStandardMaterial({ color: 0xd94a00, emissive: 0xff3800, emissiveIntensity: 0.42, roughness: 0.42, metalness: 0.2 });
  const lado = new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffa040, emissiveIntensity: 0.55, roughness: 0.3 });
  const digitos = ["2", "0", "2", "7"].map((t) => {
    const g = new TextGeometry(t, { font: fonte, size: 1, depth: 0.26, curveSegments: 14, bevelEnabled: true, bevelSize: 0.022, bevelThickness: 0.03, bevelSegments: 3 });
    g.center();
    g.applyMatrix4(new THREE.Matrix4().makeShear(0, 0, 0.16, 0, 0, 0)); // itálico, como na logo
    const m = new THREE.Mesh(g, [ouro, lado]);
    cena.add(m);
    return m;
  });
  const nCarga = [v3(-0.47, 2.85, 2.1), v3(0.47, 2.85, 2.1), v3(-0.47, 1.65, 2.3), v3(0.47, 1.65, 2.3)];

  // ---------- Galpão ----------
  const galpao = new THREE.Group();
  cena.add(galpao);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(40, 60), std(0x2a2c31, { roughness: 0.28, metalness: 0.2 }));
  piso.rotation.x = -PI / 2;
  piso.position.y = 0.01;
  galpao.add(piso);
  const parede = std(0x34373e, { roughness: 0.9 });
  galpao.add(caixa(0.4, 10, 60, parede, -9, 5, 0), caixa(0.4, 10, 60, parede, 9, 5, 0), caixa(18, 0.3, 60, std(0x16181c), 0, 9.6, 0));
  galpao.add(caixa(18, 10, 0.4, parede, 0, 5, 26));
  for (let i = -3; i <= 4; i++) {
    const z = i * 6 + 1;
    for (const s of [-1, 1]) {
      galpao.add(caixa(0.5, 10, 0.6, std(0x1d2025), s * 8.7, 5, z), caixa(0.54, 1.4, 0.64, laranja, s * 8.7, 1.2, z));
      galpao.add(caixa(0.16, 0.1, 3.6, luz(0xffe7c4, 2.2), s * 4.2, 9.2, z + 3));
      // paletes de caixas
      for (let k = 0; k < 3; k++) {
        const h = 0.8 + random(`c${i}${s}${k}`) * 0.5;
        galpao.add(caixa(1.25, h, 1.25, std([0xa9793f, 0xb98a50, 0x94682f][k]), s * (7.3 - (k === 2 ? 0.3 : 0)), k === 2 ? 1.9 : h / 2, z + 2 + (k % 2) * 1.5, 0.03));
      }
    }
    // faixas no chão
    for (const s of [-1, 1]) galpao.add(caixa(0.14, 0.02, 5, luz(LARANJA, 0.7), s * 2.4, 0.03, z));
  }
  const luzG = new THREE.PointLight(0xffd9a8, 55, 40, 1.4);
  luzG.position.set(3, 8, 9);
  const luzG2 = new THREE.PointLight(0xffd9a8, 60, 40, 1.4);
  luzG2.position.set(-5, 7, -11);
  galpao.add(luzG, luzG2);

  // ---------- Estrada (corre em laços) ----------
  const estrada = new THREE.Group();
  cena.add(estrada);
  const asfalto = new THREE.Mesh(new THREE.PlaneGeometry(13, 900), std(0x121317, { roughness: 0.55, metalness: 0.1 }));
  asfalto.rotation.x = -PI / 2;
  estrada.add(asfalto);
  for (const s of [-1, 1]) estrada.add(caixa(0.16, 0.02, 900, luz(0xffffff, 0.55), s * 5.6, 0.02, 0));
  const tracos = new THREE.Group();
  for (let i = -30; i < 12; i++) for (const s of [-1, 1]) tracos.add(caixa(0.15, 0.02, 4, luz(0xffffff, 0.75), s * 2.05, 0.02, i * 12));
  estrada.add(tracos);
  const POSTE = 28;
  const postes = new THREE.Group();
  const ferro = std(0x3b3f47, { metalness: 0.6 });
  for (let i = -10; i < 3; i++) for (const s of [-1, 1]) {
    const z = i * POSTE;
    postes.add(caixa(0.14, 9, 0.14, ferro, s * 7, 4.5, z), caixa(2, 0.1, 0.12, ferro, s * 6.05, 9, z), caixa(0.7, 0.08, 0.26, luz(0xffc987, 3), s * 5.2, 8.93, z));
    const b = brilho(0xffa24d, 3.4, 0.6);
    b.position.set(s * 5.2, 8.8, z);
    const chao = new THREE.Mesh(new THREE.PlaneGeometry(11, 15), new THREE.MeshBasicMaterial({ map: halo, color: 0xff9a45, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false }));
    chao.rotation.x = -PI / 2;
    chao.position.set(s * 4, 0.04, z);
    postes.add(b, chao);
  }
  estrada.add(postes);
  // luz dos postes varrendo o caminhão
  const varre = [0, 1].map(() => {
    const l = new THREE.PointLight(0xffb46a, 20, 34, 1.4);
    estrada.add(l);
    return l;
  });

  // Serra: morros e árvores
  const serra = new THREE.Group();
  estrada.add(serra);
  const chaoS = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), std(0x0a130f, { roughness: 1 }));
  chaoS.rotation.x = -PI / 2;
  chaoS.position.y = -0.1;
  serra.add(chaoS);
  for (let i = 0; i < 34; i++) {
    const s = i % 2 ? 1 : -1;
    const r = 60 + random(`m${i}`) * 90;
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12), std(0x0e1a1c, { roughness: 1 }));
    m.scale.y = 0.35 + random(`mh${i}`) * 0.35;
    m.position.set(s * (150 + random(`mx${i}`) * 190), -12, -400 + i * 24);
    serra.add(m);
  }
  const guarda = new THREE.Group();
  const aco = std(0xaab0ba, { metalness: 0.5, roughness: 0.4 });
  for (const s of [-1, 1]) serra.add(caixa(0.08, 0.34, 900, aco, s * 7.6, 0.72, 0));
  for (let i = -16; i < 9; i++) for (const s of [-1, 1]) guarda.add(caixa(0.12, 0.8, 0.14, aco, s * 7.6, 0.4, i * 4), caixa(0.05, 0.12, 0.2, luz(LARANJA, 2.6), s * 7.68, 0.72, i * 4));
  serra.add(guarda);
  const NARV = 420, LACO = 320;
  const arvG = new THREE.ConeGeometry(1.7, 6, 7);
  arvG.translate(0, 3.4, 0);
  const arvores = new THREE.InstancedMesh(arvG, std(0x17362a, { roughness: 1, flatShading: true }), NARV);
  const mt = new THREE.Matrix4();
  for (let i = 0; i < NARV; i++) {
    const s = i < NARV / 2 ? 1 : -1; // primeira metade: lado direito
    const e = 0.6 + random(`ah${i}`) * 1.1;
    mt.compose(v3(s * (10.5 + pow(random(`ax${i}`), 1.6) * 60), 0, -random(`az${i}`) * LACO), new THREE.Quaternion().setFromAxisAngle(v3(0, 1, 0), i), v3(e, e, e));
    arvores.setMatrixAt(i, mt);
  }
  arvores.frustumCulled = false;
  const arvores2 = arvores.clone();
  serra.add(arvores, arvores2);

  // Ponte: guarda-corpo, estais, água e cidade refletida
  const ponte = new THREE.Group();
  estrada.add(ponte);
  const AGUA = -9;
  for (const s of [-1, 1]) {
    ponte.add(caixa(0.4, 0.9, 900, std(0x4a4e57), s * 6.7, 0.45, 0), caixa(0.1, 0.06, 900, luz(LARANJA, 2), s * 6.45, 0.95, 0));
  }
  const estais = new THREE.Group();
  const cabo = new THREE.MeshBasicMaterial({ color: 0xffd3a0, transparent: true, opacity: 0.55 });
  const LP = 150;
  for (const p of [-2, -1, 0]) for (const s of [-1, 1]) {
    const z = p * LP;
    estais.add(caixa(1.1, 44, 1.6, std(0x9aa0ab), s * 8.4, 22 + AGUA / 2, z));
    for (let k = 1; k <= 9; k++) for (const d of [-1, 1]) {
      const a = v3(s * 8.4, 17 + k * 2.4, z), b = v3(s * 6.9, 0.8, z + d * k * 7);
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, a.distanceTo(b), 5), cabo);
      c.position.copy(a).add(b).multiplyScalar(0.5);
      c.quaternion.setFromUnitVectors(v3(0, 1, 0), b.clone().sub(a).normalize());
      estais.add(c);
    }
    const t = brilho(0xff3b20, 3);
    t.position.set(s * 8.4, 40, z);
    estais.add(t);
  }
  ponte.add(estais);

  const janelas = tela2d(256, 512, (c) => {
    c.fillStyle = "#05070d";
    c.fillRect(0, 0, 256, 512);
    for (let y = 0; y < 32; y++) for (let x = 0; x < 12; x++) {
      const r = random(`j${x}-${y}`);
      if (r < 0.52) continue;
      c.fillStyle = r > 0.93 ? "#bfe0ff" : r > 0.75 ? "#ffd596" : "#c98238";
      c.globalAlpha = 0.35 + random(`jo${x}-${y}`) * 0.65;
      c.fillRect(x * 21 + 5, y * 16 + 4, 11, 8);
    }
  });
  const cidade = new THREE.Group();
  for (let i = 0; i < 120; i++) {
    const u = random(`px${i}`) * 2 - 1;
    const h = 16 + pow(random(`ph${i}`), 2) * 66 * (1.15 - abs(u) * 0.7);
    const w = 9 + random(`pw${i}`) * 10;
    const tx = janelas.clone();
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
    tx.repeat.set(0.75, h / 60);
    tx.offset.set(floor(random(`po${i}`) * 12) / 12, floor(random(`pv${i}`) * 32) / 32);
    const m = caixa(w, h, 10, new THREE.MeshBasicMaterial({ map: tx, fog: false }), u * 190, h / 2, -330 - random(`pz${i}`) * 60);
    cidade.add(m);
    if (h > 58) {
      const a = brilho(0xff3b20, 5);
      a.position.set(u * 190, h + 3, m.position.z + 6);
      cidade.add(caixa(0.5, 8, 0.5, ferro, u * 190, h + 2, m.position.z), a);
    }
  }
  cidade.position.y = AGUA + 1;
  const reflexo = cidade.clone();
  reflexo.scale.y = -1;
  reflexo.position.y = AGUA - 1;
  reflexo.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      const k = (m.material as THREE.MeshBasicMaterial).clone();
      k.side = THREE.BackSide;
      m.material = k;
    }
  });
  const onda = tela2d(256, 256, (c) => {
    c.clearRect(0, 0, 256, 256);
    for (let i = 0; i < 260; i++) {
      c.fillStyle = `rgba(6,10,24,${0.35 + random(`w${i}`) * 0.5})`;
      c.fillRect(random(`wx${i}`) * 256 - 40, random(`wy${i}`) * 256, 60 + random(`wl${i}`) * 90, 1.6);
    }
  });
  onda.wrapS = onda.wrapT = THREE.RepeatWrapping;
  onda.repeat.set(20, 60);
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), new THREE.MeshBasicMaterial({ color: 0x070b1a, transparent: true, opacity: 0.62, fog: false }));
  const agua2 = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), new THREE.MeshBasicMaterial({ map: onda, transparent: true, fog: false }));
  for (const [a, y, o] of [[agua, AGUA, 1], [agua2, AGUA + 0.05, 2]] as const) {
    a.rotation.x = -PI / 2;
    a.position.y = y;
    a.renderOrder = o;
    ponte.add(a);
  }
  const clarCid = brilho(0xff7a2a, 420, 0.32);
  clarCid.position.set(0, 10, -420);
  ponte.add(cidade, reflexo, clarCid);

  // ---------- Pórticos da contagem ----------
  const porticos = [5, 4, 3, 2, 1].map((n, i) => {
    const g = new THREE.Group();
    const tex = tela2d(720, 540, (c) => {
      c.fillStyle = "#07080b";
      c.fillRect(0, 0, 720, 540);
      c.font = "italic 900 520px 'Inter Display', Inter, sans-serif";
      c.textAlign = "center";
      c.textBaseline = "alphabetic";
      c.fillStyle = "#ff7a1a";
      c.fillText(String(n), 345, 458);
      c.fillStyle = "rgba(7,8,11,.6)"; // malha de LED
      for (let k = 0; k < 720; k += 12) c.fillRect(k, 0, 3, 540);
      for (let k = 0; k < 540; k += 12) c.fillRect(0, k, 720, 3);
    });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(2.1, 2.1, 2.1), fog: false }));
    face.position.set(0, 9, 0.35);
    g.add(face, caixa(8.5, 6.5, 0.6, std(0x1b1d22), 0, 9, 0));
    g.add(caixa(8.6, 0.16, 0.7, luz(LARANJA, 2.4), 0, 12.3, 0), caixa(8.6, 0.16, 0.7, luz(LARANJA, 2.4), 0, 5.7, 0));
    for (const s of [-1, 1]) g.add(caixa(0.4, 9.4, 0.5, ferro, s * 6.3, 4.7, 0));
    g.add(caixa(13, 0.4, 0.5, ferro, 0, 8.6, -0.4));
    estrada.add(g);
    // passa pelo caminhão no fim do seu segundo
    return { g, em: distancia(T.contagem + 30 * (i + 1) - 1) };
  });

  // ---------- Fogos ----------
  const CORES = [0xff7a1a, 0xffc45a, 0xfff1d6, 0xff4d2a, 0x5ad1ff, 0xffa030].map((c) => new THREE.Color(c));
  const NP = 150, NR = 9;
  const batidas: { t: number; x: number; y: number; z: number; r: number; c: THREE.Color; c2: THREE.Color; tipo: number }[] = [];
  const add = (t: number, x: number, y: number, r: number, k: number) =>
    batidas.push({ t, x, y, z: -150 - random(`fz${batidas.length}`) * 40, r: r * 1.35, c: CORES[k % 6], c2: CORES[(k + 2) % 6], tipo: k % 3 });
  const M = T.meiaNoite;
  [
    [16, 0, 62, 34, 1], [24, -36, 78, 27, 0], [34, 34, 82, 28, 2], [48, -20, 98, 30, 5], [60, 27, 60, 25, 4], [72, -38, 58, 25, 1], [84, 8, 104, 34, 0],
    [98, 38, 92, 27, 1], [108, -30, 88, 27, 2], [120, 20, 70, 28, 3], [134, -14, 66, 27, 4], [146, 34, 64, 25, 0], [158, -34, 100, 30, 1], [170, 12, 90, 34, 5],
  ].forEach(([t, x, y, r, k]) => add(M + t, x, y, r, k));
  for (let i = 0; i < 15; i++) add(M + 186 + i * 13, (i % 2 ? 1 : -1) * (12 + random(`gx${i}`) * 28), 58 + random(`gy${i}`) * 56, 24 + random(`gr${i}`) * 9, i);
  const MAXV = 9 * NP * NR + 9 * 24;
  const fp = new Float32Array(MAXV * 3), fc = new Float32Array(MAXV * 3);
  const fg = new THREE.BufferGeometry();
  fg.setAttribute("position", new THREE.BufferAttribute(fp, 3));
  fg.setAttribute("color", new THREE.BufferAttribute(fc, 3));
  const fm = new THREE.PointsMaterial({ size: 2.5, map: halo, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const fogos = new THREE.Points(fg, fm);
  fogos.frustumCulled = false;
  const fogosR = new THREE.Points(fg, fm.clone());
  (fogosR.material as THREE.PointsMaterial).opacity = 0.4;
  fogosR.frustumCulled = false;
  fogosR.scale.y = -1;
  fogosR.position.y = AGUA * 2;
  cena.add(fogos, fogosR);
  const luzFogo = new THREE.DirectionalLight(0xffffff, 0);
  luzFogo.position.set(0, 60, -60);
  cena.add(luzFogo);
  // direções (esfera de Fibonacci) reaproveitadas por todas as explosões
  const dir = Array.from({ length: NP }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / NP, a = i * 2.399963;
    const q = Math.sqrt(1 - y * y);
    return v3(cos(a) * q, y, sin(a) * q);
  });
  const atualizaFogos = (f: number) => {
    let n = 0, clar = 0;
    const cor = new THREE.Color();
    const pt = (x: number, y: number, z: number, c: THREE.Color, k: number) => {
      if (n >= MAXV) return;
      fp.set([x, y, z], n * 3);
      fc.set([c.r * k, c.g * k, c.b * k], n * 3);
      n++;
    };
    batidas.forEach((b, bi) => {
      const t = f - b.t;
      if (t < -22 || t > 58) return;
      if (t < 0) {
        // foguete subindo
        for (let k = 0; k < 24; k++) {
          const u = lim((t + 22 - k * 0.45) / 22);
          if (u <= 0) break;
          const y = mix(AGUA, b.y, 1 - pow(1 - u, 2));
          pt(b.x + sin(u * 9 + bi) * 0.5, y, b.z, CORES[1], 1.8 * (1 - k / 24));
        }
        return;
      }
      clar += b.r * 0.03 * max(0, 1 - t / 16);
      const vida = b.tipo === 1 ? 58 : 44;
      for (let i = 0; i < NP; i++) {
        const vv = b.tipo === 2 ? 0.92 + 0.08 * random(`q${i}`) : 0.55 + 0.45 * random(`q${bi}-${i}`);
        for (let k = 0; k < NR; k++) {
          const tt = t - k * 0.75;
          if (tt < 0) break;
          const exp = 1 - Math.exp(-tt * 0.11);
          const op = pow(max(0, 1 - tt / vida), 1.2) * (1 - k / NR);
          if (op < 0.02) continue;
          const cint = b.tipo === 1 && tt > 22 ? 0.35 + 1.3 * random(`s${i}-${floor(f / 2)}-${bi}`) : 1;
          cor.copy(i % 3 === 0 ? b.c2 : b.c).lerp(CORES[2], max(0, 1 - tt / 7));
          const R = b.r * vv * exp;
          pt(b.x + dir[i].x * R, b.y + dir[i].y * R - tt * tt * (b.tipo === 1 ? 0.0085 : 0.005), b.z + dir[i].z * R, cor, op * cint * (1.7 + 2 * max(0, 1 - tt / 8)));
        }
      }
    });
    fg.setDrawRange(0, n);
    fg.attributes.position.needsUpdate = true;
    fg.attributes.color.needsUpdate = true;
    return clar;
  };

  // ---------- Faíscas da carga e papel picado ----------
  const NF = 700;
  const sp = new Float32Array(NF * 3);
  const sg = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(sp, 3));
  const sm = new THREE.PointsMaterial({ color: 0xffb050, size: 0.32, map: halo, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const faiscas = new THREE.Points(sg, sm);
  faiscas.frustumCulled = false;
  cena.add(faiscas);
  const NC = 230;
  const conf = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.2, 0.11), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false }), NC);
  for (let i = 0; i < NC; i++) conf.setColorAt(i, CORES[[0, 1, 2, 5][i % 4]]);
  conf.frustumCulled = false;
  cena.add(conf);

  // ---------- Pós ----------
  const alvo = new THREE.WebGLRenderTarget(largura, altura, { type: THREE.HalfFloatType, samples: 4 });
  const comp = new EffectComposer(renderer, alvo);
  comp.setPixelRatio(1);
  comp.setSize(largura, altura);
  comp.addPass(new RenderPass(cena, cam));
  const bloom = new UnrealBloomPass(new THREE.Vector2(largura / 2, altura / 2), 0.55, 0.6, 0.85);
  comp.addPass(bloom);
  comp.addPass(new OutputPass());

  // ---------- Câmeras ----------
  const olhar = v3(0, 0, 0);
  const poe = (fov: number, p: [number, number, number], o: [number, number, number], giro = 0) => {
    cam.fov = fov;
    cam.position.set(...p);
    olhar.set(...o);
    cam.up.set(sin(giro), cos(giro), 0);
    cam.lookAt(olhar);
    cam.updateProjectionMatrix();
  };
  const camera = (f: number) => {
    const tre = (k: number, a: number) => a * (sin(f * 0.9 + k * 3) * 0.5 + sin(f * 0.53 + k * 7) * 0.5);
    if (f < T.carga) {
      const u = f / T.carga;
      poe(50, [mix(-6.2, -4.4, u), mix(1.1, 1.6, u), mix(-13.5, -11.5, u)], [0.1, 3.1, -1]);
    } else if (f < T.partida) {
      const u = suave(f, T.carga, T.partida);
      const bate = f >= 168 ? Math.exp(-(f - 168) / 3) * 0.12 : 0;
      poe(50, [mix(4.2, 0.6, u), mix(2.6, 2.1, u) + bate * sin(f * 3), mix(14.5, 10.5, u)], [0, mix(3.3, 2.9, u) + bate, 2]);
    } else if (f < T.aerea) {
      const u = (f - T.partida) / (T.aerea - T.partida);
      poe(48, [-18.5, mix(1.5, 2.3, u), mix(5, -5, u)], [0, 3.5 + tre(1, 0.04), mix(0, -0.8, u)]);
    } else if (f < T.frente) {
      const u = (f - T.aerea) / (T.frente - T.aerea);
      poe(52, [mix(12, 7, u), mix(25, 17, u), mix(12, 18, u)], [mix(-0.5, 0, u), mix(3, 4, u), mix(-5, -4, u)], mix(-0.12, 0.04, u));
    } else if (f < T.ponte) {
      const u = (f - T.frente) / (T.ponte - T.frente);
      poe(46, [mix(3.8, 2.4, u) + tre(2, 0.04), 0.75, mix(-17, -9.5, u)], [0, mix(3.4, 2.7, u) + tre(3, 0.05), 0]);
    } else if (f < T.meiaNoite) {
      const u = suave(f, T.ponte, T.contagem), w = lim((f - T.contagem) / 150);
      const k = 0.02 + w * 0.07;
      poe(mix(56, 70, w * w), [mix(-7, 0, u) + tre(4, k), mix(9, 4.6, u) + tre(5, k), mix(20, 14.5, u) - w * 1.5], [0, mix(3, 6.1, u) + tre(6, k), -14]);
    } else {
      const a = sai(f, M, M + 70), b = suave(f, T.entregue - 10, T.marca + 30);
      const bat = Math.exp(-(f - M) / 7) * 0.35;
      poe(56, [sin((f - M) / 90) * 0.7 + tre(7, bat), mix(1.9, 2.5, a) + b * 16 + tre(8, bat), mix(9.5, 25, a) + b * 6], [0, mix(2.6, 9.7, a) + b * 34, -8]);
    }
  };

  const tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler();
  const atualizar = (f: number) => {
    const d = distancia(f);
    const noGalpao = f < T.partida, naPonte = f >= T.ponte, festa = f >= M;
    galpao.visible = noGalpao;
    estrada.visible = !noGalpao;
    serra.visible = !naPonte;
    ponte.visible = naPonte;
    ceuMat.uniforms.festa.value = festa ? 1 : naPonte ? 0.75 : 0.2;
    estrelas.visible = !noGalpao;
    camera(f);
    ceu.position.copy(cam.position);

    // cenário correndo
    tracos.position.z = d % 12;
    postes.position.z = festa ? 11 : d % POSTE;
    guarda.position.z = d % 4;
    varre.forEach((l, i) => l.position.set(i ? 5 : -5, 8, (d % POSTE) + (i ? 0 : -POSTE)));
    arvores.position.z = (d % LACO) + 40;
    arvores2.position.z = arvores.position.z - LACO;
    // na tomada lateral a câmera fica à esquerda: sem árvores na frente do caminhão
    arvores.count = arvores2.count = f < T.aerea ? NARV / 2 : NARV;
    estais.position.z = naPonte ? ((d - distancia(T.ponte) + 40) % LP) + 0 : 0;
    if (festa) estais.position.z = -LP * 0.42;
    cidade.position.z = reflexo.position.z = naPonte ? lim((d - distancia(T.ponte)) / 220) * 70 : 0;
    porticos.forEach((p) => {
      p.g.position.z = d - p.em;
      p.g.visible = naPonte && !festa && f >= T.contagem - 12 && p.g.position.z < 20;
    });
    onda.offset.y = f * 0.0025;

    // caminhão
    const anda = f > T.partida && !festa;
    caminhao.position.y = anda ? sin(f * 1.7) * 0.014 + sin(f * 0.9) * 0.016 : 0;
    caminhao.rotation.z = anda ? sin(f * 0.23) * 0.007 : 0;
    rodas.forEach((r) => (r.rotation.x = -d / 0.5));
    const pisca = f < 30 ? 0.12 : f < 34 ? 1 : f < 38 ? 0.15 : 1;
    const deFrente = f < T.carga || (f >= T.frente && f < T.ponte);
    farolMat.color.set(0xfff2d8).multiplyScalar(0.25 + pisca * 3.6);
    farois.children.forEach((o) => {
      if ((o as THREE.Sprite).isSprite) (o as THREE.Sprite).material.opacity = pisca * (deFrente ? 0.55 : 1);
    });
    farois.visible = f < T.carga || !noGalpao;
    cones.forEach((c) => (c.material.uniforms.k.value = deFrente ? 0 : pisca * 0.6));
    spot.intensity = pisca * (deFrente ? 7 : 200);
    const freio = festa ? 1 : 0.5;
    lantMat.color.set(0xff1c10).multiplyScalar(1 + freio * 1.6);
    lanternas.children.forEach((o) => ((o as THREE.Sprite).material.opacity = 0.4 + freio * 0.5));

    // portas
    const fecha = pow(lim((f - 157) / 11), 2.4);
    const abre = f < M ? 1 - fecha : sai(f, M, M + 11);
    portas.forEach((p, i) => (p.rotation.y = (i ? 1 : -1) * abre * 2.05));
    // luz da carga
    const dentro = [0, 1, 2, 3].reduce((s, i) => s + (f >= T.carga + 15 * (i + 1) ? 0.25 : 0), 0);
    const pulso = 0.8 + 0.2 * cos((f / 15) * PI * 2);
    const estouro = festa ? Math.exp(-(f - M) / 26) : 0;
    luzCarga.intensity = festa ? 5 + estouro * 70 : dentro * 9 * pulso;
    fresta.visible = !festa && f >= 168;
    clarao.scale.setScalar(festa ? 3 + estouro * 24 : f >= 168 ? 1.8 * pulso : 0.01);
    clarao.material.opacity = festa ? 0.1 + estouro * 0.6 : 0.16;

    // números: entram um por batida, viajam no baú e explodem para o céu
    digitos.forEach((m, i) => {
      if (f < T.partida) {
        const ini = T.carga + 15 * i - 3;
        const u = lim((f - ini) / 17), e = u * u * (3 - 2 * u);
        const de = v3((i % 2 ? 1 : -1) * 2.6, 8.2, 11);
        m.visible = u > 0;
        m.position.lerpVectors(de, nCarga[i], e);
        m.position.y += sin(e * PI) * 0.9;
        m.rotation.set((1 - e) * -2.4, (1 - e) * (i % 2 ? 3.4 : -3.4), 0);
        m.scale.setScalar(mix(1.5, 0.98, e) * (1 + 0.12 * Math.exp(-abs(f - ini - 17) / 2)));
      } else if (!festa) m.visible = false;
      else {
        const ini = M + 5 + i * 3;
        const u = sai(f, ini, ini + 26);
        m.visible = f >= ini && f < M + 178;
        m.position.lerpVectors(nCarga[i], v3((i - 1.5) * 2.95, 11.2 + sin(f / 22 + i * 0.8) * 0.16, -3), u);
        m.position.z += sin(u * PI) * 5;
        m.position.y += pow(lim((f - (M + 150) - i * 2) / 22), 2.4) * 45;
        m.rotation.set((1 - u) * 5, (1 - u) * (i % 2 ? 4 : -4) + sin(f / 30 + i * 0.5) * 0.13, 0);
        m.scale.setScalar(mix(0.9, 3.5, u));
      }
    });

    // faíscas
    faiscas.visible = (f >= T.carga && f < T.partida) || (festa && f < M + 75);
    if (faiscas.visible) {
      for (let i = 0; i < NF; i++) {
        const a = random(`sa${i}`) * PI * 2, r = random(`sr${i}`), q = random(`sq${i}`);
        if (festa) {
          const t = max(0, f - M - 1 - q * 16);
          const k = 1 - Math.exp(-t * 0.07);
          sp.set([cos(a) * r * 9 * k, 2.2 + (sin(a) * r * 6 + 6 * q) * k - t * t * 0.0022, 3.3 + k * (7 + 7 * q)], i * 3);
        } else {
          const h = T.carga + 15 * (1 + (i % 4)) - 1, t = f - h;
          const k = t < 0 ? -1 : 1 - Math.exp(-t * 0.16);
          const n = nCarga[i % 4];
          if (k < 0 || t > 20) sp.set([0, -50, 0], i * 3);
          else sp.set([n.x + cos(a) * r * 1.7 * k, n.y + sin(a) * r * 1.4 * k - t * t * 0.003, 3.4 + q * 2.4 * k], i * 3);
        }
      }
      sg.attributes.position.needsUpdate = true;
      sm.opacity = festa ? lim(1 - (f - M - 25) / 50) : 0.9;
      sm.size = festa ? 0.3 : 0.16;
    }
    conf.visible = f > M + 14;
    if (conf.visible) {
      for (let i = 0; i < NC; i++) {
        const t = f - M - 14, r = random(`ky${i}`);
        const cai = ((r * 30 + t * (0.05 + random(`kv${i}`) * 0.05)) % 30);
        const y0 = cam.position.y + 15 - cai;
        const entra = lim((t - r * 40) / 20);
        tmpE.set(f * 0.11 + i, f * 0.08 + i * 2, i);
        mt.compose(v3((random(`kx${i}`) - 0.5) * 20 + sin(f / 20 + i) * 0.6, y0, cam.position.z - 7 - random(`kz${i}`) * 17), tmpQ.setFromEuler(tmpE), v3(entra, entra, entra));
        conf.setMatrixAt(i, mt);
      }
      conf.instanceMatrix.needsUpdate = true;
    }
    const cl = festa || f > M - 24 ? atualizaFogos(f) : 0;
    fogos.visible = fogosR.visible = f > M - 6;
    luzFogo.intensity = min(4, cl * 1.6);
    luzFogo.color.set(0xffc080);
    bloom.strength = noGalpao ? 0.35 : festa ? 0.6 : 0.5;
    comp.render();
  };
  return { atualizar };
};
