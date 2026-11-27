/** A camera aperture: JARVIS's avatar. Spins while it is thinking. */
export function Aperture({ size = 28, spin = false }: { size?: number; spin?: boolean }) {
  const blades = Array.from({ length: 6 }, (_, i) => i * 60);
  return (
    <svg className={`aperture ${spin ? 'spin' : ''}`} width={size} height={size} viewBox="-50 -50 100 100" aria-hidden="true">
      <circle r="46" fill="none" stroke="currentColor" strokeWidth="6" />
      {blades.map((a) => (
        <path key={a} d="M0 -40 L34.6 -20 L10 -8 Z" transform={`rotate(${a})`} fill="currentColor" opacity={0.9} />
      ))}
    </svg>
  );
}
