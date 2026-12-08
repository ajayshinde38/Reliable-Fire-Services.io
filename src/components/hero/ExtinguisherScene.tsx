import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

function createLabelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Off-white technical label background
  ctx.fillStyle = '#F7F5F0';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Outer technical border
  ctx.strokeStyle = '#191B1E';
  ctx.lineWidth = 10;
  ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);

  // Charcoal header block
  ctx.fillStyle = '#191B1E';
  ctx.fillRect(18, 18, canvas.width - 36, 132);

  ctx.fillStyle = '#F7F5F0';
  ctx.font = 'bold 48px "Space Grotesk", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FIRE EXTINGUISHER', canvas.width / 2, 82);

  ctx.fillStyle = '#D9CFC0';
  ctx.font = 'bold 24px monospace';
  ctx.fillText('STORED PRESSURE · ABC DRY POWDER · 6 KG', canvas.width / 2, 124);

  // Fire Class badges A B C
  const classes = [
    { letter: 'A', label: 'SOLIDS', color: '#191B1E' },
    { letter: 'B', label: 'LIQUIDS', color: '#A61C1C' },
    { letter: 'C', label: 'GASES / ELEC', color: '#191B1E' },
  ];
  const cardW = 280;
  const startX = (canvas.width - (cardW * 3 + 40)) / 2;
  classes.forEach((item, idx) => {
    const x = startX + idx * (cardW + 20);
    ctx.fillStyle = item.color;
    ctx.fillRect(x, 184, cardW, 108);
    ctx.fillStyle = '#F7F5F0';
    ctx.font = 'bold 52px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.letter, x + cardW / 2, 245);
    ctx.font = 'bold 20px monospace';
    ctx.fillText(item.label, x + cardW / 2, 276);
  });

  // Operating Steps
  ctx.fillStyle = '#EFECE5';
  ctx.fillRect(56, 326, canvas.width - 112, 286);
  ctx.strokeStyle = '#C5BEB0';
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 326, canvas.width - 112, 286);

  const steps = [
    '01  PULL SAFETY PIN & BREAK TAMPER SEAL',
    '02  AIM DISCHARGE NOZZLE AT BASE OF FIRE',
    '03  SQUEEZE OPERATING LEVER FIRMLY',
    '04  SWEEP SIDE TO SIDE FROM SAFE DISTANCE',
  ];
  ctx.textAlign = 'left';
  steps.forEach((line, idx) => {
    const y = 386 + idx * 62;
    ctx.fillStyle = idx === 0 ? '#A61C1C' : '#191B1E';
    ctx.font = 'bold 27px monospace';
    ctx.fillText(line, 92, y);
  });

  // Bottom Reliable Fire Services stamp
  ctx.fillStyle = '#A61C1C';
  ctx.fillRect(18, 650, canvas.width - 36, 98);
  ctx.fillStyle = '#F7F5F0';
  ctx.textAlign = 'center';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText('RELIABLE FIRE SERVICES', canvas.width / 2, 702);
  ctx.font = '20px monospace';
  ctx.fillText('INSPECTION · REFILLING · AMC COMPLIANCE', canvas.width / 2, 732);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function createGaugeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const cx = 256;
  const cy = 256;
  ctx.fillStyle = '#FDFCF9';
  ctx.beginPath();
  ctx.arc(cx, cy, 250, 0, Math.PI * 2);
  ctx.fill();

  // Pressure arcs: low red, green operational, overcharge red
  const drawArc = (startDeg: number, endDeg: number, color: string, width: number) => {
    ctx.beginPath();
    ctx.arc(
      cx,
      cy,
      180,
      (startDeg * Math.PI) / 180,
      (endDeg * Math.PI) / 180,
    );
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };

  drawArc(140, 238, '#B91C1C', 42);
  drawArc(238, 302, '#15803D', 46);
  drawArc(302, 400, '#B91C1C', 42);

  // Calibration ticks
  for (let i = 0; i <= 16; i += 1) {
    const angle = ((140 + i * (260 / 16)) * Math.PI) / 180;
    const x1 = cx + Math.cos(angle) * 140;
    const y1 = cy + Math.sin(angle) * 140;
    const x2 = cx + Math.cos(angle) * 212;
    const y2 = cy + Math.sin(angle) * 212;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = '#191B1E';
    ctx.lineWidth = i % 4 === 0 ? 6 : 3;
    ctx.stroke();
  }

  ctx.fillStyle = '#191B1E';
  ctx.font = 'bold 28px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('PRESSURE', cx, 360);
  ctx.font = '22px monospace';
  ctx.fillStyle = '#15803D';
  ctx.fillText('CHARGED', cx, 195);

  // Needle pointing into green zone
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((-8 * Math.PI) / 180);
  ctx.fillStyle = '#191B1E';
  ctx.beginPath();
  ctx.moveTo(-10, 28);
  ctx.lineTo(0, -168);
  ctx.lineTo(10, 28);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#A61C1C';
  ctx.beginPath();
  ctx.arc(cx, cy, 24, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

interface ExtinguisherRigProps {
  targetYaw: number;
  targetPitch: number;
  hoverTiltX: number;
  hoverTiltY: number;
  reducedMotion: boolean;
  isInView: boolean;
  interactionTick: number;
}

function ExtinguisherAssembly({
  targetYaw,
  targetPitch,
  hoverTiltX,
  hoverTiltY,
  reducedMotion,
  isInView,
  interactionTick,
}: ExtinguisherRigProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { invalidate } = useThree();

  useEffect(() => {
    if (isInView) {
      invalidate();
    }
  }, [targetYaw, targetPitch, hoverTiltX, hoverTiltY, isInView, interactionTick, invalidate]);

  const {
    cylinderGeo,
    labelGeo,
    hoseGeo,
    nozzleGeo,
    upperLeverGeo,
    lowerHandleGeo,
    labelTex,
    gaugeTex,
  } = useMemo(() => {
    // 1. Pressure cylinder body with smooth shoulder dome & rolled bottom skirt
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.89),
      new THREE.Vector2(0.355, -0.89),
      new THREE.Vector2(0.368, -0.86),
      new THREE.Vector2(0.368, 0.34),
      new THREE.Vector2(0.362, 0.41),
      new THREE.Vector2(0.342, 0.48),
      new THREE.Vector2(0.305, 0.545),
      new THREE.Vector2(0.245, 0.598),
      new THREE.Vector2(0.175, 0.635),
      new THREE.Vector2(0.125, 0.655),
      new THREE.Vector2(0.125, 0.72),
      new THREE.Vector2(0.0, 0.72),
    ];
    const cyl = new THREE.LatheGeometry(pts, 56);
    cyl.computeVertexNormals();

    // 2. Curved wrap-around safety label centered on front face (Z+)
    const lbl = new THREE.CylinderGeometry(
      0.371,
      0.371,
      0.74,
      40,
      1,
      true,
      -Math.PI * 0.44,
      Math.PI * 0.88,
    );

    // 3. Sweeping rubber hose from right-side valve outlet down to bottom-left clip & horn
    const hoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.15, 0.84, 0.01),
      new THREE.Vector3(-0.34, 0.83, 0.03),
      new THREE.Vector3(-0.48, 0.71, 0.07),
      new THREE.Vector3(-0.51, 0.38, 0.11),
      new THREE.Vector3(-0.47, -0.08, 0.14),
      new THREE.Vector3(-0.43, -0.45, 0.16),
      new THREE.Vector3(-0.44, -0.68, 0.18),
    ]);
    const hose = new THREE.TubeGeometry(hoseCurve, 56, 0.031, 16, false);

    // 4. Flared conical discharge horn
    const hornPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.034, 0.0),
      new THREE.Vector2(0.038, -0.05),
      new THREE.Vector2(0.072, -0.22),
      new THREE.Vector2(0.078, -0.24),
      new THREE.Vector2(0.062, -0.24),
      new THREE.Vector2(0.025, -0.06),
    ];
    const nozzle = new THREE.LatheGeometry(hornPts, 28);
    nozzle.computeVertexNormals();

    // 5. Stamped steel squeeze lever
    const leverShape = new THREE.Shape();
    leverShape.moveTo(-0.04, 0);
    leverShape.lineTo(0.42, 0.13);
    leverShape.lineTo(0.45, 0.11);
    leverShape.lineTo(0.43, 0.07);
    leverShape.lineTo(-0.04, -0.035);
    leverShape.closePath();
    const upperLever = new THREE.ExtrudeGeometry(leverShape, {
      depth: 0.048,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.006,
      bevelThickness: 0.006,
    });
    upperLever.translate(0, 0, -0.024);

    // 6. Lower fixed carry handle
    const lowerShape = new THREE.Shape();
    lowerShape.moveTo(0.02, 0);
    lowerShape.lineTo(0.39, 0);
    lowerShape.lineTo(0.41, -0.04);
    lowerShape.lineTo(0.02, -0.035);
    lowerShape.closePath();
    const lowerHandle = new THREE.ExtrudeGeometry(lowerShape, {
      depth: 0.044,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.005,
      bevelThickness: 0.005,
    });
    lowerHandle.translate(0, 0, -0.022);

    return {
      cylinderGeo: cyl,
      labelGeo: lbl,
      hoseGeo: hose,
      nozzleGeo: nozzle,
      upperLeverGeo: upperLever,
      lowerHandleGeo: lowerHandle,
      labelTex: createLabelTexture(),
      gaugeTex: createGaugeTexture(),
    };
  }, []);

  useEffect(() => {
    return () => {
      cylinderGeo.dispose();
      labelGeo.dispose();
      hoseGeo.dispose();
      nozzleGeo.dispose();
      upperLeverGeo.dispose();
      lowerHandleGeo.dispose();
      labelTex.dispose();
      gaugeTex.dispose();
    };
  }, [
    cylinderGeo,
    labelGeo,
    hoseGeo,
    nozzleGeo,
    upperLeverGeo,
    lowerHandleGeo,
    labelTex,
    gaugeTex,
  ]);

  useFrame((_, delta) => {
    if (!groupRef.current || !isInView) return;

    const goalY = targetYaw + (reducedMotion ? 0 : hoverTiltY);
    const goalX = targetPitch + (reducedMotion ? 0 : hoverTiltX);

    if (reducedMotion) {
      groupRef.current.rotation.y = goalY;
      groupRef.current.rotation.x = goalX;
      return;
    }

    const alpha = 1 - Math.exp(-10 * Math.min(delta, 0.05));
    const nextY = THREE.MathUtils.lerp(groupRef.current.rotation.y, goalY, alpha);
    const nextX = THREE.MathUtils.lerp(groupRef.current.rotation.x, goalX, alpha);

    groupRef.current.rotation.y = nextY;
    groupRef.current.rotation.x = nextX;

    // Keep invalidating only while easing toward target; drop to 0 FPS once settled
    if (
      Math.abs(goalY - nextY) > 0.0004 ||
      Math.abs(goalX - nextX) > 0.0004
    ) {
      invalidate();
    }
  });

  return (
    <group ref={groupRef} rotation={[targetPitch, targetYaw, 0]} position={[0.04, -0.03, 0]}>
      {/* Main powder-coated crimson pressure cylinder */}
      <mesh geometry={cylinderGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#A61C1C"
          roughness={0.26}
          metalness={0.24}
          clearcoat={0.78}
          clearcoatRoughness={0.18}
        />
      </mesh>

      {/* Curved front safety instruction label */}
      <mesh geometry={labelGeo} position={[0, -0.24, 0]}>
        <meshStandardMaterial
          map={labelTex}
          roughness={0.48}
          metalness={0.05}
        />
      </mesh>

      {/* Matte black protective rubber foot skirt */}
      <mesh position={[0, -0.895, 0]}>
        <cylinderGeometry args={[0.376, 0.382, 0.075, 48]} />
        <meshStandardMaterial color="#181A1D" roughness={0.86} metalness={0.06} />
      </mesh>

      {/* Hose retention band around lower body */}
      <mesh position={[0, -0.45, 0]}>
        <cylinderGeometry args={[0.376, 0.376, 0.045, 48]} />
        <meshStandardMaterial color="#1C1E22" roughness={0.75} metalness={0.1} />
      </mesh>
      {/* Side hose bracket clip */}
      <mesh position={[-0.415, -0.45, 0.14]} rotation={[0, -0.35, 0]}>
        <boxGeometry args={[0.11, 0.055, 0.085]} />
        <meshStandardMaterial color="#181A1D" roughness={0.7} metalness={0.15} />
      </mesh>

      {/* Brass threaded neck collar */}
      <mesh position={[0, 0.725, 0]}>
        <cylinderGeometry args={[0.135, 0.135, 0.075, 6]} />
        <meshStandardMaterial color="#C8A858" roughness={0.26} metalness={0.88} />
      </mesh>

      {/* Forged brass valve body */}
      <mesh position={[0, 0.84, 0]}>
        <cylinderGeometry args={[0.092, 0.105, 0.18, 28]} />
        <meshStandardMaterial color="#BFA052" roughness={0.28} metalness={0.86} />
      </mesh>

      {/* Hose discharge brass ferrule */}
      <mesh position={[-0.12, 0.84, 0.01]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.048, 0.048, 0.11, 20]} />
        <meshStandardMaterial color="#BFA052" roughness={0.3} metalness={0.85} />
      </mesh>

      {/* Lower fixed carry handle (extending toward back-right) */}
      <mesh
        geometry={lowerHandleGeo}
        position={[0.02, 0.87, 0]}
        rotation={[0, -Math.PI / 2 - 1.35, 0]}
      >
        <meshStandardMaterial color="#272A30" roughness={0.38} metalness={0.76} />
      </mesh>

      {/* Upper squeeze operating lever */}
      <mesh
        geometry={upperLeverGeo}
        position={[0.01, 0.94, 0]}
        rotation={[0, -Math.PI / 2 - 1.35, 0]}
      >
        <meshStandardMaterial color="#1F2227" roughness={0.35} metalness={0.8} />
      </mesh>

      {/* Safety Pull Pin & Brass Ring */}
      <group position={[0.06, 0.895, 0.07]} rotation={[0, 0.65, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.009, 0.009, 0.15, 12]} />
          <meshStandardMaterial color="#D9B75A" roughness={0.22} metalness={0.9} />
        </mesh>
        <mesh position={[0.09, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.046, 0.0085, 12, 32]} />
          <meshStandardMaterial color="#D9B75A" roughness={0.22} metalness={0.9} />
        </mesh>
        {/* Tamper seal */}
        <mesh position={[0.02, -0.028, 0]}>
          <boxGeometry args={[0.02, 0.045, 0.012]} />
          <meshStandardMaterial color="#A61C1C" roughness={0.5} />
        </mesh>
      </group>

      {/* Forward-facing Pressure Gauge (Manometer) */}
      <group position={[0.045, 0.84, 0.115]} rotation={[0, 0.18, 0]}>
        {/* Stainless bezel */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.088, 0.088, 0.045, 32]} />
          <meshStandardMaterial color="#D6D9DF" roughness={0.22} metalness={0.92} />
        </mesh>
        {/* Dial face */}
        <mesh position={[0, 0, 0.0235]}>
          <circleGeometry args={[0.074, 32]} />
          <meshBasicMaterial map={gaugeTex} />
        </mesh>
        {/* Clear protective glass lens */}
        <mesh position={[0, 0, 0.026]}>
          <circleGeometry args={[0.075, 32]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transparent
            opacity={0.18}
            roughness={0.05}
            metalness={0}
            clearcoat={1}
          />
        </mesh>
      </group>

      {/* Sweeping black EPDM hose */}
      <mesh geometry={hoseGeo}>
        <meshStandardMaterial color="#1E2025" roughness={0.78} metalness={0.08} />
      </mesh>

      {/* Flared matte discharge nozzle */}
      <mesh
        geometry={nozzleGeo}
        position={[-0.44, -0.66, 0.18]}
        rotation={[0.08, 0, 0.05]}
      >
        <meshStandardMaterial color="#16181C" roughness={0.62} metalness={0.14} />
      </mesh>
    </group>
  );
}

export interface ExtinguisherSceneProps {
  targetYaw: number;
  targetPitch: number;
  hoverTiltX: number;
  hoverTiltY: number;
  reducedMotion: boolean;
  isInView: boolean;
  interactionTick: number;
  onWebGLFailed: () => void;
}

export function ExtinguisherScene({
  targetYaw,
  targetPitch,
  hoverTiltX,
  hoverTiltY,
  reducedMotion,
  isInView,
  interactionTick,
  onWebGLFailed,
}: ExtinguisherSceneProps) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return null;
  }

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.75]}
      camera={{ position: [1.15, 0.52, 3.65], fov: 32, near: 0.1, far: 30 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        canvas.addEventListener(
          'webglcontextlost',
          (event) => {
            event.preventDefault();
            setContextLost(true);
            onWebGLFailed();
          },
          false,
        );
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3.5, 5.2, 4.0]} intensity={2.2} color="#FFFBF5" />
      <directionalLight position={[-4.0, 2.0, -2.5]} intensity={1.25} color="#DCE4F0" />
      <pointLight position={[0.4, -0.6, 2.8]} intensity={0.35} color="#FFF5EB" />

      {/* Local procedural Lightformer environment — zero remote HDR network requests */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[2.5, 3.5, 3]}
          scale={[3.5, 4.5, 1]}
          target={[0, 0, 0]}
          color="#FFFDF9"
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          position={[-3.2, 1.8, 2.2]}
          scale={[2.5, 5, 1]}
          target={[0, 0, 0]}
          color="#EDF2F7"
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          position={[0, 4.5, -2.5]}
          scale={[5, 2, 1]}
          target={[0, 0, 0]}
          color="#FFFFFF"
        />
      </Environment>

      <ExtinguisherAssembly
        targetYaw={targetYaw}
        targetPitch={targetPitch}
        hoverTiltX={hoverTiltX}
        hoverTiltY={hoverTiltY}
        reducedMotion={reducedMotion}
        isInView={isInView}
        interactionTick={interactionTick}
      />

      <ContactShadows
        position={[0.04, -0.945, 0]}
        opacity={0.55}
        scale={3.8}
        blur={2.2}
        far={2.2}
        frames={1}
        color="#0a0b0c"
      />
    </Canvas>
  );
}

