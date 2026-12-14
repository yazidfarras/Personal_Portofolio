import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "../lib/theme";

type Palette = { violet: string; pink: string; aqua: string; ink: string };

function InkObject({ palette, reduced }: { palette: Palette; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);

  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const px = state.pointer.x;
    const py = state.pointer.y;
    target.set(-py * 0.5, px * 0.7, 0);
    g.rotation.x += (target.x - g.rotation.x) * Math.min(1, delta * 3);
    g.rotation.y += (target.y - g.rotation.y) * Math.min(1, delta * 3);

    if (shell.current && !reduced) {
      shell.current.rotation.y += delta * 0.22;
      shell.current.rotation.z += delta * 0.07;
    }
  });

  return (
    <group ref={group}>
      <Float speed={reduced ? 0 : 1.4} rotationIntensity={reduced ? 0 : 0.35} floatIntensity={reduced ? 0 : 0.6}>
        {/* outer printed wireframe */}
        <mesh ref={shell}>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshBasicMaterial color={palette.violet} wireframe transparent opacity={0.75} />
        </mesh>

        {/* inner ink blob */}
        <mesh scale={0.92}>
          <icosahedronGeometry args={[1.1, 3]} />
          <meshStandardMaterial
            color={palette.pink}
            roughness={0.42}
            metalness={0.05}
            flatShading
            transparent
            opacity={0.92}
          />
        </mesh>

        {/* aqua core */}
        <mesh scale={0.34}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color={palette.aqua} roughness={0.2} metalness={0.15} />
        </mesh>

        {/* orbiting registration dots */}
        <OrbitDot radius={2.05} speed={reduced ? 0 : 0.5} offset={0} palette={palette.aqua} />
        <OrbitDot radius={2.35} speed={reduced ? 0 : -0.34} offset={2.1} palette={palette.violet} />
      </Float>
    </group>
  );
}

function OrbitDot({
  radius,
  speed,
  offset,
  palette,
}: {
  radius: number;
  speed: number;
  offset: number;
  palette: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t * 1.3) * 0.7, Math.sin(t) * radius);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.07, 16, 16]} />
      <meshBasicMaterial color={palette} />
    </mesh>
  );
}

export function HeroScene({ className = "" }: { className?: string }) {
  const { theme } = useTheme();
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const palette: Palette =
    theme === "dark"
      ? { violet: "#A79BFF", pink: "#FF9DBB", aqua: "#7FDDD5", ink: "#EDE9F5" }
      : { violet: "#6C5CE7", pink: "#FF7AA2", aqua: "#4FB8B1", ink: "#221F2C" };

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={reduced ? "demand" : "always"}
      >
        <ambientLight intensity={theme === "dark" ? 0.85 : 1.1} />
        <directionalLight position={[4, 5, 6]} intensity={2.2} color="#FFF6EC" />
        <pointLight position={[-5, -3, 2]} intensity={theme === "dark" ? 12 : 6} color={palette.violet} />
        <InkObject palette={palette} reduced={reduced} />
      </Canvas>
    </div>
  );
}
