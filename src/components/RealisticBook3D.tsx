"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface BookModelProps {
  opening: boolean;
  reducedMotion: boolean;
}

/**
 * Generates a high-resolution dark forest-green leather cover texture
 * with stamped antique champagne-gold border, corner flourishes, and serif typography.
 */
function createCoverTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  // Rich royal forest & midnight emerald leather base gradient
  const grad = ctx.createLinearGradient(0, 0, 768, 1024);
  grad.addColorStop(0, "#154437");
  grad.addColorStop(0.5, "#0d2e25");
  grad.addColorStop(1, "#081c17");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 1024);

  // Subtle leather grain speckles
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * 768;
    const y = Math.random() * 1024;
    ctx.fillStyle =
      Math.random() > 0.5
        ? "rgba(231, 201, 141, 0.025)"
        : "rgba(0, 0, 0, 0.095)";
    ctx.fillRect(x, y, 2, 2);
  }

  // Outer antique gold double border
  ctx.strokeStyle = "#c5a16b";
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, 672, 928);

  ctx.strokeStyle = "rgba(231, 201, 141, 0.55)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(66, 66, 636, 892);

  // Subtle burgundy inner hairline frame
  ctx.strokeStyle = "rgba(84, 45, 54, 0.65)";
  ctx.lineWidth = 2;
  ctx.strokeRect(76, 76, 616, 872);

  // Minimal corner geometric flourishes
  const corners = [
    [66, 66, 1, 1],
    [702, 66, -1, 1],
    [66, 958, 1, -1],
    [702, 958, -1, -1],
  ];
  ctx.strokeStyle = "#e7c98d";
  ctx.lineWidth = 2.2;
  corners.forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 46);
    ctx.lineTo(cx + dx * 46, cy + dy * 46);
    ctx.lineTo(cx + dx * 46, cy);
    ctx.stroke();
  });

  // Top year mark & sparkle
  ctx.fillStyle = "#e7c98d";
  ctx.textAlign = "center";
  ctx.font = "600 22px Georgia, serif";
  ctx.fillText("·  2027  ·", 384, 175);

  // Main stamped title
  const foil = ctx.createLinearGradient(180, 320, 588, 520);
  foil.addColorStop(0, "#f6e4bc");
  foil.addColorStop(0.5, "#c5a16b");
  foil.addColorStop(1, "#e7c98d");
  ctx.fillStyle = foil;

  ctx.font = "400 72px Georgia, serif";
  ctx.fillText("A Little Letter", 384, 395);
  ctx.font = "italic 56px Georgia, serif";
  ctx.fillText("of Appreciation", 384, 470);

  // Center gold divider with diamond
  ctx.strokeStyle = "#c5a16b";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(230, 535);
  ctx.lineTo(364, 535);
  ctx.moveTo(404, 535);
  ctx.lineTo(538, 535);
  ctx.stroke();
  ctx.fillStyle = "#e7c98d";
  ctx.beginPath();
  ctx.moveTo(384, 526);
  ctx.lineTo(393, 535);
  ctx.lineTo(384, 544);
  ctx.lineTo(375, 535);
  ctx.closePath();
  ctx.fill();

  // Recipient
  ctx.fillStyle = "#f6efdf";
  ctx.font = "italic 42px Georgia, serif";
  ctx.fillText("For Sharfa Ma'am", 384, 628);

  ctx.fillStyle = "rgba(231, 201, 141, 0.78)";
  ctx.font = "400 20px Georgia, serif";
  ctx.fillText("A NEW BEGINNING — 2027", 384, 682);

  // Bottom author line
  ctx.fillStyle = "#c5a16b";
  ctx.font = "500 22px Georgia, serif";
  ctx.fillText("WRITTEN BY ARYAN", 384, 868);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function FloatingDustMotes({ count = 36 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (((i * 37.3) % 100) / 100 - 0.5) * 7.5;
      arr[i * 3 + 1] = (((i * 53.1) % 100) / 100 - 0.5) * 5.2;
      arr[i * 3 + 2] = (((i * 19.7) % 100) / 100 - 0.5) * 3.8;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.035;
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.1;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#e7c98d"
        transparent
        opacity={0.48}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function RealisticBookMesh({ opening, reducedMotion }: BookModelProps) {
  const bookRef = useRef<THREE.Group>(null);
  const coverRef = useRef<THREE.Group>(null);
  const { camera, pointer, size } = useThree();
  const isPortrait = size.width / Math.max(size.height, 1) < 0.9 || size.width < 640;

  const coverTexture = useMemo(() => createCoverTexture(), []);

  useEffect(() => {
    return () => {
      coverTexture.dispose();
    };
  }, [coverTexture]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    const baseZ = isPortrait ? 6.85 : 5.55;
    const camZ = opening ? (isPortrait ? 4.1 : 3.05) : baseZ;
    const camX = opening ? 0.0 : pointer.x * (isPortrait ? 0.14 : 0.34);
    const camY = opening ? 0.12 : pointer.y * (isPortrait ? 0.08 : 0.18) + 0.22;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, dt * 2.2);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, dt * 2.4);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, dt * 2.4);
    camera.lookAt(0, 0, 0);

    if (bookRef.current) {
      const floatY = reducedMotion ? 0 : Math.sin(t * 0.85) * 0.065;
      const targetRotY = opening
        ? 0.0
        : reducedMotion
          ? -0.3
          : -0.24 + Math.sin(t * 0.42) * 0.14;
      const targetRotX = opening ? 0.1 : 0.13;
      bookRef.current.position.y = THREE.MathUtils.lerp(
        bookRef.current.position.y,
        floatY,
        dt * 3
      );
      bookRef.current.rotation.y = THREE.MathUtils.lerp(
        bookRef.current.rotation.y,
        targetRotY,
        dt * 2.4
      );
      bookRef.current.rotation.x = THREE.MathUtils.lerp(
        bookRef.current.rotation.x,
        targetRotX,
        dt * 2.4
      );
    }

    if (coverRef.current) {
      const targetAngle = opening ? -Math.PI * 0.94 : 0;
      coverRef.current.rotation.y = THREE.MathUtils.lerp(
        coverRef.current.rotation.y,
        targetAngle,
        dt * 2.5
      );
    }
  });

  return (
    <group ref={bookRef}>
      {/* Back leather hardcover */}
      <mesh position={[0, 0, -0.28]} castShadow receiveShadow>
        <boxGeometry args={[2.56, 3.42, 0.09]} />
        <meshStandardMaterial color="#0b261f" roughness={0.62} metalness={0.14} />
      </mesh>

      {/* Rounded sculpted spine with raised gold bands */}
      <mesh position={[-1.28, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.15, 3.42, 0.65]} />
        <meshStandardMaterial color="#081e18" roughness={0.56} metalness={0.18} />
      </mesh>
      {[-1.18, -0.59, 0, 0.59, 1.18].map((y) => (
        <mesh key={y} position={[-1.36, y, 0]}>
          <boxGeometry args={[0.016, 0.052, 0.56]} />
          <meshStandardMaterial color="#c5a16b" metalness={0.92} roughness={0.2} />
        </mesh>
      ))}

      {/* Realistic warm ivory layered page block */}
      <mesh position={[-0.03, 0, -0.02]} receiveShadow castShadow>
        <boxGeometry args={[2.42, 3.24, 0.44]} />
        <meshStandardMaterial color="#f6efdf" roughness={0.9} metalness={0.02} />
      </mesh>

      {/* Subtle gilded fore-edge page lines */}
      {[-0.17, -0.1, -0.03, 0.04, 0.11, 0.17].map((z) => (
        <mesh key={z} position={[1.182, 0, z]}>
          <boxGeometry args={[0.008, 3.2, 0.01]} />
          <meshStandardMaterial color="#d8bc86" roughness={0.42} metalness={0.58} />
        </mesh>
      ))}

      {/* Burgundy silk ribbon bookmark peeking out the bottom edge */}
      <mesh position={[0.18, -1.82, 0.06]} rotation={[0.08, 0, 0.04]} castShadow>
        <boxGeometry args={[0.16, 0.48, 0.012]} />
        <meshStandardMaterial color="#542d36" roughness={0.72} metalness={0.08} />
      </mesh>

      {/* Hinged Front Leather Hardcover with metallic gold stamped cover texture */}
      <group ref={coverRef} position={[-1.26, 0, 0.24]}>
        <mesh position={[1.28, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.56, 3.42, 0.09]} />
          <meshStandardMaterial color="#0d2d24" roughness={0.54} metalness={0.16} />
        </mesh>
        {/* Front stamped cover plate */}
        <mesh position={[1.28, 0, 0.048]}>
          <planeGeometry args={[2.52, 3.38]} />
          <meshStandardMaterial
            map={coverTexture}
            roughness={0.42}
            metalness={0.3}
          />
        </mesh>
        {/* Antique brass corner protectors on outer corners */}
        {[
          [2.49, 1.64],
          [2.49, -1.64],
        ].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.01]}>
            <boxGeometry args={[0.14, 0.14, 0.11]} />
            <meshStandardMaterial color="#c5a16b" metalness={0.9} roughness={0.24} />
          </mesh>
        ))}
        {/* Inside warm ivory endpaper */}
        <mesh position={[1.28, 0, -0.048]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[2.42, 3.26]} />
          <meshStandardMaterial color="#f6efdf" roughness={0.92} />
        </mesh>
      </group>
    </group>
  );
}

export function RealisticBook3D({
  opening,
  reducedMotion = false,
}: {
  opening: boolean;
  reducedMotion?: boolean;
}) {
  return (
    <div className="relative w-full h-[min(50dvh,420px)] sm:h-[min(56dvh,470px)] md:h-[500px] min-h-[250px] select-none touch-pan-y">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.35, 5.55], fov: 36 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.16,
        }}
      >
        <Environment resolution={256} frames={1} environmentIntensity={0.82}>
          <Lightformer
            form="rect"
            intensity={2.9}
            position={[7, 5, 6]}
            rotation={[0, -Math.PI / 3, 0]}
            scale={[8, 12, 1]}
            color="#ffeed0"
          />
          <Lightformer
            form="ring"
            intensity={1.9}
            position={[0, 8, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={10}
            color="#f6e4bc"
          />
          <Lightformer
            form="rect"
            intensity={1.35}
            position={[-8, 1, 2]}
            rotation={[0, Math.PI / 2.4, 0]}
            scale={[10, 10, 1]}
            color="#123b30"
          />
          <Lightformer
            form="rect"
            intensity={0.9}
            position={[5, -5, 2]}
            rotation={[0, 0, 0]}
            scale={[10, 6, 1]}
            color="#542d36"
          />
        </Environment>

        <ambientLight intensity={0.38} color="#d6dfd9" />
        <directionalLight
          position={[4.5, 6, 5]}
          intensity={1.7}
          color="#fff1d6"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-4, 1, 2]} intensity={0.55} color="#123b30" />
        <pointLight position={[0, -2.2, 3]} intensity={0.9} color="#c5a16b" distance={8} />
        <pointLight position={[2.8, -1.5, -1]} intensity={0.65} color="#542d36" distance={7} />

        {!reducedMotion && <FloatingDustMotes count={36} />}
        <RealisticBookMesh opening={opening} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
