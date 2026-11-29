/**
 * AuroraBackground — decorative animated gradient blobs.
 *
 * Pure CSS animation (no JS, no re-renders). Blobs are blurred,
 * pointer-events-none, and marked aria-hidden. Respects
 * prefers-reduced-motion via the global CSS rule.
 */
export function AuroraBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="aurora-blob animate-aurora"
        style={{
          top: "-12%",
          left: "-8%",
          width: "42rem",
          height: "42rem",
          background: "oklch(0.66 0.21 295 / 45%)",
        }}
      />
      <div
        className="aurora-blob animate-aurora"
        style={{
          top: "-6%",
          right: "-10%",
          width: "38rem",
          height: "38rem",
          background: "oklch(0.72 0.2 335 / 38%)",
          animationDelay: "-6s",
        }}
      />
      <div
        className="aurora-blob animate-aurora"
        style={{
          bottom: "-18%",
          left: "28%",
          width: "40rem",
          height: "40rem",
          background: "oklch(0.78 0.13 210 / 34%)",
          animationDelay: "-12s",
        }}
      />
    </div>
  );
}
