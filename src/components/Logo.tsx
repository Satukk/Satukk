/** Logo: koyu temada beyaz yazili (logo_kapali), acik temada siyah yazili (logo_acik) SVG. */
export function Logo({ height = 36, label }: { height?: number; label: string }) {
  const w = Math.round(height * 4.25);
  return (
    <span className="logo" style={{ height }}>
      <img className="logo-dark" src="/logo/logo_kapali.svg" width={w} height={height} alt={label} loading="lazy" decoding="async" />
      <img className="logo-light" src="/logo/logo_acik.svg" width={w} height={height} alt="" aria-hidden="true" loading="lazy" decoding="async" />
    </span>
  );
}
