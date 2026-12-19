import { useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const NODE_COUNT = 42;
const MAX_LINK_DISTANCE = 0.48;
const BOUNDS = { x: 0.9, y: 0.72, z: 0.48 };

function makeNodes() {
  // Seeded placement keeps the hero composition stable across visits and tests.
  let seed = 23;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  return Array.from({ length: NODE_COUNT }, () => ({
    x: (random() - 0.5) * BOUNDS.x * 2,
    y: (random() - 0.5) * BOUNDS.y * 2,
    z: (random() - 0.5) * BOUNDS.z * 2,
    vx: (random() - 0.5) * 0.045,
    vy: (random() - 0.5) * 0.035,
    vz: (random() - 0.5) * 0.025,
  }));
}

export default function AgentGraph() {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const inView = useInView(hostRef);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !host || !context) return undefined;

    const nodes = makeNodes();
    let width = 0;
    let height = 0;
    let frameId = 0;
    let previousTime = 0;

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const draw = (time) => {
      const elapsed = previousTime ? Math.min((time - previousTime) / 1000, 0.04) : 0;
      previousTime = time;
      const animate = inView && !reduceMotion;

      if (animate) {
        nodes.forEach((node) => {
          node.x += node.vx * elapsed;
          node.y += node.vy * elapsed;
          node.z += node.vz * elapsed;
          if (Math.abs(node.x) > BOUNDS.x) node.vx *= -1;
          if (Math.abs(node.y) > BOUNDS.y) node.vy *= -1;
          if (Math.abs(node.z) > BOUNDS.z) node.vz *= -1;
        });
      }

      context.clearRect(0, 0, width, height);
      const angleY = animate ? Math.sin(time * 0.00005) * 0.15 : 0;
      const angleX = animate ? Math.cos(time * 0.00004) * 0.06 : 0;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const points = nodes.map((node) => {
        const rotatedX = node.x * cosY + node.z * sinY;
        const rotatedZ = -node.x * sinY + node.z * cosY;
        const rotatedY = node.y * cosX - rotatedZ * sinX;
        const perspective = 1 / (1 + rotatedZ * 0.12);
        return {
          x: width / 2 + rotatedX * width * 0.47 * perspective,
          y: height / 2 + rotatedY * height * 0.46 * perspective,
        };
      });

      context.beginPath();
      context.strokeStyle = 'rgba(108, 123, 255, 0.3)';
      context.lineWidth = 0.9;
      let links = 0;
      const maxLinks = NODE_COUNT * 8;
      for (let i = 0; i < nodes.length && links < maxLinks; i += 1) {
        for (let j = i + 1; j < nodes.length && links < maxLinks; j += 1) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dz = nodes[i].z - nodes[j].z;
          if (dx * dx + dy * dy + dz * dz > MAX_LINK_DISTANCE * MAX_LINK_DISTANCE) continue;
          context.moveTo(points[i].x, points[i].y);
          context.lineTo(points[j].x, points[j].y);
          links += 1;
        }
      }
      context.stroke();

      context.fillStyle = 'rgba(41, 246, 198, 0.82)';
      points.forEach((point) => {
        context.beginPath();
        context.arc(point.x, point.y, 1.7, 0, Math.PI * 2);
        context.fill();
      });

      if (animate) frameId = window.requestAnimationFrame(draw);
    };

    const resizeAndRedraw = () => {
      resize();
      if (!inView || reduceMotion) draw(0);
    };

    resize();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resizeAndRedraw);
    observer?.observe(host);
    window.addEventListener('resize', resizeAndRedraw);
    draw(0);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer?.disconnect();
      window.removeEventListener('resize', resizeAndRedraw);
    };
  }, [inView, reduceMotion]);

  return (
    <motion.div
      ref={hostRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </motion.div>
  );
}
