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
 * with stamped antique champagne-gold border and serif typography.
 */
function createCoverTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  // Rich dark emerald leather base gradient
  const grad = ctx.createLinearGradient(0, 0, 768, 1024);
  grad.addColorStop(0, "#144035");
  grad.addColorStop(0.5, "#0e2f27");
  grad.addColorStop(1, "#091f1a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 1024);

  // Fine leather grain speckles
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * 768;
    const y = Math.random() * 1024;
    ctx.fillStyle =
      Math.random() > 0.5
        ? "rgba(255, 240, 200, 0.025)"
        : "rgba(0, 0, 0, 0.09)";
    ctx.fillRect(x, y, 2, 2);
  }

  // Outer antique gold double border
  ctx.strokeStyle = "#c6a46a";
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, 672, 928);

  ctx.strokeStyle = "rgba(198, 164, 106, 0.58)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(66, 66, 636, 892);

  // Minimal corner geometric accents
  const corners = [
    [66, 66, 1, 1],
    [702, 66, -1, 1],
    [66, 958, 1, -1],
    [702, 958, -1, -1],
  ];
  ctx.strokeStyle = "#c6a46a";
  ctx.lineWidth = 2;
  corners.forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 40);
    ctx.lineTo(cx + dx * 40, cy + dy * 40);
    ctx.lineTo(cx + dx * 40, cy);
    ctx.stroke();
  });

  // Top year mark
  ctx.fillStyle = "#c6a46a";
  ctx.textAlign = "center";
  ctx.font = "600 22px Georgia, serif";
  ctx.fillText("·  2027  ·", 384, 175);

  // Main stamped title
  const foil = ctx.createLinearGradient(180, 320, 588, 520);
  foil.addColorStop(0, "#f3dfb4");
  foil.addColorStop(0.5, "#c6a46a");
  foil.addColorStop(1, "#e5c88f");
  ctx.fillStyle = foil;

  ctx.font = "400 72px Georgia, serif";
  ctx.fillText("A Little Letter", 384, 395);
  ctx.font = "italic 56px Georgia, serif";
  ctx.fillText("of Appreciation", 384, 470);

  // Center gold divider
  ctx.strokeStyle = "#c6a46a";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(250, 535);
  ctx.lineTo(518, 535);
  ctx.stroke();

  // Recipient
  ctx.fillStyle = "#f5ebd7";
  ctx.font = "italic 40px Georgia, serif";
  ctx.fillText("For Sharfa Ma'am", 384, 625);

  // Bottom author line
  ctx.fillStyle = "#c6a46a";
  ctx.font = "500 24px Georgia, serif";
  ctx.fillText("WRITTEN BY ARYAN", 384, 865);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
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

    // Pull camera back slightly on portrait phones so the full book fits with margin
    const baseZ = isPortrait ? 6.9 : 5.75;
    const camZ = opening ? (isPortrait ? 4.2 : 3.2) : baseZ;
    const camX = opening ? 0.0 : pointer.x * (isPortrait ? 0.16 : 0.35);
    const camY = opening ? 0.12 : pointer.y * (isPortrait ? 0.1 : 0.2) + 0.24;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, dt * 2.2);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, dt * 2.4);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, dt * 2.4);
    camera.lookAt(0, 0, 0);

    if (bookRef.current) {
      const floatY = reducedMotion ? 0 : Math.sin(t * 0.85) * 0.07;
      const targetRotY = opening ? 0.0 : reducedMotion ? -0.32 : -0.26 + Math.sin(t * 0.42) * 0.14;
      const targetRotX = opening ? 0.12 : 0.14;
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
        <meshStandardMaterial color="#0d2c24" roughness={0.62} metalness={0.14} />
      </mesh>

      {/* Rounded sculpted spine with raised gold bands */}
      <mesh position={[-1.28, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.14, 3.42, 0.65]} />
        <meshStandardMaterial color="#0a231d" roughness={0.58} metalness={0.18} />
      </mesh>
      {[-1.15, -0.58, 0, 0.58, 1.15].map((y) => (
        <mesh key={y} position={[-1.355, y, 0]}>
          <boxGeometry args={[0.015, 0.055, 0.56]} />
          <meshStandardMaterial color="#c6a46a" metalness={0.92} roughness={0.22} />
        </mesh>
      ))}

      {/* Realistic warm ivory layered page block */}
      <mesh position={[-0.03, 0, -0.02]} receiveShadow castShadow>
        <boxGeometry args={[2.42, 3.24, 0.44]} />
        <meshStandardMaterial color="#f5ebd7" roughness={0.9} metalness={0.02} />
      </mesh>

      {/* Subtle gilded fore-edge page lines */}
      {[-0.17, -0.1, -0.03, 0.04, 0.11, 0.17].map((z) => (
        <mesh key={z} position={[1.182, 0, z]}>
          <boxGeometry args={[0.008, 3.2, 0.01]} />
          <meshStandardMaterial color="#d8bc86" roughness={0.45} metalness={0.55} />
        </mesh>
      ))}

      {/* Hinged Front Leather Hardcover with metallic gold stamped cover texture */}
      <group ref={coverRef} position={[-1.26, 0, 0.24]}>
        <mesh position={[1.28, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.56, 3.42, 0.09]} />
          <meshStandardMaterial
            color="#0e2f27"
            roughness={0.56}
            metalness={0.16}
          />
        </mesh>
        {/* Front stamped cover plate */}
        <mesh position={[1.28, 0, 0.048]}>
          <planeGeometry args={[2.52, 3.38]} />
          <meshStandardMaterial
            map={coverTexture}
            roughness={0.44}
            metalness={0.28}
          />
        </mesh>
        {/* Inside warm ivory endpaper */}
        <mesh position={[1.28, 0, -0.048]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[2.42, 3.26]} />
          <meshStandardMaterial color="#f5ebd7" roughness={0.92} />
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
    <div className="relative w-full h-[min(52dvh,420px)] sm:h-[min(58dvh,480px)] md:h-[520px] min-h-[250px] select-none touch-pan-y">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.35, 5.75], fov: 36 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <Environment resolution={256} frames={1} environmentIntensity={0.8}>
          <Lightformer
            form="rect"
            intensity={2.8}
            position={[7, 5, 6]}
            rotation={[0, -Math.PI / 3, 0]}
            scale={[8, 12, 1]}
            color="#ffebcb"
          />
          <Lightformer
            form="ring"
            intensity={1.9}
            position={[0, 8, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={10}
            color="#f3dfb4"
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            position={[-8, 1, 2]}
            rotation={[0, Math.PI / 2.4, 0]}
            scale={[10, 10, 1]}
            color="#477d70"
          />
        </Environment>

        <ambientLight intensity={0.4} color="#c7d8d1" />
        <directionalLight
          position={[4.5, 6, 5]}
          intensity={1.65}
          color="#fff1d6"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-4, 1, 2]} intensity={0.55} color="#477d70" />
        <pointLight position={[0, -2, 3]} intensity={0.85} color="#c6a46a" distance={8} />

        <RealisticBookMesh opening={opening} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
