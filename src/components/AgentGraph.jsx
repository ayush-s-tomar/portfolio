import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const NODES_DESKTOP = 42; // drop these first if you see frame drops
const NODES_MOBILE = 26;
const CONNECT_DIST = 2.6;
const CONNECT_DIST_SQ = CONNECT_DIST * CONNECT_DIST;
const LINES_PER_NODE = 8;
const BOUNDS = { x: 5, y: 3, z: 2 };

const rand = (spread) => (Math.random() - 0.5) * spread;

function Graph({ count }) {
  const groupRef = useRef();
  const pointsRef = useRef();
  const linesRef = useRef();

  const nodes = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        pos: new Vector3(rand(10), rand(6), rand(4)),
        vel: new Vector3(rand(0.004), rand(0.004), rand(0.004)),
      })),
    [count]
  );

  const maxLines = count * LINES_PER_NODE;
  const positions = useMemo(() => new Float32Array(count * 3), [count]);
  const linePositions = useMemo(() => new Float32Array(maxLines * 2 * 3), [maxLines]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const { pos, vel } = nodes[i];
      pos.add(vel);
      if (Math.abs(pos.x) > BOUNDS.x) vel.x *= -1;
      if (Math.abs(pos.y) > BOUNDS.y) vel.y *= -1;
      if (Math.abs(pos.z) > BOUNDS.z) vel.z *= -1;
      positions[i * 3] = pos.x;
      positions[i * 3 + 1] = pos.y;
      positions[i * 3 + 2] = pos.z;
    }
    if (pointsRef.current) pointsRef.current.geometry.attributes.position.needsUpdate = true;

    let lineIdx = 0;
    for (let i = 0; i < count && lineIdx < maxLines; i++) {
      for (let j = i + 1; j < count && lineIdx < maxLines; j++) {
        if (nodes[i].pos.distanceToSquared(nodes[j].pos) < CONNECT_DIST_SQ) {
          const o = lineIdx * 6;
          linePositions[o] = nodes[i].pos.x;
          linePositions[o + 1] = nodes[i].pos.y;
          linePositions[o + 2] = nodes[i].pos.z;
          linePositions[o + 3] = nodes[j].pos.x;
          linePositions[o + 4] = nodes[j].pos.y;
          linePositions[o + 5] = nodes[j].pos.z;
          lineIdx++;
        }
      }
    }
    // Stale tail entries are never drawn, so no need to zero them: drawRange covers it.
    if (linesRef.current) {
      linesRef.current.geometry.attributes.position.needsUpdate = true;
      linesRef.current.geometry.setDrawRange(0, lineIdx * 2);
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.05) * 0.15;
      groupRef.current.rotation.x = Math.cos(t * 0.04) * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#29f6c6" size={0.065} sizeAttenuation transparent opacity={0.85} />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={maxLines * 2} array={linePositions} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial color="#6c7bff" transparent opacity={0.22} />
      </lineSegments>
    </group>
  );
}

export default function AgentGraph() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const reduceMotion = useReducedMotion();
  const [count] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? NODES_MOBILE : NODES_DESKTOP
  );

  // 'demand' renders a single static frame. Used when the visitor prefers
  // reduced motion, and while the hero is scrolled out of view (saves GPU).
  const frameloop = inView && !reduceMotion ? 'always' : 'demand';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="absolute inset-0"
      aria-hidden="true"
    >
      <Canvas camera={{ position: [0, 0, 7], fov: 55 }} dpr={[1, 1.5]} frameloop={frameloop}>
        <Graph count={count} />
      </Canvas>
    </motion.div>
  );
}
