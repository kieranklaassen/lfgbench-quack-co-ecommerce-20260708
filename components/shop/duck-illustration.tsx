import { useId } from "react";

export function DuckIllustration({
  hue = 42,
  accent = "#E8DFD0",
  className = "",
  label = "Rubber duck",
}: {
  hue?: number;
  accent?: string;
  className?: string;
  label?: string;
}) {
  const gradientId = `g-${useId().replace(/:/g, "")}`;
  const body = accent;
  const beak = `hsl(${Math.max(20, hue - 10)} 55% 55%)`;
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label={label}
    >
      <defs>
        <radialGradient id={gradientId} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="100%" stopColor={body} />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill={`hsl(${hue} 18% 92%)`} />
      <ellipse cx="100" cy="128" rx="58" ry="42" fill={`url(#${gradientId})`} />
      <circle cx="118" cy="78" r="36" fill={body} />
      <ellipse cx="148" cy="82" rx="18" ry="10" fill={beak} />
      <circle cx="128" cy="70" r="4.5" fill="#1A1A1A" />
      <ellipse cx="72" cy="118" rx="14" ry="10" fill={body} opacity="0.85" />
    </svg>
  );
}
