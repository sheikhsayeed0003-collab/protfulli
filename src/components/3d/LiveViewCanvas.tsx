"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import { Suspense, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { track3DInteraction, trackViewItem } from "@/utils/gtm";

const COLORS = ["#1ec8b0", "#ffb020", "#3de0c0", "#0ea5e9"];

function LiveOrb({
  color,
  modelName,
}: {
  color: string;
  modelName: string;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const lastEmit = useRef(0);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += 0.004;
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;

    const now = Date.now();
    if (now - lastEmit.current > 1800) {
      lastEmit.current = now;
      track3DInteraction(modelName, "auto_rotate", {
        rotationY: mesh.current.rotation.y,
      });
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.7}>
      <mesh
        ref={mesh}
        scale={1.45}
        onClick={() =>
          track3DInteraction(modelName, "hotspot_click", { target: "orb" })
        }
        onPointerDown={() =>
          track3DInteraction(modelName, "drag_start", { target: "orb" })
        }
      >
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.2}
          roughness={0.2}
          metalness={0.65}
          distort={0.32}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

export function LiveViewCanvas() {
  const modelName = "iot-live-orb";
  const [colorIndex, setColorIndex] = useState(0);
  const color = COLORS[colorIndex];
  const dpr = useMemo(() => [1, 1.5] as [number, number], []);

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#061525]/shadow-[0_0_80px_rgba(66,41,194,0.25)] backdrop-blur-xl md:h-[520px]">
      <Canvas dpr={dpr} camera={{ position: [0, 0, 4.2], fov: 42 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <directionalLight position={[4, 3, 2]} intensity={1.15} />
          <LiveOrb color={color} modelName={modelName} />
          <Environment preset="city" />
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            onEnd={() =>
              track3DInteraction(modelName, "orbit_end", { color })
            }
          />
        </Suspense>
      </Canvas>

      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-t from-[var(--bg)]/95 to-transparent p-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-white/55">3D Live View</p>
          <p className="text-sm text-white/85">Drag to rotate · track interactions</p>
        </div>
        <div className="flex gap-2">
          {COLORS.map((c, i) => (
            <button
              key={c}
              type="button"
              aria-label={`Color ${i + 1}`}
              className="h-7 w-7 rounded-full border border-white/30"
              style={{ background: c }}
              onClick={() => {
                setColorIndex(i);
                track3DInteraction(modelName, "color_change", { color: c });
                trackViewItem({
                  id: `orb-${i}`,
                  name: `Live Orb ${c}`,
                  category: "3D",
                  price: 0,
                });
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
