import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

type PreviewAngle = "front" | "side" | "top" | "detail";
type PreviewLight = "daylight" | "warm" | "midnight";

const angles: Record<PreviewAngle, [number, number, number]> = {
  front: [0.08, 0, 0],
  side: [0.1, -0.65, 0],
  top: [-0.38, 0.18, 0],
  detail: [0.2, 0.42, 0],
};

const lights: Record<PreviewLight, string> = {
  daylight: "#eaf0ff",
  warm: "#fff1df",
  midnight: "#1d2c63",
};

function AbstractObject({
  angle,
  spin,
  light,
  roomBackdrop,
}: {
  angle: PreviewAngle;
  spin: boolean;
  light: PreviewLight;
  roomBackdrop: boolean;
}) {
  const object = useRef<Group>(null);

  useFrame((_, delta) => {
    if (object.current && spin) object.current.rotation.y += delta * 0.35;
  });

  return (
    <>
      <color attach="background" args={[roomBackdrop ? "#e5e9f2" : lights[light]]} />
      <ambientLight intensity={1.3} />
      <directionalLight color="#ffffff" intensity={3} position={[3, 5, 4]} />
      <pointLight color="#0037B0" intensity={18} position={[-3, 0, 2]} />
      <group ref={object} rotation={angles[angle]} position={[0, 0.2, 0]}>
        <mesh castShadow position={[0, 0.1, 0]}>
          <icosahedronGeometry args={[0.78, 1]} />
          <meshStandardMaterial
            color={roomBackdrop ? "#b7c4ff" : "#0037b0"}
            roughness={0.28}
            metalness={0.42}
          />
        </mesh>
        <mesh rotation={[0.25, 0.4, 0]} scale={[1.45, 0.52, 1.45]}>
          <torusGeometry args={[0.9, 0.018, 8, 96]} />
          <meshStandardMaterial color="#0f766e" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh rotation={[1.05, 0.1, 0.35]} scale={[1.7, 0.45, 1.7]}>
          <torusGeometry args={[0.85, 0.012, 8, 96]} />
          <meshStandardMaterial color="#b7c4ff" metalness={0.65} roughness={0.25} />
        </mesh>
        <mesh position={[0.94, 0.36, 0.1]}>
          <sphereGeometry args={[0.09, 18, 18]} />
          <meshStandardMaterial color="#ffb59c" emissive="#7f2500" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[-0.92, -0.3, -0.12]}>
          <sphereGeometry args={[0.065, 18, 18]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>
      <mesh position={[0, -1.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.35, 1.5, 0.14, 64]} />
        <meshStandardMaterial color={roomBackdrop ? "#d9d9e5" : "#ffffff"} metalness={0.18} roughness={0.42} />
      </mesh>
    </>
  );
}

interface SpatialPreviewProps {
  angle: PreviewAngle;
  spin: boolean;
  light: PreviewLight;
  roomBackdrop: boolean;
}

export function SpatialPreview({
  angle,
  spin,
  light,
  roomBackdrop,
}: SpatialPreviewProps) {
  return (
    <div
      aria-label="Abstract 3D spatial preview; this is not a manufacturer product model"
      className="h-full min-h-72 overflow-hidden rounded-xl"
      role="img"
    >
      <Canvas
        camera={{ position: [0, 0.5, 4.2], fov: 40 }}
        dpr={[1, 1.5]}
        fallback={
          <div className="flex h-full min-h-72 items-center justify-center bg-light-surface-container-low p-6 text-center text-sm text-light-on-surface-variant">
            3D preview is unavailable in this browser. Use the illustrative
            product card and controls instead.
          </div>
        }
      >
        <AbstractObject
          angle={angle}
          light={light}
          roomBackdrop={roomBackdrop}
          spin={spin}
        />
      </Canvas>
    </div>
  );
}
