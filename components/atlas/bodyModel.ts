import * as THREE from 'three';
import type { SystemId } from '@/lib/content/types';

// Stylizowany model człowieka zbudowany w całości z prymitywów three.js.
// Nie korzysta z żadnych zewnętrznych plików 3D – całość jest nasza, bez problemów licencyjnych.
// Układ współrzędnych: stopy ok. y = 0, czubek głowy ok. y = 9.8. Model patrzy w stronę +z (na widza),
// więc LEWA strona pacjenta to +x, a PRAWA to -x.

export interface OrganVisual {
  slug: string;
  group: THREE.Group;
  systems: SystemId[];
  /** punkt, na który kamera się kieruje po kliknięciu */
  focus: THREE.Vector3;
  baseOpacity: number;
  animate?: 'heart' | 'lungs';
}

export interface BodyModel {
  root: THREE.Group;
  organs: OrganVisual[];
  pickables: THREE.Mesh[];
  arteries: THREE.Group;
  veins: THREE.Group;
  nerves: THREE.Group;
  flowCurves: THREE.Curve<THREE.Vector3>[];
  particles: THREE.Mesh[];
}

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

function rimMaterial(color: string, strength: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uStrength: { value: strength },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uStrength;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float rim = 1.0 - abs(dot(normalize(vNormal), normalize(vView)));
        rim = pow(rim, 2.4);
        gl_FragColor = vec4(uColor, (rim * 0.9 + 0.035) * uStrength);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

function organMaterial(color: string, opacity = 1): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness: 0.42,
    metalness: 0.05,
    emissive: new THREE.Color(color),
    emissiveIntensity: 0.12,
    transparent: true,
    opacity,
    depthWrite: opacity >= 0.95,
  });
}

function ellipsoid(r: number, sx: number, sy: number, sz: number, mat: THREE.Material, seg = 32): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.75)), mat);
  m.scale.set(sx, sy, sz);
  return m;
}

function tube(points: THREE.Vector3[], radius: number, mat: THREE.Material, segments = 64): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, segments, radius, 12, false), mat);
}

function capsule(radius: number, length: number, mat: THREE.Material): THREE.Mesh {
  return new THREE.Mesh(new THREE.CapsuleGeometry(radius, length, 8, 24), mat);
}

function buildSilhouette(): THREE.Group {
  const g = new THREE.Group();
  const skin = rimMaterial('#9fe3d8', 1.0);

  const head = ellipsoid(0.62, 1, 1.18, 1.05, skin, 48);
  head.position.set(0, 9.1, 0);
  g.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.32, 0.8, 32, 1, true), skin);
  neck.position.set(0, 8.2, 0);
  g.add(neck);

  const profile = [
    new THREE.Vector2(0.02, 4.3),
    new THREE.Vector2(0.75, 4.35),
    new THREE.Vector2(1.02, 4.7),
    new THREE.Vector2(1.0, 5.2),
    new THREE.Vector2(0.86, 5.75),
    new THREE.Vector2(0.9, 6.3),
    new THREE.Vector2(1.05, 6.9),
    new THREE.Vector2(1.2, 7.5),
    new THREE.Vector2(1.14, 7.85),
    new THREE.Vector2(0.62, 8.05),
    new THREE.Vector2(0.3, 8.12),
  ];
  const torso = new THREE.Mesh(new THREE.LatheGeometry(profile, 64), skin);
  torso.scale.set(1, 1, 0.58);
  g.add(torso);

  for (const s of [-1, 1]) {
    const upper = capsule(0.21, 1.35, skin);
    upper.position.set(s * 1.4, 6.9, 0);
    upper.rotation.z = s * 0.18;
    g.add(upper);

    const fore = capsule(0.17, 1.25, skin);
    fore.position.set(s * 1.66, 5.25, 0.02);
    fore.rotation.z = s * 0.12;
    g.add(fore);

    const hand = ellipsoid(0.2, 0.85, 1.45, 0.5, skin);
    hand.position.set(s * 1.8, 4.15, 0.03);
    g.add(hand);

    const thigh = capsule(0.37, 1.9, skin);
    thigh.position.set(s * 0.5, 3.25, 0);
    thigh.rotation.z = -s * 0.03;
    g.add(thigh);

    const shin = capsule(0.27, 1.6, skin);
    shin.position.set(s * 0.47, 0.9, 0);
    g.add(shin);

    const foot = ellipsoid(0.24, 0.95, 0.5, 1.9, skin);
    foot.position.set(s * 0.47, -0.25, 0.2);
    g.add(foot);
  }

  return g;
}

function organGroup(slug: string): THREE.Group {
  const grp = new THREE.Group();
  grp.name = slug;
  return grp;
}

function tag(group: THREE.Group, slug: string) {
  group.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) o.userData.slug = slug;
  });
}

export function buildBody(organSystems: Record<string, SystemId[]>): BodyModel {
  const root = new THREE.Group();
  root.add(buildSilhouette());

  const organs: OrganVisual[] = [];
  const add = (
    slug: string,
    group: THREE.Group,
    focus: THREE.Vector3,
    baseOpacity: number,
    animate?: 'heart' | 'lungs',
  ) => {
    tag(group, slug);
    root.add(group);
    organs.push({ slug, group, systems: organSystems[slug] ?? [], focus, baseOpacity, animate });
  };

  // --- mózg ---
  {
    const g = organGroup('mozg');
    const mat = organMaterial('#e9a7b7');
    for (const s of [-1, 1]) {
      const h = ellipsoid(0.5, 0.52, 0.78, 1.08, mat);
      h.position.set(s * 0.25, 0, 0);
      g.add(h);
    }
    const cerebellum = ellipsoid(0.24, 1.3, 0.7, 0.9, mat);
    cerebellum.position.set(0, -0.32, -0.32);
    g.add(cerebellum);
    g.position.set(0, 9.25, -0.02);
    add('mozg', g, v(0, 9.2, 0), 1);
  }

  // --- tarczyca ---
  {
    const g = organGroup('tarczyca');
    const mat = organMaterial('#6cc5a8');
    for (const s of [-1, 1]) {
      const lobe = ellipsoid(0.1, 0.95, 1.65, 0.7, mat);
      lobe.position.set(s * 0.12, 0, 0);
      g.add(lobe);
    }
    const isthmus = capsule(0.04, 0.14, mat);
    isthmus.rotation.z = Math.PI / 2;
    isthmus.position.set(0, -0.05, 0.03);
    g.add(isthmus);
    g.position.set(0, 7.98, 0.2);
    add('tarczyca', g, v(0, 8.0, 0.2), 1);
  }

  // --- tchawica i oskrzela ---
  {
    const g = organGroup('tchawica-i-oskrzela');
    const mat = organMaterial('#a9dcf0');
    g.add(tube([v(0, 8.45, 0.08), v(0, 7.7, 0.06), v(0, 7.05, 0.02)], 0.075, mat, 24));
    for (const s of [-1, 1]) {
      g.add(tube([v(0, 7.05, 0.02), v(s * 0.25, 6.85, 0.0), v(s * 0.45, 6.7, -0.02)], 0.05, mat, 24));
      g.add(tube([v(s * 0.45, 6.7, -0.02), v(s * 0.55, 7.1, -0.02), v(s * 0.58, 7.35, -0.04)], 0.032, mat, 20));
      g.add(tube([v(s * 0.45, 6.7, -0.02), v(s * 0.58, 6.3, 0.0), v(s * 0.66, 5.95, 0.0)], 0.032, mat, 20));
      g.add(tube([v(s * 0.45, 6.7, -0.02), v(s * 0.72, 6.6, -0.04), v(s * 0.85, 6.5, -0.04)], 0.026, mat, 20));
    }
    add('tchawica-i-oskrzela', g, v(0, 7.2, 0.05), 1);
  }

  // --- płuca ---
  {
    const g = organGroup('pluca');
    const mat = organMaterial('#7fb8d6', 0.5);
    const right = ellipsoid(0.5, 1.05, 1.95, 0.85, mat);
    right.position.set(-0.53, 0, 0);
    const left = ellipsoid(0.5, 0.95, 1.85, 0.85, mat);
    left.position.set(0.56, 0, 0);
    g.add(right, left);
    // grupa w środku płuc – dzięki temu „oddychanie” (skalowanie) nie przesuwa ich w górę
    g.position.set(0, 6.72, -0.04);
    add('pluca', g, v(0, 6.7, 0), 0.5, 'lungs');
  }

  // --- przepona ---
  {
    const g = organGroup('przepona');
    const mat = organMaterial('#d98c8c', 0.55);
    mat.side = THREE.DoubleSide;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat);
    dome.scale.set(0.95, 0.32, 0.55);
    g.add(dome);
    g.position.set(0, 5.88, -0.02);
    add('przepona', g, v(0, 5.95, 0), 0.55);
  }

  // --- serce ---
  {
    const g = organGroup('serce');
    const mat = organMaterial('#d9433a');
    const ventricles = ellipsoid(0.3, 1, 1.25, 0.95, mat);
    ventricles.rotation.z = -0.55;
    g.add(ventricles);
    const atria = ellipsoid(0.2, 1.2, 0.9, 1, mat);
    atria.position.set(-0.08, 0.22, -0.05);
    g.add(atria);
    g.position.set(0.17, 6.42, 0.24);
    add('serce', g, v(0.15, 6.45, 0.2), 1, 'heart');
  }

  // --- aorta ---
  const aortaPoints = [
    v(0.1, 6.62, 0.2),
    v(0.07, 6.95, 0.17),
    v(0.0, 7.22, 0.06),
    v(0.16, 7.25, -0.12),
    v(0.22, 6.95, -0.28),
    v(0.13, 6.1, -0.32),
    v(0.08, 5.2, -0.3),
    v(0.05, 4.6, -0.22),
  ];
  {
    const g = organGroup('aorta');
    const mat = organMaterial('#ef5b4c');
    g.add(tube(aortaPoints, 0.07, mat, 96));
    add('aorta', g, v(0.1, 6.4, -0.1), 1);
  }

  // --- wątroba ---
  {
    const g = organGroup('watroba');
    const mat = organMaterial('#b8553f');
    const lobe = ellipsoid(0.5, 1.5, 0.75, 0.88, mat);
    lobe.rotation.z = 0.22;
    g.add(lobe);
    const gall = ellipsoid(0.08, 0.8, 1.4, 0.8, organMaterial('#7bb661'));
    gall.position.set(0.18, -0.3, 0.22);
    g.add(gall);
    g.position.set(-0.36, 5.66, 0.06);
    add('watroba', g, v(-0.35, 5.65, 0.1), 1);
  }

  // --- żołądek ---
  {
    const g = organGroup('zoladek');
    const mat = organMaterial('#e0a458');
    g.add(
      tube(
        [v(0.32, 6.0, 0.08), v(0.55, 5.78, 0.14), v(0.58, 5.45, 0.18), v(0.38, 5.27, 0.2), v(0.1, 5.33, 0.2)],
        0.16,
        mat,
        48,
      ),
    );
    const fundus = ellipsoid(0.17, 1, 1, 1, mat);
    fundus.position.set(0.47, 5.88, 0.1);
    g.add(fundus);
    add('zoladek', g, v(0.4, 5.6, 0.15), 1);
  }

  // --- trzustka ---
  {
    const g = organGroup('trzustka');
    const mat = organMaterial('#f0c987');
    const body = capsule(0.085, 0.62, mat);
    body.rotation.z = Math.PI / 2 - 0.22;
    g.add(body);
    g.position.set(0.14, 5.12, -0.1);
    add('trzustka', g, v(0.12, 5.15, -0.05), 1);
  }

  // --- jelita ---
  {
    const g = organGroup('jelita');
    const small = new THREE.Mesh(new THREE.TorusKnotGeometry(0.3, 0.075, 160, 12, 3, 5), organMaterial('#eab6a1'));
    small.scale.set(1.25, 0.95, 0.55);
    small.position.set(0, 4.82, 0.12);
    g.add(small);
    g.add(
      tube(
        [
          v(-0.62, 4.3, 0.1),
          v(-0.66, 4.85, 0.1),
          v(-0.58, 5.18, 0.12),
          v(0.0, 5.08, 0.26),
          v(0.56, 5.2, 0.12),
          v(0.67, 4.85, 0.1),
          v(0.62, 4.42, 0.1),
          v(0.3, 4.22, 0.1),
          v(0.04, 4.12, 0.06),
        ],
        0.1,
        organMaterial('#c98b6b'),
        96,
      ),
    );
    add('jelita', g, v(0, 4.75, 0.15), 1);
  }

  // --- nerki ---
  {
    const g = organGroup('nerki');
    const mat = organMaterial('#b48edb');
    for (const s of [-1, 1]) {
      const k = ellipsoid(0.16, 1, 1.7, 0.8, mat);
      k.position.set(s * 0.48, s < 0 ? 5.18 : 5.28, -0.32);
      k.rotation.z = s * 0.22;
      g.add(k);
    }
    add('nerki', g, v(0, 5.25, -0.3), 1);
  }

  // --- naczynia (dekoracyjne) ---
  const arteries = new THREE.Group();
  const veins = new THREE.Group();
  const artMat = new THREE.MeshBasicMaterial({ color: '#ff5a4a', transparent: true, opacity: 0.85 });
  const veinMat = new THREE.MeshBasicMaterial({ color: '#4f8cff', transparent: true, opacity: 0.8 });

  const flowCurves: THREE.Curve<THREE.Vector3>[] = [new THREE.CatmullRomCurve3(aortaPoints)];
  const artPaths: THREE.Vector3[][] = [];
  const veinPaths: THREE.Vector3[][] = [];
  for (const s of [-1, 1]) {
    // tętnice szyjne
    artPaths.push([v(s * 0.04, 7.24, 0.03), v(s * 0.16, 7.8, 0.08), v(s * 0.2, 8.5, 0.06), v(s * 0.18, 9.0, 0.0)]);
    // tętnice kończyn górnych
    artPaths.push([
      v(s * 0.12, 7.25, -0.02),
      v(s * 0.7, 7.55, -0.02),
      v(s * 1.25, 7.5, 0.0),
      v(s * 1.52, 6.2, 0.02),
      v(s * 1.68, 5.0, 0.05),
      v(s * 1.8, 4.3, 0.06),
    ]);
    // tętnice biodrowe i udowe
    artPaths.push([
      v(0.05, 4.6, -0.22),
      v(s * 0.3, 4.3, -0.08),
      v(s * 0.48, 3.4, 0.06),
      v(s * 0.52, 2.0, 0.04),
      v(s * 0.48, 0.6, 0.02),
      v(s * 0.47, -0.15, 0.1),
    ]);
    // żyły szyjne
    veinPaths.push([v(s * 0.26, 9.0, -0.02), v(s * 0.27, 8.4, 0.02), v(s * 0.2, 7.6, 0.02), v(-0.1, 7.0, 0.08)]);
    // żyły kończyn górnych
    veinPaths.push([
      v(-0.1, 7.05, 0.06),
      v(s * 0.75, 7.45, 0.06),
      v(s * 1.3, 7.42, 0.08),
      v(s * 1.6, 6.2, 0.1),
      v(s * 1.76, 5.0, 0.1),
      v(s * 1.86, 4.3, 0.1),
    ]);
    // żyły biodrowe i udowe
    veinPaths.push([
      v(-0.12, 4.6, -0.16),
      v(s * 0.36, 4.3, -0.02),
      v(s * 0.58, 3.4, 0.1),
      v(s * 0.6, 2.0, 0.09),
      v(s * 0.55, 0.6, 0.06),
      v(s * 0.53, -0.15, 0.14),
    ]);
  }
  // żyła główna górna i dolna (po prawej stronie pacjenta, czyli -x)
  veinPaths.push([v(-0.1, 7.05, 0.08), v(-0.12, 6.75, 0.15), v(-0.06, 6.5, 0.18)]);
  veinPaths.push([v(-0.06, 6.3, 0.1), v(-0.15, 5.9, -0.18), v(-0.14, 5.1, -0.24), v(-0.12, 4.6, -0.16)]);

  for (const p of artPaths) {
    arteries.add(tube(p, 0.032, artMat, 48));
    flowCurves.push(new THREE.CatmullRomCurve3(p));
  }
  for (const p of veinPaths) veins.add(tube(p, 0.034, veinMat, 48));
  root.add(arteries, veins);

  // krwinki płynące tętnicami
  const particles: THREE.Mesh[] = [];
  const pGeo = new THREE.SphereGeometry(0.045, 10, 8);
  const pMat = new THREE.MeshBasicMaterial({ color: '#ffd2c8', transparent: true, opacity: 0.95 });
  flowCurves.forEach((curve, ci) => {
    const count = ci === 0 ? 10 : 4;
    for (let i = 0; i < count; i++) {
      const p = new THREE.Mesh(pGeo, pMat);
      p.userData.curve = ci;
      p.userData.offset = i / count;
      particles.push(p);
      arteries.add(p);
    }
  });

  // --- układ nerwowy (dekoracyjny) ---
  const nerves = new THREE.Group();
  const nerveMat = new THREE.MeshBasicMaterial({ color: '#f2d16b', transparent: true, opacity: 0.85 });
  nerves.add(tube([v(0, 8.75, -0.28), v(0, 7.5, -0.38), v(0, 6.0, -0.42), v(0, 4.6, -0.36)], 0.045, nerveMat, 48));
  for (const s of [-1, 1]) {
    nerves.add(
      tube([v(0, 7.7, -0.36), v(s * 0.8, 7.45, -0.15), v(s * 1.45, 6.4, -0.06), v(s * 1.72, 4.9, 0.0), v(s * 1.82, 4.2, 0.0)], 0.022, nerveMat, 40),
    );
    nerves.add(
      tube([v(0, 4.7, -0.36), v(s * 0.35, 4.1, -0.2), v(s * 0.5, 2.8, -0.12), v(s * 0.48, 1.0, -0.1), v(s * 0.47, -0.1, 0.0)], 0.026, nerveMat, 40),
    );
    for (let i = 0; i < 4; i++) {
      const y = 7.0 - i * 0.55;
      nerves.add(tube([v(0, y, -0.4), v(s * 0.6, y - 0.1, -0.3), v(s * 0.95, y - 0.25, 0.0)], 0.012, nerveMat, 16));
    }
  }
  root.add(nerves);

  // podest pod stopami
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.1, 1.6, 64),
    new THREE.MeshBasicMaterial({ color: '#8fd3c9', transparent: true, opacity: 0.18, side: THREE.DoubleSide }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = -0.42;
  root.add(ring);

  const pickables: THREE.Mesh[] = [];
  for (const o of organs) {
    o.group.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) pickables.push(obj as THREE.Mesh);
    });
  }

  // wyśrodkuj model w pionie
  root.position.y = -4.75;

  return { root, organs, pickables, arteries, veins, nerves, flowCurves, particles };
}

export function disposeObject(obj: THREE.Object3D) {
  const geos = new Set<THREE.BufferGeometry>();
  const mats = new Set<THREE.Material>();
  obj.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      geos.add(m.geometry);
      const mat = m.material;
      if (Array.isArray(mat)) mat.forEach((x) => mats.add(x));
      else mats.add(mat);
    }
  });
  geos.forEach((g) => g.dispose());
  mats.forEach((m) => m.dispose());
}
