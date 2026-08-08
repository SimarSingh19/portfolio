import { useState } from "react";

const accentMap = {
  accent: "var(--accent)",
  mint: "var(--mint)",
  amber: "var(--amber)",
};

function Sketch({ variant, color }) {
  const track = "rgba(244,242,234,0.06)";
  const trackStrong = "rgba(244,242,234,0.1)";

  if (variant === "dashboard") {
    return (
      <svg viewBox="0 0 340 190" width="100%" height="100%" role="img" aria-label="Dashboard interface sketch">
        <rect width="340" height="190" fill="var(--surface-2)" />
        <rect x="0" y="0" width="88" height="190" fill={track} />
        {[18, 42, 66, 90, 114].map((y, i) => (
          <rect key={i} x="16" y={y} width={i === 0 ? 56 : 44} height="8" rx="3" fill={i === 0 ? color : trackStrong} opacity={i === 0 ? 0.9 : 0.7} />
        ))}
        <rect x="104" y="16" width="220" height="26" rx="6" fill={track} />
        <rect x="116" y="25" width="70" height="8" rx="3" fill={trackStrong} />
        <rect x="104" y="54" width="104" height="52" rx="6" fill={track} />
        <rect x="216" y="54" width="108" height="52" rx="6" fill={track} />
        <rect x="116" y="66" width="40" height="7" rx="3" fill={color} opacity="0.85" />
        <rect x="228" y="66" width="40" height="7" rx="3" fill={color} opacity="0.5" />
        <rect x="104" y="118" width="220" height="58" rx="6" fill={track} />
        <polyline points="118,158 140,142 160,150 182,124 204,136 226,116 248,132 270,110 292,122 310,104" fill="none" stroke={color} strokeWidth="2.5" opacity="0.85" />
      </svg>
    );
  }

  if (variant === "booking") {
    return (
      <svg viewBox="0 0 340 190" width="100%" height="100%" role="img" aria-label="Booking calendar interface sketch">
        <rect width="340" height="190" fill="var(--surface-2)" />
        <rect x="16" y="16" width="140" height="10" rx="3" fill={trackStrong} />
        <rect x="16" y="34" width="90" height="7" rx="3" fill={track} />
        <rect x="248" y="18" width="76" height="24" rx="12" fill={color} opacity="0.85" />
        {Array.from({ length: 21 }).map((_, i) => {
          const col = i % 7;
          const row = Math.floor(i / 7);
          const highlight = i === 9 || i === 12;
          return (
            <rect
              key={i}
              x={16 + col * 44}
              y={64 + row * 38}
              width="36"
              height="30"
              rx="6"
              fill={highlight ? color : track}
              opacity={highlight ? 0.8 : 1}
            />
          );
        })}
      </svg>
    );
  }

  if (variant === "shop") {
    return (
      <svg viewBox="0 0 340 190" width="100%" height="100%" role="img" aria-label="Shop grid interface sketch">
        <rect width="340" height="190" fill="var(--surface-2)" />
        <rect x="16" y="16" width="120" height="10" rx="3" fill={trackStrong} />
        <rect x="252" y="14" width="72" height="24" rx="6" fill={color} opacity="0.85" />
        {Array.from({ length: 6 }).map((_, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          return (
            <g key={i} transform={`translate(${16 + col * 106}, ${52 + row * 68})`}>
              <rect width="94" height="48" rx="6" fill={track} />
              <rect y="54" width="60" height="7" rx="3" fill={trackStrong} />
              <rect y="66" width="34" height="7" rx="3" fill={i % 2 === 0 ? color : trackStrong} opacity={i % 2 === 0 ? 0.8 : 1} />
            </g>
          );
        })}
      </svg>
    );
  }

  // "landing" default
  return (
    <svg viewBox="0 0 340 190" width="100%" height="100%" role="img" aria-label="Landing page interface sketch">
      <rect width="340" height="190" fill="var(--surface-2)" />
      <rect x="16" y="16" width="60" height="10" rx="3" fill={trackStrong} />
      {[128, 168, 208].map((x, i) => (
        <rect key={i} x={x} y="19" width="30" height="6" rx="3" fill={track} />
      ))}
      <rect x="270" y="12" width="54" height="20" rx="10" fill={color} opacity="0.85" />
      <rect x="16" y="46" width="308" height="70" rx="8" fill={track} />
      <rect x="32" y="64" width="150" height="12" rx="3" fill={trackStrong} />
      <rect x="32" y="84" width="100" height="7" rx="3" fill={track} />
      <rect x="32" y="100" width="76" height="16" rx="8" fill={color} opacity="0.8" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={16 + i * 106} y="130" width="94" height="44" rx="6" fill={track} />
      ))}
    </svg>
  );
}

export default function SiteFrame({ name, url, variant = "landing", accent = "accent", image }) {
  const color = accentMap[accent] || accentMap.accent;
  const cleanUrl = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="site-frame"
      style={{ "--frame-accent": color }}
    >
      <div className="site-frame__chrome">
        <span className="dot" style={{ background: "#ff5f57" }} />
        <span className="dot" style={{ background: "#febc2e" }} />
        <span className="dot" style={{ background: "#28c840" }} />
        <span className="site-frame__url">{cleanUrl}</span>
      </div>
      <div className="site-frame__body">
        {image ? (
          <img
            className="site-frame__image"
            src={image}
            alt={`${name} website preview`}
          />
        ) : (
          <Sketch variant={variant} color={color} />
        )}
        <div className="site-frame__hover">
          <span>Visit live site</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </a>
  );
}
