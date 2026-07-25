import { Suspense, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Bounds, Html, OrbitControls, useGLTF } from "@react-three/drei";

function Loader() {
  return (
    <Html center>
      <div className="px-3 py-2 rounded-xl border border-white/10 bg-black/60 text-zinc-200 text-sm">
        Loading 3D model…
      </div>
    </Html>
  );
}

function CenteredModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const group = useRef<THREE.Group>(null);

  const cloned = useMemo(() => scene.clone(true), [scene]);

  useLayoutEffect(() => {
    if (!group.current) return;

    // Compute bounds
    const box = new THREE.Box3().setFromObject(group.current);
    const center = box.getCenter(new THREE.Vector3());

    // Center the model at origin
    group.current.position.x += -center.x;
    group.current.position.y += -center.y;
    group.current.position.z += -center.z;

    // Optional: sit on "ground"
    const box2 = new THREE.Box3().setFromObject(group.current);
    const minY = box2.min.y;
    group.current.position.y += -minY;
  }, [cloned]);

  return (
    <group ref={group}>
      <primitive object={cloned} />
    </group>
  );
}


export default function ThreeModel({ url }: { url: string }) {
  return (
    <div className="w-full h-[55vh] min-h-[420px]">
      <Canvas
        className="w-full h-full"
        dpr={[1, 1.5]}
        camera={{ fov: 42, near: 0.01, far: 5000 }}
      >
        <color attach="background" args={["#070908"]} />

        <hemisphereLight args={["#dffcff", "#16120d", 1.5]} />
        <directionalLight position={[6, 6, 6]} intensity={2.2} />
        <directionalLight position={[-6, 2, -4]} intensity={0.7} color="#67e8f9" />

        <Suspense fallback={<Loader />}>
          <Bounds fit clip observe margin={1.25}>
            <CenteredModel url={url} />
          </Bounds>
        </Suspense>

        <OrbitControls
          makeDefault
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.7}
        />
      </Canvas>
    </div>
  );
}
