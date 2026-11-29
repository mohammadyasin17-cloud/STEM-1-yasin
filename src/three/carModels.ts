import * as THREE from 'three';

export interface SportsCarHandle {
  group: THREE.Group;
  wheels: THREE.Object3D[];
  nitroFlames: THREE.Mesh[];
  bodyTilt: THREE.Group;
}

export interface PoliceCarHandle {
  group: THREE.Group;
  wheels: THREE.Object3D[];
  redBeacon: THREE.MeshStandardMaterial;
  blueBeacon: THREE.MeshStandardMaterial;
  sirenLight: THREE.PointLight;
  bodyTilt: THREE.Group;
}

export interface HelicopterHandle {
  group: THREE.Group;
  mainRotor: THREE.Object3D;
  tailRotor: THREE.Object3D;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 10, 64, 64, 62);
  grad.addColorStop(0, 'rgba(2, 6, 23, 0.72)');
  grad.addColorStop(0.55, 'rgba(2, 6, 23, 0.36)');
  grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPoliceDecalTexture(text: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 256, 96);

  // Racing stripe
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(0, 0, 256, 16);
  ctx.fillRect(0, 80, 256, 16);

  ctx.fillStyle = '#0f172a';
  ctx.font = '900 48px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 50);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createQuestionTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#fef08a');
  grad.addColorStop(0.45, '#f59e0b');
  grad.addColorStop(1, '#d97706');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Inner bevel frame
  ctx.strokeStyle = '#fffbeb';
  ctx.lineWidth = 16;
  ctx.strokeRect(14, 14, 228, 228);

  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 5;
  ctx.strokeRect(24, 24, 208, 208);

  // Question mark shadow + text
  ctx.font = '900 156px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(120, 53, 15, 0.55)';
  ctx.fillText('?', 134, 140);
  ctx.fillStyle = '#ffffff';
  ctx.fillText('?', 128, 132);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWheel(radius = 0.37, width = 0.28): THREE.Group {
  const wheel = new THREE.Group();

  const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 24);
  tireGeo.rotateZ(Math.PI / 2);
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.85,
    metalness: 0.08,
  });
  const tire = new THREE.Mesh(tireGeo, tireMat);
  tire.castShadow = true;
  wheel.add(tire);

  const rimGeo = new THREE.CylinderGeometry(radius * 0.64, radius * 0.64, width + 0.02, 16);
  rimGeo.rotateZ(Math.PI / 2);
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.2,
    metalness: 0.92,
  });
  const rim = new THREE.Mesh(rimGeo, rimMat);
  wheel.add(rim);

  const hubGeo = new THREE.CylinderGeometry(radius * 0.22, radius * 0.22, width + 0.04, 12);
  hubGeo.rotateZ(Math.PI / 2);
  const hubMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.35,
    metalness: 0.6,
  });
  wheel.add(new THREE.Mesh(hubGeo, hubMat));

  return wheel;
}

export function createSportsCar(): SportsCarHandle {
  const group = new THREE.Group();
  const bodyTilt = new THREE.Group();
  group.add(bodyTilt);

  // Contact shadow on ground
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 5.1),
    new THREE.MeshBasicMaterial({
      map: createContactShadowTexture(),
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.02;
  group.add(shadowPlane);

  // Sculpted sports car side profile extruded along X
  const shape = new THREE.Shape();
  shape.moveTo(-2.12, 0.24);
  shape.lineTo(2.08, 0.22);
  shape.lineTo(2.18, 0.42);
  shape.lineTo(1.92, 0.68);
  shape.lineTo(0.88, 0.82); // Hood slope
  shape.lineTo(0.22, 1.24); // Windshield
  shape.lineTo(-0.78, 1.24); // Roofline
  shape.lineTo(-1.72, 0.88); // Fastback rear deck
  shape.lineTo(-2.16, 0.82);
  shape.lineTo(-2.18, 0.36);
  shape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 1.82,
    bevelEnabled: true,
    bevelThickness: 0.09,
    bevelSize: 0.06,
    bevelSegments: 3,
  });
  bodyGeo.center();
  // Extrude is along Z in local space; rotate so length is along Z and width along X
  bodyGeo.rotateY(Math.PI / 2);

  const carPaintMat = new THREE.MeshPhysicalMaterial({
    color: 0xd91424,
    metalness: 0.48,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.07,
  });

  const chassis = new THREE.Mesh(bodyGeo, carPaintMat);
  chassis.position.set(0, 0.72, 0);
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  bodyTilt.add(chassis);

  // Carbon-fiber lower splitter, side skirts & rear diffuser
  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.65,
    metalness: 0.35,
  });
  const lowerTrim = new THREE.Mesh(
    new THREE.BoxGeometry(2.04, 0.16, 4.44),
    carbonMat
  );
  lowerTrim.position.set(0, 0.3, 0);
  lowerTrim.castShadow = true;
  bodyTilt.add(lowerTrim);

  // Tinted panoramic canopy / windshield
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x091526,
    metalness: 0.85,
    roughness: 0.06,
    clearcoat: 1.0,
  });
  const cabinShape = new THREE.Shape();
  cabinShape.moveTo(-1.45, 0);
  cabinShape.lineTo(0.85, 0);
  cabinShape.lineTo(0.22, 0.44);
  cabinShape.lineTo(-0.74, 0.44);
  cabinShape.closePath();

  const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, {
    depth: 1.44,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  cabinGeo.center();
  cabinGeo.rotateY(Math.PI / 2);
  const cabin = new THREE.Mesh(cabinGeo, glassMat);
  cabin.position.set(0, 1.08, -0.08);
  bodyTilt.add(cabin);

  // Rear aerodynamic spoiler wing + dual pylons
  const wing = new THREE.Mesh(
    new THREE.BoxGeometry(1.94, 0.07, 0.34),
    carbonMat
  );
  wing.position.set(0, 1.24, 1.96);
  wing.rotation.x = 0.12;
  wing.castShadow = true;
  bodyTilt.add(wing);

  [-0.58, 0.58].forEach((px) => {
    const pylon = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.28, 0.18),
      carPaintMat
    );
    pylon.position.set(px, 1.08, 1.95);
    bodyTilt.add(pylon);
  });

  // Glowing LED Headlights (Electric Cyan-Blue like storyboard)
  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    emissive: 0x38bdf8,
    emissiveIntensity: 2.6,
    roughness: 0.1,
  });
  [-0.68, 0.68].forEach((hx) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.18), headlightMat);
    hl.position.set(hx, 0.56, -2.14);
    hl.rotation.y = hx < 0 ? 0.18 : -0.18;
    bodyTilt.add(hl);
  });

  // Glowing LED Taillights (Crimson Red)
  const taillightMat = new THREE.MeshStandardMaterial({
    color: 0xff2a3c,
    emissive: 0xff1e2d,
    emissiveIntensity: 2.4,
    roughness: 0.15,
  });
  [-0.66, 0.66].forEach((tx) => {
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.11, 0.12), taillightMat);
    tl.position.set(tx, 0.72, 2.18);
    bodyTilt.add(tl);
  });
  const tailStrip = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.045, 0.08), taillightMat);
  tailStrip.position.set(0, 0.72, 2.2);
  bodyTilt.add(tailStrip);

  // Dual chrome exhausts + Twin Blue Nitro Flames
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.95,
    roughness: 0.12,
  });
  const outerFlameMat = new THREE.MeshBasicMaterial({
    color: 0x0ea5e9,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const innerFlameMat = new THREE.MeshBasicMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const nitroFlames: THREE.Mesh[] = [];
  [-0.48, 0.48].forEach((ex) => {
    const pipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.085, 0.22, 14),
      chromeMat
    );
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(ex, 0.34, 2.22);
    bodyTilt.add(pipe);

    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.13, 0.95, 14),
      outerFlameMat
    );
    flame.rotation.x = Math.PI / 2;
    flame.position.set(ex, 0.34, 2.76);
    const core = new THREE.Mesh(
      new THREE.ConeGeometry(0.07, 0.62, 12),
      innerFlameMat
    );
    core.position.set(0, -0.08, 0);
    flame.add(core);
    bodyTilt.add(flame);
    nitroFlames.push(flame);
  });

  // 4 Wheels grounded at y = 0.37
  const wheels: THREE.Object3D[] = [];
  const wheelPositions: [number, number, number][] = [
    [-0.98, 0.37, -1.34],
    [0.98, 0.37, -1.34],
    [-1.0, 0.37, 1.32],
    [1.0, 0.37, 1.32],
  ];
  wheelPositions.forEach(([wx, wy, wz]) => {
    const w = createWheel(0.37, 0.3);
    w.position.set(wx, wy, wz);
    group.add(w);
    wheels.push(w);
  });

  return { group, wheels, nitroFlames, bodyTilt };
}

export function createPoliceCar(): PoliceCarHandle {
  const group = new THREE.Group();
  const bodyTilt = new THREE.Group();
  group.add(bodyTilt);

  // Contact shadow
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 5.1),
    new THREE.MeshBasicMaterial({
      map: createContactShadowTexture(),
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.02;
  group.add(shadowPlane);

  // Sedan interceptor silhouette
  const shape = new THREE.Shape();
  shape.moveTo(-2.12, 0.26);
  shape.lineTo(2.12, 0.26);
  shape.lineTo(2.16, 0.64);
  shape.lineTo(1.12, 0.84);
  shape.lineTo(0.55, 1.38);
  shape.lineTo(-0.92, 1.38);
  shape.lineTo(-1.68, 0.92);
  shape.lineTo(-2.14, 0.84);
  shape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 1.84,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.05,
    bevelSegments: 2,
  });
  bodyGeo.center();
  bodyGeo.rotateY(Math.PI / 2);

  const navyPaintMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f2557,
    metalness: 0.35,
    roughness: 0.22,
    clearcoat: 0.9,
  });
  const chassis = new THREE.Mesh(bodyGeo, navyPaintMat);
  chassis.position.set(0, 0.78, 0);
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  bodyTilt.add(chassis);

  // White police doors & roof panel
  const whiteMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    metalness: 0.15,
    roughness: 0.24,
    clearcoat: 0.8,
  });
  const decalMat = new THREE.MeshStandardMaterial({
    map: createPoliceDecalTexture('POLISI'),
    roughness: 0.3,
    metalness: 0.1,
  });

  const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.44, 1.8), decalMat);
  doorPanel.position.set(0, 0.64, -0.05);
  bodyTilt.add(doorPanel);

  const roofPanel = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.08, 1.35), whiteMat);
  roofPanel.position.set(0, 1.41, 0.12);
  bodyTilt.add(roofPanel);

  // Hood POLISI decal
  const hoodDecal = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.45), decalMat);
  hoodDecal.rotation.x = -Math.PI / 2 + 0.15;
  hoodDecal.position.set(0, 0.95, -1.55);
  bodyTilt.add(hoodDecal);

  // Tinted windshield & windows
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1526,
    metalness: 0.85,
    roughness: 0.08,
    clearcoat: 1.0,
  });
  const cabinGlass = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.44, 1.92), glassMat);
  cabinGlass.position.set(0, 1.15, 0.08);
  bodyTilt.add(cabinGlass);

  // Front push bumper (bullbar)
  const bullbarMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.65,
    roughness: 0.4,
  });
  const bullbar = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.34, 0.22), bullbarMat);
  bullbar.position.set(0, 0.52, -2.22);
  bodyTilt.add(bullbar);

  // Headlights & Taillights
  const headMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xbae6fd,
    emissiveIntensity: 2.5,
  });
  [-0.68, 0.68].forEach((hx) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.12), headMat);
    hl.position.set(hx, 0.64, -2.16);
    bodyTilt.add(hl);
  });

  const tailMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xdc2626,
    emissiveIntensity: 2.0,
  });
  [-0.68, 0.68].forEach((tx) => {
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.12), tailMat);
    tl.position.set(tx, 0.72, 2.18);
    bodyTilt.add(tl);
  });

  // Roof Siren Lightbar (Red & Blue flashing beacons)
  const barBase = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.08, 0.28), bullbarMat);
  barBase.position.set(0, 1.48, 0.05);
  bodyTilt.add(barBase);

  const redBeacon = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xff1e1e,
    emissiveIntensity: 3.0,
    roughness: 0.15,
  });
  const blueBeacon = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    emissive: 0x2563eb,
    emissiveIntensity: 0.3,
    roughness: 0.15,
  });

  const leftLight = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.24), redBeacon);
  leftLight.position.set(-0.38, 1.56, 0.05);
  bodyTilt.add(leftLight);

  const rightLight = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.24), blueBeacon);
  rightLight.position.set(0.38, 1.56, 0.05);
  bodyTilt.add(rightLight);

  const centerWhite = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.14, 0.24),
    new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1.4 })
  );
  centerWhite.position.set(0, 1.56, 0.05);
  bodyTilt.add(centerWhite);

  const sirenLight = new THREE.PointLight(0xef4444, 4.5, 14);
  sirenLight.position.set(0, 2.1, 0.05);
  bodyTilt.add(sirenLight);

  // 4 Wheels
  const wheels: THREE.Object3D[] = [];
  const wheelPositions: [number, number, number][] = [
    [-0.98, 0.37, -1.32],
    [0.98, 0.37, -1.32],
    [-0.98, 0.37, 1.32],
    [0.98, 0.37, 1.32],
  ];
  wheelPositions.forEach(([wx, wy, wz]) => {
    const w = createWheel(0.37, 0.27);
    w.position.set(wx, wy, wz);
    group.add(w);
    wheels.push(w);
  });

  return { group, wheels, redBeacon, blueBeacon, sirenLight, bodyTilt };
}

export function createHelicopter(): HelicopterHandle {
  const group = new THREE.Group();

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e3a8a,
    metalness: 0.4,
    roughness: 0.25,
    clearcoat: 0.8,
  });
  const whiteMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.3,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.7,
    roughness: 0.3,
  });

  // Main cabin
  const hull = new THREE.Mesh(new THREE.CapsuleGeometry(0.75, 1.6, 8, 16), bodyMat);
  hull.rotation.x = Math.PI / 2;
  group.add(hull);

  // White police belly band
  const band = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.32, 1.6), whiteMat);
  band.position.set(0, -0.05, 0);
  group.add(band);

  // Cockpit canopy
  const glass = new THREE.Mesh(
    new THREE.SphereGeometry(0.72, 16, 12),
    new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.9,
      roughness: 0.08,
    })
  );
  glass.position.set(0, 0.08, -0.82);
  glass.scale.set(0.95, 0.85, 1.05);
  group.add(glass);

  // Tail boom
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.26, 2.8, 10), bodyMat);
  tail.rotation.x = Math.PI / 2;
  tail.position.set(0, 0.12, 2.1);
  group.add(tail);

  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.75, 0.45), whiteMat);
  fin.position.set(0, 0.4, 3.35);
  fin.rotation.x = -0.25;
  group.add(fin);

  // Skids
  [-0.65, 0.65].forEach((sx) => {
    const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 8), darkMat);
    skid.rotation.x = Math.PI / 2;
    skid.position.set(sx, -0.92, 0);
    group.add(skid);
  });

  // Main rotor
  const mainRotor = new THREE.Group();
  mainRotor.position.set(0, 0.92, 0);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.3, 8), darkMat);
  mainRotor.add(mast);
  const blade1 = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.04, 0.22), darkMat);
  const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 5.2), darkMat);
  blade1.position.y = 0.14;
  blade2.position.y = 0.14;
  mainRotor.add(blade1, blade2);
  group.add(mainRotor);

  // Tail rotor
  const tailRotor = new THREE.Group();
  tailRotor.position.set(0.18, 0.45, 3.35);
  const tBlade1 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.95, 0.12), whiteMat);
  const tBlade2 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.95), whiteMat);
  tailRotor.add(tBlade1, tBlade2);
  group.add(tailRotor);

  return { group, mainRotor, tailRotor };
}

export function createQuestionCrate(questionTex: THREE.CanvasTexture): THREE.Group {
  const group = new THREE.Group();

  const cubeMat = new THREE.MeshStandardMaterial({
    map: questionTex,
    roughness: 0.25,
    metalness: 0.2,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.25,
  });

  const cube = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.55, 1.55), cubeMat);
  cube.position.y = 1.2;
  cube.castShadow = true;
  group.add(cube);

  // Glowing ground ring marker
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.78,
    side: THREE.DoubleSide,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.25, 28), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.03;
  group.add(ring);

  return group;
}
