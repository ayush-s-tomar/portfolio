import { useEffect, useRef } from 'react';

export default function AmbientBackdrop() {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const moveGlow = (event) => {
      glow.style.setProperty('--pointer-x', `${event.clientX}px`);
      glow.style.setProperty('--pointer-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', moveGlow, { passive: true });
    return () => window.removeEventListener('pointermove', moveGlow);
  }, []);

  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div className="ambient-orb ambient-orb-violet" />
      <div className="ambient-orb ambient-orb-mint" />
      <div ref={glowRef} className="ambient-pointer-glow" />
      <div className="ambient-grain" />
    </div>
  );
}
