import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  createHelicopter,
  createPoliceCar,
  createQuestionCrate,
  createQuestionTexture,
  createSportsCar,
} from './carModels';

export type SceneMode = 'title' | 'dashboard' | 'playing' | 'result';

export interface ChaseSceneProps {
  mode: SceneMode;
  targetLane: -1 | 0 | 1;
  cratesVisible: boolean;
  cratesGeneration: number;
  boostSignal: number;
  penaltySignal: number;
  policeProximity: number; // 0 (far) to 1 (right on tail)
  escaped: boolean;
  onCrateCollected?: (lane: -1 | 0 | 1) => void;
  onSelectLane?: (lane: -1 | 0 | 1) => void;
}

const LANE_X: Record<-1 | 0 | 1, number> = {
  [-1]: -3.3,
  [0]: 0,
  [1]: 3.3,
};

function createAsphaltTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#334155';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle asphalt grain
  for (let i = 0; i < 4500; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const shade = 38 + Math.floor(Math.random() * 34);
    ctx.fillStyle = `rgb(${shade}, ${shade + 8}, ${shade + 20})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Outer yellow/white road lines
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(14, 0, 10, 512);
  ctx.fillRect(488, 0, 10, 512);

  // Dashed lane dividers for 3 lanes
  ctx.fillStyle = '#f8fafc';
  for (let y = 16; y < 512; y += 96) {
    ctx.fillRect(172, y, 10, 54);
    ctx.fillRect(330, y, 10, 54);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 14);
  return tex;
}

function createBuildingTexture(baseColor: string, accentColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 128, 256);

  for (let y = 12; y < 244; y += 18) {
    for (let x = 10; x < 118; x += 20) {
      const lit = Math.random() > 0.25;
      ctx.fillStyle = lit ? accentColor : '#1e293b';
      ctx.fillRect(x, y, 12, 10);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Pre-allocated math helpers outside render loop
const _camPosTarget = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();
const _currentLook = new THREE.Vector3(0, 1, -10);
const _pointer = new THREE.Vector2();

export function ChaseScene({
  mode,
  targetLane,
  cratesVisible,
  cratesGeneration,
  boostSignal,
  penaltySignal,
  policeProximity,
  escaped,
  onCrateCollected,
  onSelectLane,
}: ChaseSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFallback, setWebglFallback] = useState(false);

  // Mutable ref synced from React props so Three.js scene never tears down on UI updates
  const stateRef = useRef({
    mode,
    targetLane,
    cratesVisible,
    cratesGeneration,
    boostSignal,
    penaltySignal,
    policeProximity,
    escaped,
    onCrateCollected,
    onSelectLane,
  });

  stateRef.current = {
    mode,
    targetLane,
    cratesVisible,
    cratesGeneration,
    boostSignal,
    penaltySignal,
    policeProximity,
    escaped,
    onCrateCollected,
    onSelectLane,
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL cleanly
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);

    const canvasEl = renderer.domElement;
    canvasEl.style.display = 'block';
    canvasEl.style.width = '100%';
    canvasEl.style.height = '100%';
    container.appendChild(canvasEl);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    canvasEl.addEventListener('webglcontextlost', handleContextLost);

    // Scene & Daytime City Sky
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x56a8f5);
    scene.fog = new THREE.FogExp2(0x7cc4fa, 0.0082);

    const camera = new THREE.PerspectiveCamera(
      54,
      (container.clientWidth || window.innerWidth) /
        (container.clientHeight || window.innerHeight),
      0.1,
      260
    );
    camera.position.set(0, 3.2, 8.5);

    // Mandatory studio reflections via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // 3-point warm/cool daylight lighting rig
    const hemiLight = new THREE.HemisphereLight(0xbbe6ff, 0x334155, 0.95);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff4d6, 2.2);
    sunLight.position.set(18, 32, 16);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 90;
    sunLight.shadow.camera.left = -22;
    sunLight.shadow.camera.right = 22;
    sunLight.shadow.camera.top = 24;
    sunLight.shadow.camera.bottom = -24;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.02;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.85);
    rimLight.position.set(-14, 10, -24);
    scene.add(rimLight);

    // Highway ground & shoulders
    const roadTex = createAsphaltTexture();
    roadTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const roadMat = new THREE.MeshStandardMaterial({
      map: roadTex,
      roughness: 0.78,
      metalness: 0.08,
    });
    const roadMesh = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 220), roadMat);
    roadMesh.rotation.x = -Math.PI / 2;
    roadMesh.position.set(0, 0, -65);
    roadMesh.receiveShadow = true;
    scene.add(roadMesh);

    const grassMat = new THREE.MeshStandardMaterial({
      color: 0x2e7d32,
      roughness: 0.92,
      metalness: 0.0,
    });
    const terrainMesh = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), grassMat);
    terrainMesh.rotation.x = -Math.PI / 2;
    terrainMesh.position.set(0, -0.03, -65);
    terrainMesh.receiveShadow = true;
    scene.add(terrainMesh);

    // Side guardrails
    const railMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.55,
      roughness: 0.35,
    });
    [-6.1, 6.1].forEach((rx) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.65, 220), railMat);
      rail.position.set(rx, 0.33, -65);
      scene.add(rail);
    });

    // Scrolling roadside trees & city buildings
    const envObjects: { mesh: THREE.Object3D; speedFactor: number }[] = [];
    const treeTrunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
    const treeLeafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.82 });

    for (let i = 0; i < 18; i++) {
      const z = 14 - i * 11;
      [-7.8, 7.8].forEach((tx) => {
        const tree = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.5, 8), treeTrunkMat);
        trunk.position.y = 0.75;
        const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(1.15, 1), treeLeafMat);
        crown.position.y = 2.25;
        tree.add(trunk, crown);
        tree.position.set(tx + (Math.random() - 0.5) * 0.6, 0, z);
        const s = 0.85 + Math.random() * 0.45;
        tree.scale.setScalar(s);
        scene.add(tree);
        envObjects.push({ mesh: tree, speedFactor: 1.0 });
      });
    }

    const bldgTex1 = createBuildingTexture('#2563eb', '#93c5fd');
    const bldgTex2 = createBuildingTexture('#334155', '#fde68a');
    const bldgTex3 = createBuildingTexture('#1e40af', '#bae6fd');
    const bldgMats = [bldgTex1, bldgTex2, bldgTex3].map(
      (tex) =>
        new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.45,
          metalness: 0.35,
        })
    );

    for (let i = 0; i < 16; i++) {
      const z = 12 - i * 13;
      [-1, 1].forEach((side) => {
        const w = 5 + Math.random() * 4;
        const h = 12 + Math.random() * 24;
        const d = 6 + Math.random() * 4;
        const bldg = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          bldgMats[i % bldgMats.length]
        );
        bldg.position.set(side * (13.5 + Math.random() * 5), h / 2 - 0.03, z);
        scene.add(bldg);
        envObjects.push({ mesh: bldg, speedFactor: 1.0 });
      });
    }

    // Create 3D Vehicles
    const sportsCar = createSportsCar();
    scene.add(sportsCar.group);

    const policeCarLead = createPoliceCar();
    scene.add(policeCarLead.group);

    const policeCarFlank = createPoliceCar();
    scene.add(policeCarFlank.group);

    const helicopter = createHelicopter();
    scene.add(helicopter.group);

    // 3 Question Crates (one per lane)
    const questionTex = createQuestionTexture();
    questionTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const crates: { lane: -1 | 0 | 1; group: THREE.Group; collected: boolean }[] = (
      [-1, 0, 1] as const
    ).map((lane) => {
      const crateGroup = createQuestionCrate(questionTex);
      crateGroup.position.set(LANE_X[lane], 0, -28);
      crateGroup.userData.lane = lane;
      scene.add(crateGroup);
      return { lane, group: crateGroup, collected: false };
    });

    // Dynamic state inside animation loop
    let lastGen = -1;
    let lastBoostSig = 0;
    let lastPenaltySig = 0;
    let boostTimer = 0;
    let penaltyTimer = 0;
    let crateZ = -26;
    let crateTriggeredThisWave = false;
    let sportsCarX = 0;
    let lastMode: SceneMode | null = null;

    // Raycaster for clicking crates or lanes directly
    const raycaster = new THREE.Raycaster();
    const handlePointerDown = (e: PointerEvent) => {
      if (stateRef.current.mode !== 'playing') return;
      const rect = canvasEl.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(_pointer, camera);

      // Check crates first
      const crateMeshes = crates.map((c) => c.group);
      const crateHits = raycaster.intersectObjects(crateMeshes, true);
      if (crateHits.length > 0) {
        let obj: THREE.Object3D | null = crateHits[0].object;
        while (obj && obj.userData.lane === undefined) {
          obj = obj.parent;
        }
        if (obj && obj.userData.lane !== undefined) {
          const lane = obj.userData.lane as -1 | 0 | 1;
          stateRef.current.onSelectLane?.(lane);
          return;
        }
      }

      // Otherwise check road click to steer into lane
      const roadHits = raycaster.intersectObject(roadMesh);
      if (roadHits.length > 0) {
        const hitX = roadHits[0].point.x;
        const lane: -1 | 0 | 1 = hitX < -1.6 ? -1 : hitX > 1.6 ? 1 : 0;
        stateRef.current.onSelectLane?.(lane);
      }
    };
    canvasEl.addEventListener('pointerdown', handlePointerDown);

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const st = stateRef.current;

      // Detect mode change or wave reset
      if (st.mode !== lastMode) {
        lastMode = st.mode;
        if (st.mode === 'playing') {
          sportsCarX = LANE_X[st.targetLane];
          crateZ = -24;
          crateTriggeredThisWave = false;
        }
      }

      if (st.cratesGeneration !== lastGen) {
        lastGen = st.cratesGeneration;
        crateZ = -28;
        crateTriggeredThisWave = false;
        crates.forEach((c) => {
          c.collected = false;
          c.group.scale.setScalar(1);
        });
      }

      if (st.boostSignal !== lastBoostSig) {
        lastBoostSig = st.boostSignal;
        boostTimer = 1.45;
      }
      if (st.penaltySignal !== lastPenaltySig) {
        lastPenaltySig = st.penaltySignal;
        penaltyTimer = 1.45;
      }
      if (boostTimer > 0) boostTimer = Math.max(0, boostTimer - dt);
      if (penaltyTimer > 0) penaltyTimer = Math.max(0, penaltyTimer - dt);

      // Police siren alternation
      const flashRed = Math.floor(elapsed * 8) % 2 === 0;
      [policeCarLead, policeCarFlank].forEach((pc) => {
        pc.redBeacon.emissiveIntensity = flashRed ? 3.8 : 0.25;
        pc.blueBeacon.emissiveIntensity = flashRed ? 0.25 : 3.8;
        pc.sirenLight.color.setHex(flashRed ? 0xef4444 : 0x2563eb);
      });

      // Helicopter rotors
      helicopter.mainRotor.rotation.y += dt * 24;
      helicopter.tailRotor.rotation.x += dt * 30;

      // Scroll speed
      let roadSpeed = 24;
      if (st.mode === 'title') roadSpeed = 16;
      else if (st.mode === 'dashboard') roadSpeed = 14;
      else if (st.mode === 'playing') {
        roadSpeed = boostTimer > 0 ? 44 : penaltyTimer > 0 ? 15 : 26;
      } else if (st.mode === 'result') {
        roadSpeed = st.escaped ? 22 : 0;
      }

      // Scroll asphalt texture & roadside buildings/trees
      roadTex.offset.y -= (roadSpeed * dt) / 14;
      envObjects.forEach((item) => {
        item.mesh.position.z += roadSpeed * item.speedFactor * dt;
        if (item.mesh.position.z > 24) {
          item.mesh.position.z -= 198;
        }
      });

      // Wheel rotation
      const wheelSpin = roadSpeed * dt * 1.4;
      sportsCar.wheels.forEach((w) => {
        w.rotation.x -= wheelSpin;
      });
      policeCarLead.wheels.forEach((w) => {
        w.rotation.x -= wheelSpin;
      });
      policeCarFlank.wheels.forEach((w) => {
        w.rotation.x -= wheelSpin;
      });

      // Position actors & camera per Storyboard Mode
      if (st.mode === 'title') {
        // Matches Storyboard Panel 1: Red sports car left foreground, Police car right pursuing, Heli upper-left
        crates.forEach((c) => {
          c.group.visible = false;
        });

        sportsCar.group.position.set(-2.05, 0, 1.35 + Math.sin(elapsed * 2.1) * 0.14);
        sportsCar.group.rotation.set(0, -0.34, 0);
        sportsCar.bodyTilt.rotation.z = -0.04;

        policeCarLead.group.position.set(1.95, 0, -2.5 + Math.cos(elapsed * 1.8) * 0.25);
        policeCarLead.group.rotation.set(0, -0.14, 0);
        policeCarLead.bodyTilt.rotation.z = 0.03;

        policeCarFlank.group.visible = false;

        helicopter.group.position.set(-6.5, 6.4 + Math.sin(elapsed * 1.6) * 0.35, -18);
        helicopter.group.rotation.set(0.14, 0.35, -0.12);

        sportsCar.nitroFlames.forEach((f) => {
          f.visible = true;
          f.scale.set(0.75, 0.65 + Math.sin(elapsed * 28) * 0.2, 0.75);
        });

        _camPosTarget.set(0.15, 2.35, 7.6);
        _lookTarget.set(-0.1, 1.05, -6);
        camera.fov = THREE.MathUtils.damp(camera.fov, 52, 4, dt);
      } else if (st.mode === 'dashboard') {
        // Elevated scenic city highway view behind Level Select cards
        crates.forEach((c) => {
          c.group.visible = false;
        });

        sportsCar.group.position.set(-1.6, 0, -1.5);
        sportsCar.group.rotation.set(0, 0, 0);
        sportsCar.bodyTilt.rotation.z = 0;

        policeCarLead.group.position.set(1.8, 0, -6.5);
        policeCarLead.group.rotation.set(0, 0, 0);
        policeCarFlank.group.visible = false;

        helicopter.group.position.set(5.2, 7.8 + Math.sin(elapsed * 1.4) * 0.4, -22);
        helicopter.group.rotation.set(0.1, -0.4, 0.08);

        sportsCar.nitroFlames.forEach((f) => {
          f.visible = true;
          f.scale.set(0.8, 0.8 + Math.sin(elapsed * 25) * 0.2, 0.8);
        });

        _camPosTarget.set(0, 5.2, 8.2);
        _lookTarget.set(0, 1.8, -22);
        camera.fov = THREE.MathUtils.damp(camera.fov, 54, 4, dt);
      } else if (st.mode === 'playing') {
        // Third-person chase camera matching Storyboard Panel 3
        const targetX = LANE_X[st.targetLane];
        const prevX = sportsCarX;
        sportsCarX = THREE.MathUtils.damp(sportsCarX, targetX, 11, dt);
        const lateralVel = (sportsCarX - prevX) / Math.max(dt, 0.001);

        sportsCar.group.position.set(sportsCarX, 0, 0);
        sportsCar.group.rotation.set(0, -lateralVel * 0.025, 0);
        sportsCar.bodyTilt.rotation.z = THREE.MathUtils.clamp(-lateralVel * 0.015, -0.14, 0.14);

        // Twin blue nitro flames
        const flameStrength = boostTimer > 0 ? 1.85 : penaltyTimer > 0 ? 0.35 : 1.05;
        sportsCar.nitroFlames.forEach((f, idx) => {
          f.visible = true;
          const flicker = 0.85 + Math.sin(elapsed * 38 + idx * 1.7) * 0.22;
          f.scale.set(
            boostTimer > 0 ? 1.25 : 0.9,
            flameStrength * flicker,
            boostTimer > 0 ? 1.25 : 0.9
          );
        });

        // Lead Police Interceptor patrolling/blocking ahead just like Storyboard Panel 3
        const leadLaneX = Math.sin(elapsed * 0.9) * 2.2;
        policeCarLead.group.visible = true;
        policeCarLead.group.position.set(
          leadLaneX,
          0,
          -26 - (1 - st.policeProximity) * 10
        );
        policeCarLead.group.rotation.set(0, Math.cos(elapsed * 0.9) * 0.1, 0);

        // Pursuing Flank Police Car visible alongside/behind when policeDanger > 0.35 or penalty!
        const flankActive = st.policeProximity > 0.25 || penaltyTimer > 0;
        policeCarFlank.group.visible = flankActive;
        if (flankActive) {
          const flankSide = st.targetLane === 1 ? -1 : 1;
          const flankX = LANE_X[st.targetLane] + flankSide * 2.65;
          const flankZ = THREE.MathUtils.lerp(5.8, 0.9, st.policeProximity);
          policeCarFlank.group.position.set(flankX, 0, flankZ);
          policeCarFlank.group.rotation.set(0, 0, 0);
        }

        // Helicopter overhead
        helicopter.group.position.set(
          Math.sin(elapsed * 0.55) * 5.5,
          8.6 + Math.sin(elapsed * 1.8) * 0.35,
          -34
        );
        helicopter.group.rotation.set(0.18, Math.sin(elapsed * 0.55) * 0.25, -Math.cos(elapsed * 0.55) * 0.12);

        // 3 Question Crates approaching
        if (st.cratesVisible) {
          const approachSpeed = crateZ < -12 ? 9.5 : 5.4;
          crateZ += approachSpeed * dt;

          crates.forEach((c) => {
            c.group.visible = !c.collected;
            c.group.position.set(LANE_X[c.lane], Math.sin(elapsed * 3.5 + c.lane) * 0.16, crateZ);
            c.group.children[0].rotation.y += dt * 1.6;
          });

          // Collision check with sports car
          if (!crateTriggeredThisWave && crateZ >= -2.1 && crateZ <= 2.1) {
            crateTriggeredThisWave = true;
            const hitLane: -1 | 0 | 1 =
              sportsCarX < -1.6 ? -1 : sportsCarX > 1.6 ? 1 : 0;
            const hitCrate = crates.find((c) => c.lane === hitLane);
            if (hitCrate) hitCrate.collected = true;
            st.onCrateCollected?.(hitLane);
          } else if (crateZ > 4.5) {
            crateZ = -26;
          }
        } else {
          crates.forEach((c) => {
            c.group.visible = false;
          });
        }

        const targetFov = boostTimer > 0 ? 64 : 55;
        camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 6, dt);
        _camPosTarget.set(sportsCarX * 0.45, 4.1, 8.2);
        _lookTarget.set(sportsCarX * 0.25, 1.35, -14);
      } else {
        // Result celebration / caught scene
        crates.forEach((c) => {
          c.group.visible = false;
        });

        sportsCar.group.position.set(0, 0, 0);
        sportsCar.group.rotation.set(0, 0.2, 0);
        sportsCar.bodyTilt.rotation.z = 0;

        if (st.escaped) {
          policeCarLead.group.position.set(-2.5, 0, -28);
          policeCarFlank.group.visible = false;
          sportsCar.nitroFlames.forEach((f) => {
            f.visible = true;
            f.scale.set(0.9, 1.0 + Math.sin(elapsed * 24) * 0.2, 0.9);
          });
          _camPosTarget.set(Math.sin(elapsed * 0.4) * 3.5, 3.2, 7.2);
          _lookTarget.set(0, 1.1, -2);
        } else {
          policeCarLead.group.position.set(-2.2, 0, -2.5);
          policeCarLead.group.rotation.set(0, 0.45, 0);
          policeCarFlank.group.visible = true;
          policeCarFlank.group.position.set(2.3, 0, -1.6);
          policeCarFlank.group.rotation.set(0, -0.5, 0);
          sportsCar.nitroFlames.forEach((f) => {
            f.visible = false;
          });
          _camPosTarget.set(0, 3.8, 7.8);
          _lookTarget.set(0, 1.0, -1);
        }
        helicopter.group.position.set(4.5, 7.6, -16);
        camera.fov = THREE.MathUtils.damp(camera.fov, 52, 4, dt);
      }

      camera.updateProjectionMatrix();
      camera.position.lerp(_camPosTarget, 1 - Math.exp(-6 * dt));
      _currentLook.lerp(_lookTarget, 1 - Math.exp(-7 * dt));
      camera.lookAt(_currentLook);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      canvasEl.removeEventListener('pointerdown', handlePointerDown);
      canvasEl.removeEventListener('webglcontextlost', handleContextLost);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      envTex.dispose();
      roadTex.dispose();
      questionTex.dispose();
      bldgTex1.dispose();
      bldgTex2.dispose();
      bldgTex3.dispose();
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  if (webglFallback) {
    return (
      <div className="fixed inset-0 bg-gradient-to-b from-sky-500 via-sky-300 to-slate-800" />
    );
  }

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 overflow-hidden bg-sky-500"
      aria-label="Arena Balap 3D Mobil Sport Dikejar Polisi"
    />
  );
}
