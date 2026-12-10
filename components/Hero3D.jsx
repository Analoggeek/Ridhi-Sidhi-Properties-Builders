'use client';

import { useMemo, useRef, Suspense, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sky, Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { heroProgress, heroDrag, camAt } from '@/lib/heroScroll';

/* ============================================================
   Ridhi Sidhi — Stone Farmhouse 3D Scroll Film
   "THE RISE": the farmhouse builds up as you scroll —
   foundation -> structure -> roof -> pool -> garden -> complete.
   Camera is driven by scroll progress with smooth damping.
   ============================================================ */

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* Wraps scene parts and builds them in at a scroll range.
   mode: 'rise' (grow up from ground) | 'pop' (scale in) | 'grow' (spread flat) */
function Build({ range, out, mode = 'rise', dropFrom = 30, children }) {
  const ref = useRef();
  useFrame(() => {
    if (!ref.current) return;
    const p = heroProgress.current;
    let g = smoothstep(range[0], range[1], p);
    if (out) g = Math.min(g, 1 - smoothstep(out[0], out[1], p));
    const e = g < 0.001 ? 0.001 : g;
    if (mode === 'rise') ref.current.scale.set(1, e, 1);
    else if (mode === 'pop') ref.current.scale.setScalar(e);
    else if (mode === 'drop') {
      ref.current.scale.setScalar(1);
      ref.current.position.y = (1 - e) * dropFrom;
    } else ref.current.scale.set(e, 1, e);
    ref.current.visible = g > 0.002;
  });
  return <group ref={ref}>{children}</group>;
}

function CameraRig() {
  const { camera, size } = useThree();
  const tmp = useMemo(() => new Float32Array(6), []);
  const look = useMemo(() => new THREE.Vector3(0, 8, 6), []);
  const pos = useMemo(() => new THREE.Vector3(72, 34, 96), []);
  const drift = useRef(0);

  useFrame((_, delta) => {
    const mobile = size.width < 640;
    const p = heroProgress.current;

    if (p < 0.03 && !heroDrag.active) drift.current += delta * 0.045;

    camAt(p, mobile, tmp);

    const az = heroDrag.az + drift.current;
    const lx = tmp[3], ly = tmp[4], lz = tmp[5];
    const dx = tmp[0] - lx, dz = tmp[2] - lz;
    const cos = Math.cos(az), sin = Math.sin(az);

    pos.set(lx + dx * cos - dz * sin, tmp[1], lz + dx * sin + dz * cos);
    look.set(lx, ly, lz);

    const k = 1 - Math.exp(-delta * 3.4);
    camera.position.lerp(pos, k);
    camera.lookAt(look);
  });

  return null;
}

function StoneHouse() {
  const stone = { color: '#c9b291', roughness: 0.92, metalness: 0.02 };
  const stoneDark = { color: '#a88e6d', roughness: 0.95 };
  const roof = { color: '#3c3833', roughness: 0.7, metalness: 0.12 };
  const slab = { color: '#d8c6a4', roughness: 0.85 };
  const glass = {
    color: '#223642',
    roughness: 0.12,
    metalness: 0.55,
    emissive: new THREE.Color('#ffb45e'),
    emissiveIntensity: 0.55,
  };

  return (
    <group position={[0, 0, -12]}>
      {/* foundation */}
      <Build range={[0.12, 0.2]}>
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[50, 1, 30]} />
          <meshStandardMaterial color="#b5a184" roughness={0.95} />
        </mesh>
      </Build>

      {/* ground floor — walls rise in two staggered halves */}
      <Build range={[0.18, 0.28]}>
        <mesh position={[-11.5, 4.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[23, 9, 26]} />
          <meshStandardMaterial {...stone} />
        </mesh>
      </Build>
      <Build range={[0.22, 0.32]}>
        <mesh position={[11.5, 4.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[23, 9, 26]} />
          <meshStandardMaterial {...stone} />
        </mesh>
        <mesh position={[0, 2.2, 13.1]} castShadow>
          <boxGeometry args={[46, 4.4, 0.5]} />
          <meshStandardMaterial {...stoneDark} />
        </mesh>
      </Build>

      {/* first-floor slab — the crane lowers it into place */}
      <Build range={[0.3, 0.4]} mode="drop" dropFrom={30}>
        <mesh position={[0, 9.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[50, 1.8, 30]} />
          <meshStandardMaterial {...slab} />
        </mesh>
      </Build>

      {/* first floor — walls rise */}
      <Build range={[0.36, 0.46]}>
        <mesh position={[-11.5, 15, 0]} castShadow receiveShadow>
          <boxGeometry args={[23, 9, 26]} />
          <meshStandardMaterial {...stone} />
        </mesh>
      </Build>
      <Build range={[0.4, 0.5]}>
        <mesh position={[11.5, 15, 0]} castShadow receiveShadow>
          <boxGeometry args={[23, 9, 26]} />
          <meshStandardMaterial {...stone} />
        </mesh>
      </Build>

      {/* roof — lowered from above by the crane */}
      <Build range={[0.5, 0.6]} mode="drop" dropFrom={36}>
        <mesh position={[0, 20.7, 0]} castShadow>
          <boxGeometry args={[50, 2.4, 30]} />
          <meshStandardMaterial {...roof} />
        </mesh>
        <mesh position={[0, 22.5, 0]} castShadow>
          <boxGeometry args={[30, 1.6, 18]} />
          <meshStandardMaterial {...roof} />
        </mesh>
      </Build>
      <Build range={[0.58, 0.64]}>
        <mesh position={[16, 24.6, -4]} castShadow>
          <boxGeometry args={[3.4, 6, 3.4]} />
          <meshStandardMaterial {...stoneDark} />
        </mesh>
      </Build>

      {/* scaffolding — wraps the structure mid-build, comes down when finishing starts */}
      <Build range={[0.2, 0.27]} out={[0.6, 0.7]}>
        {[-24, -8, 8, 24].map((x) => (
          <mesh key={`f${x}`} position={[x, 11, 15.2]} castShadow>
            <boxGeometry args={[0.7, 22, 0.7]} />
            <meshStandardMaterial color="#d9a22e" roughness={0.6} metalness={0.3} />
          </mesh>
        ))}
        {[-24, -8, 8, 24].map((x) => (
          <mesh key={`b${x}`} position={[x, 11, -15.2]} castShadow>
            <boxGeometry args={[0.7, 22, 0.7]} />
            <meshStandardMaterial color="#d9a22e" roughness={0.6} metalness={0.3} />
          </mesh>
        ))}
        {[5.5, 11, 16.5].map((y) => (
          <mesh key={`pf${y}`} position={[0, y, 15.2]} castShadow>
            <boxGeometry args={[50, 0.6, 2.8]} />
            <meshStandardMaterial color="#c9a23f" roughness={0.7} />
          </mesh>
        ))}
        {[5.5, 11, 16.5].map((y) => (
          <mesh key={`pb${y}`} position={[0, y, -15.2]} castShadow>
            <boxGeometry args={[50, 0.6, 2.8]} />
            <meshStandardMaterial color="#c9a23f" roughness={0.7} />
          </mesh>
        ))}
      </Build>

      {/* side wing */}
      <Build range={[0.44, 0.56]}>
        <group position={[-32, 0, 12]}>
          <mesh position={[0, 5, 0]} castShadow receiveShadow>
            <boxGeometry args={[18, 10, 22]} />
            <meshStandardMaterial {...stone} />
          </mesh>
          <mesh position={[0, 11, 0]} castShadow>
            <boxGeometry args={[21, 1.8, 25]} />
            <meshStandardMaterial {...roof} />
          </mesh>
          <mesh position={[9.2, 5.5, -4]} castShadow>
            <boxGeometry args={[0.7, 5, 7]} />
            <meshStandardMaterial {...glass} />
          </mesh>
        </group>
      </Build>

      {/* porch */}
      <Build range={[0.56, 0.66]} mode="pop">
        <mesh position={[2, 4.6, 17]} castShadow>
          <boxGeometry args={[34, 1, 9]} />
          <meshStandardMaterial {...slab} />
        </mesh>
        {[-12, -2, 8, 16].map((x) => (
          <mesh key={x} position={[x, 2.3, 20.5]} castShadow>
            <cylinderGeometry args={[0.9, 1.05, 4.6, 14]} />
            <meshStandardMaterial color="#e2d2b2" roughness={0.8} />
          </mesh>
        ))}
      </Build>

      {/* windows + door — pop in as finishing */}
      <Build range={[0.62, 0.74]} mode="pop">
        {[-16, -7, 7, 16].map((x) => (
          <mesh key={`gw${x}`} position={[x, 5, 13.2]} castShadow>
            <boxGeometry args={[6, 5.6, 0.6]} />
            <meshStandardMaterial {...glass} />
          </mesh>
        ))}
        {[-16, -7, 7, 16].map((x) => (
          <mesh key={`fw${x}`} position={[x, 15, 13.2]} castShadow>
            <boxGeometry args={[6, 5.6, 0.6]} />
            <meshStandardMaterial {...glass} />
          </mesh>
        ))}
        <mesh position={[0, 5.6, 13.3]} castShadow>
          <boxGeometry args={[5.4, 8.6, 0.7]} />
          <meshStandardMaterial color="#4b3421" roughness={0.55} metalness={0.18} />
        </mesh>
        <pointLight position={[0, 8, 18]} intensity={22} distance={26} color="#ffbe6e" />
      </Build>
    </group>
  );
}

/* Simple tower crane — jib swings with the build, hook works the levels */
function Crane() {
  const jibRef = useRef();
  const hookRef = useRef();

  useFrame(() => {
    const p = heroProgress.current;
    if (jibRef.current) jibRef.current.rotation.y = -0.3 + smoothstep(0.12, 0.62, p) * 1.5;
    if (hookRef.current) {
      const t = smoothstep(0.26, 0.62, p);
      hookRef.current.position.y = -Math.sin(t * Math.PI) * 17;
    }
  });

  return (
    <Build range={[0.1, 0.18]} out={[0.72, 0.84]}>
      <group position={[58, 0, -20]}>
        <mesh position={[0, 26, 0]} castShadow>
          <boxGeometry args={[2.6, 52, 2.6]} />
          <meshStandardMaterial color="#c9a23f" roughness={0.6} metalness={0.35} />
        </mesh>
        <group ref={jibRef} position={[0, 51, 0]}>
          <mesh position={[-16, 0, 0]} castShadow>
            <boxGeometry args={[34, 1.8, 1.8]} />
            <meshStandardMaterial color="#c9a23f" roughness={0.6} metalness={0.35} />
          </mesh>
          <mesh position={[10, 0, 0]} castShadow>
            <boxGeometry args={[16, 1.8, 1.8]} />
            <meshStandardMaterial color="#c9a23f" roughness={0.6} metalness={0.35} />
          </mesh>
          <mesh position={[17, -2.5, 0]} castShadow>
            <boxGeometry args={[3, 3.2, 3]} />
            <meshStandardMaterial color="#3c3833" roughness={0.8} />
          </mesh>
          <group ref={hookRef} position={[-8, 0, 0]}>
            <mesh position={[0, -13, 0]}>
              <boxGeometry args={[0.35, 26, 0.35]} />
              <meshStandardMaterial color="#5a5148" roughness={0.8} />
            </mesh>
            <mesh position={[0, -26.6, 0]} castShadow>
              <boxGeometry args={[2.4, 1.6, 2.4]} />
              <meshStandardMaterial color="#3c3833" roughness={0.8} />
            </mesh>
          </group>
        </group>
      </group>
    </Build>
  );
}

function PoolWater() {
  const ref = useRef();
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.uniforms.uTime.value += delta;
  });

  return (
    <mesh rotation-x={-Math.PI / 2} position={[30, 0.42, 32]} ref={ref}>
      <planeGeometry args={[34, 17, 64, 40]} />
      <shaderMaterial
        transparent
        uniforms={uniforms}
        vertexShader={`
          uniform float uTime;
          varying vec2 vUv;
          varying float vWave;
          void main() {
            vUv = uv;
            vec3 p = position;
            float w = sin(p.x * 0.55 + uTime * 1.5) * 0.22
                    + cos(p.y * 0.62 + uTime * 1.1) * 0.17
                    + sin((p.x + p.y) * 0.32 + uTime * 0.75) * 0.12;
            p.z += w;
            vWave = w;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }
        `}
        fragmentShader={`
          varying vec2 vUv;
          varying float vWave;
          uniform float uTime;
          void main() {
            vec3 deep = vec3(0.045, 0.22, 0.34);
            vec3 shallow = vec3(0.24, 0.62, 0.72);
            vec3 col = mix(deep, shallow, smoothstep(-0.32, 0.36, vWave));
            float sparkle = pow(abs(sin(vUv.x * 42.0 + uTime * 1.2) * sin(vUv.y * 38.0 - uTime * 0.9)), 22.0);
            col += sparkle * 0.85;
            float edge = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x)
                       * smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
            gl_FragColor = vec4(col, 0.93 * edge + 0.05);
          }
        `}
      />
    </mesh>
  );
}

function Tree({ position, scale = 1, tone = '#3f6b43' }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 2.4, 0]} castShadow>
        <cylinderGeometry args={[0.55, 0.85, 4.8, 10]} />
        <meshStandardMaterial color="#5d452c" roughness={0.95} />
      </mesh>
      <mesh position={[0, 7.2, 0]} castShadow>
        <icosahedronGeometry args={[3.6, 1]} />
        <meshStandardMaterial color={tone} roughness={0.85} flatShading />
      </mesh>
      <mesh position={[1.3, 9.8, 0.6]} castShadow>
        <icosahedronGeometry args={[2.4, 1]} />
        <meshStandardMaterial color={tone} roughness={0.85} flatShading />
      </mesh>
    </group>
  );
}

function Hedge({ position, args = [10, 2.2, 2.2], tone = '#33583a' }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial color={tone} roughness={0.9} />
    </mesh>
  );
}

function Car({ position, rotation = 0, color = '#7e2f2a' }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 1.25, 0]} castShadow>
        <boxGeometry args={[5.6, 1.5, 2.6]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.55} />
      </mesh>
      <mesh position={[-0.3, 2.35, 0]} castShadow>
        <boxGeometry args={[2.9, 1.25, 2.25]} />
        <meshStandardMaterial color="#20262c" roughness={0.18} metalness={0.6} />
      </mesh>
      {[
        [-1.9, 0.62, 1.35],
        [1.9, 0.62, 1.35],
        [-1.9, 0.62, -1.35],
        [1.9, 0.62, -1.35],
      ].map((p, i) => (
        <mesh key={i} position={p} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.62, 0.62, 0.42, 14]} />
          <meshStandardMaterial color="#15171a" roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

function Birds() {
  const g1 = useRef();
  const g2 = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (g1.current) {
      g1.current.position.set(Math.cos(t * 0.16) * 62, 36 + Math.sin(t * 0.7) * 2.2, Math.sin(t * 0.16) * 62 - 10);
      g1.current.rotation.y = -t * 0.16;
    }
    if (g2.current) {
      g2.current.position.set(Math.cos(t * 0.13 + 2.2) * 52, 31 + Math.sin(t * 0.6 + 1) * 2, Math.sin(t * 0.13 + 2.2) * 52 + 6);
      g2.current.rotation.y = -t * 0.13;
    }
  });
  const bird = (ref) => (
    <group ref={ref}>
      <mesh rotation={[0, 0, 0.5]} castShadow>
        <coneGeometry args={[0.5, 2.4, 5]} />
        <meshStandardMaterial color="#2b2b2b" roughness={0.9} />
      </mesh>
    </group>
  );
  return (
    <>
      {bird(g1)}
      {bird(g2)}
    </>
  );
}

function Pin({ position, label, sub }) {
  return (
    <Float speed={1.6} rotationIntensity={0} floatIntensity={0.6} floatingRange={[-0.35, 0.35]}>
      <Html position={position} center distanceFactor={82} zIndexRange={[20, 10]} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-full border border-white/70 bg-white/85 px-3.5 py-1.5 shadow-soft backdrop-blur-md">
          <span className="text-[13px] font-bold text-ink">{label}</span>
          {sub && <span className="ml-1.5 text-[10px] font-semibold uppercase tracking-wider text-brass">{sub}</span>}
        </div>
      </Html>
    </Float>
  );
}

/* Labels appear only AFTER construction completes (scroll near the end) */
function PinsGate() {
  const [show, setShow] = useState(false);
  useFrame(() => {
    const want = heroProgress.current > 0.82;
    if (want !== show) setShow(want);
  });
  if (!show) return null;
  return (
    <group>
      <Pin position={[30, 10, 32]} label="Swimming Pool" sub="40 x 125" />
      <Pin position={[-46, 9, 38]} label="Covered Parking" />
      <Pin position={[0, 24, -12]} label="Stone Farmhouse" sub="Coming Soon" />
    </group>
  );
}

function Scene() {
  return (
    <>
      <Sky
        distance={480}
        sunPosition={[70, 16, -46]}
        inclination={0.52}
        azimuth={0.24}
        turbidity={7.5}
        rayleigh={1.9}
      />
      <fog attach="fog" args={['#f2ddba', 170, 470]} />

      <ambientLight intensity={0.5} color="#cdd8ff" />
      <hemisphereLight args={['#ffe2b0', '#5c6b48', 0.65]} />
      <directionalLight
        position={[70, 58, 26]}
        intensity={2.35}
        color="#ffdfae"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-130}
        shadow-camera-right={130}
        shadow-camera-top={130}
        shadow-camera-bottom={-130}
        shadow-camera-far={340}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-50, 30, -40]} intensity={0.45} color="#a8c4ff" />

      {/* land */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[360, 360]} />
        <meshStandardMaterial color="#69935b" roughness={1} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.06, 12]} receiveShadow>
        <planeGeometry args={[150, 130]} />
        <meshStandardMaterial color="#7ba464" roughness={1} />
      </mesh>

      <StoneHouse />
      <Crane />

      {/* pool */}
      <Build range={[0.58, 0.74]} mode="grow">
        <mesh rotation-x={-Math.PI / 2} position={[30, 0.16, 32]} receiveShadow>
          <planeGeometry args={[46, 27]} />
          <meshStandardMaterial color="#e7d8bb" roughness={0.85} />
        </mesh>
        <mesh rotation-x={-Math.PI / 2} position={[30, 0.3, 32]} receiveShadow>
          <planeGeometry args={[35, 18]} />
          <meshStandardMaterial color="#0e3346" roughness={0.35} metalness={0.2} />
        </mesh>
        <PoolWater />
      </Build>

      {/* poolside loungers */}
      <Build range={[0.72, 0.85]} mode="pop">
        {[
          [14, 0, 46],
          [22, 0, 46],
        ].map((p, i) => (
          <group key={i} position={p}>
            <mesh position={[0, 0.65, 0]} castShadow>
              <boxGeometry args={[6, 0.5, 2.4]} />
              <meshStandardMaterial color="#f2e8d4" roughness={0.8} />
            </mesh>
            <mesh position={[-2.2, 1.45, 0]} rotation={[0, 0, 0.62]} castShadow>
              <boxGeometry args={[2.8, 0.45, 2.4]} />
              <meshStandardMaterial color="#f2e8d4" roughness={0.8} />
            </mesh>
          </group>
        ))}
      </Build>

      {/* garden path */}
      <Build range={[0.62, 0.78]} mode="grow">
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh key={i} position={[2 + Math.sin(i * 0.7) * 2, 0.12, 26 + i * 5.6]} rotation-x={-Math.PI / 2} receiveShadow>
            <planeGeometry args={[7.5, 4.2]} />
            <meshStandardMaterial color="#cdb894" roughness={0.9} />
          </mesh>
        ))}
      </Build>

      {/* parking */}
      <Build range={[0.66, 0.8]} mode="grow">
        <mesh rotation-x={-Math.PI / 2} position={[-46, 0.14, 38]} receiveShadow>
          <planeGeometry args={[30, 34]} />
          <meshStandardMaterial color="#a7a094" roughness={0.95} />
        </mesh>
      </Build>
      <Build range={[0.72, 0.85]} mode="pop">
        <Car position={[-52, 0, 32]} rotation={0.06} color="#24402F" />
        <Car position={[-40, 0, 32]} rotation={-0.04} color="#7e2f2a" />
      </Build>

      {/* greenery */}
      <Build range={[0.64, 0.82]} mode="pop">
        <Tree position={[-20, 0, 34]} scale={1.15} tone="#3c6a41" />
        <Tree position={[-34, 0, 12]} tone="#48784b" />
        <Tree position={[56, 0, 8]} scale={1.3} tone="#3a6340" />
        <Tree position={[62, 0, 46]} tone="#4b7d4e" />
        <Tree position={[-64, 0, 2]} scale={1.1} tone="#3f6b43" />
        <Tree position={[-58, 0, 58]} tone="#44724a" />
        <Tree position={[46, 0, -26]} scale={1.2} tone="#39603e" />
        <Tree position={[-12, 0, -32]} tone="#4a7a4d" />
        <Tree position={[22, 0, 62]} scale={0.9} tone="#416c45" />
      </Build>

      <Build range={[0.68, 0.84]} mode="rise">
        <Hedge position={[-6, 1.1, 42]} args={[22, 2.2, 2.2]} />
        <Hedge position={[30, 1.1, 60]} args={[26, 2.2, 2.2]} tone="#2e5234" />
        <Hedge position={[58, 1.1, 30]} args={[2.2, 2.2, 30]} tone="#33583a" />
      </Build>

      <Build range={[0.74, 0.88]} mode="pop">
        {[
          [-14, 0.9, 44], [-8, 0.9, 45], [-2, 0.9, 44.4], [8, 0.9, 52], [14, 0.9, 52.6],
          [42, 0.9, 58], [47, 0.9, 57.4], [52, 0.9, 58], [-30, 0.9, 44], [-36, 0.9, 45],
        ].map((p, i) => (
          <mesh key={i} position={p} castShadow>
            <sphereGeometry args={[0.75, 8, 8]} />
            <meshStandardMaterial color={i % 2 ? '#d9784f' : '#e0b13c'} roughness={0.7} />
          </mesh>
        ))}
      </Build>

      {/* boundary + gate */}
      <Build range={[0.06, 0.22]} mode="rise">
        <mesh position={[0, 1.6, 74]} castShadow receiveShadow>
          <boxGeometry args={[150, 3.2, 1.2]} />
          <meshStandardMaterial color="#c2ab87" roughness={0.95} />
        </mesh>
        <mesh position={[0, 1.6, -46]} castShadow receiveShadow>
          <boxGeometry args={[150, 3.2, 1.2]} />
          <meshStandardMaterial color="#c2ab87" roughness={0.95} />
        </mesh>
        <mesh position={[-75, 1.6, 14]} castShadow receiveShadow>
          <boxGeometry args={[1.2, 3.2, 122]} />
          <meshStandardMaterial color="#c2ab87" roughness={0.95} />
        </mesh>
        <mesh position={[75, 1.6, 14]} castShadow receiveShadow>
          <boxGeometry args={[1.2, 3.2, 122]} />
          <meshStandardMaterial color="#c2ab87" roughness={0.95} />
        </mesh>
        <mesh position={[-8, 4, 74]} castShadow>
          <boxGeometry args={[3, 8, 3]} />
          <meshStandardMaterial color="#8f6a34" roughness={0.75} />
        </mesh>
        <mesh position={[8, 4, 74]} castShadow>
          <boxGeometry args={[3, 8, 3]} />
          <meshStandardMaterial color="#8f6a34" roughness={0.75} />
        </mesh>
        <mesh position={[0, 8.8, 74]} castShadow>
          <boxGeometry args={[19, 1.8, 2.6]} />
          <meshStandardMaterial color="#8f6a34" roughness={0.75} />
        </mesh>
      </Build>

      {/* driveway */}
      <Build range={[0.08, 0.2]} mode="grow">
        <mesh rotation-x={-Math.PI / 2} position={[0, 0.13, 60]} receiveShadow>
          <planeGeometry args={[16, 30]} />
          <meshStandardMaterial color="#b3a58c" roughness={0.95} />
        </mesh>
      </Build>

      <PinsGate />
      <Birds />
      <CameraRig />
    </>
  );
}

export default function Hero3D() {
  const wrapRef = useRef(null);
  const lastX = useRef(0);
  const [dragging, setDragging] = useState(false);

  const onDown = (e) => {
    heroDrag.active = true;
    setDragging(true);
    lastX.current = e.clientX;
  };
  const onMove = (e) => {
    if (!heroDrag.active) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    heroDrag.az = Math.max(-1.1, Math.min(1.1, heroDrag.az + dx * 0.0038));
  };
  const onUp = () => {
    heroDrag.active = false;
    setDragging(false);
  };

  useEffect(() => {
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={wrapRef}
      className="absolute inset-0"
      onPointerDown={onDown}
      style={{ cursor: dragging ? 'grabbing' : 'grab', touchAction: 'pan-y' }}
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: [56, 25, 76], fov: 38, near: 1, far: 700 }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.06;
        }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
