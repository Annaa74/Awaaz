import type { CSSProperties } from 'react';

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand${compact ? ' brand-compact' : ''}`} aria-label="Awaaz">
      <svg className="brand-mark" viewBox="0 0 48 48" role="img" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="currentColor" opacity=".1" />
        <path d="M10 25h5l3-8 6 17 5-13 3 7h6" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="1.4" opacity=".38" />
      </svg>
      {!compact && <span className="brand-name">awaaz<span className="brand-dot">.</span></span>}
    </span>
  );
}

export function Waveform({ decorative = false }: { decorative?: boolean }) {
  return (
    <span className={`waveform${decorative ? ' waveform-decorative' : ''}`} aria-hidden="true">
      {[14, 22, 34, 19, 29, 12, 25, 38, 18, 30, 13, 23, 35, 16, 27, 11, 20].map((height, i) => (
        <i key={i} style={{ '--bar-height': `${height}px`, '--bar-delay': `${i * 45}ms` } as CSSProperties} />
      ))}
    </span>
  );
}
