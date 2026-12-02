import { useId } from "react";

export default function Logo({ className = "h-10 w-10" }: { className?: string }) {
  const id = useId().replace(/[:]/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Kspm Music">
      <defs>
        <linearGradient id={`kspm-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1ED760" />
          <stop offset="1" stopColor="#0f8a40" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="#04120a" />
      <rect x="4" y="4" width="56" height="56" rx="12" fill={`url(#kspm-${id})`} />
      <path
        d="M26.5 44.5V22l16-4.5V40"
        fill="none"
        stroke="#04120a"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="21.8" cy="44.8" rx="5.2" ry="4.1" fill="#04120a" />
      <ellipse cx="37.8" cy="40.3" rx="5.2" ry="4.1" fill="#04120a" />
    </svg>
  );
}

/** Bare double-eighth-note glyph (inherits currentColor). */
export function NoteGlyph({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M26.5 44.5V22l16-4.5V40"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="21.8" cy="44.8" rx="5.2" ry="4.1" fill="currentColor" />
      <ellipse cx="37.8" cy="40.3" rx="5.2" ry="4.1" fill="currentColor" />
    </svg>
  );
}
