import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

// POPEYE magazine style constants
const POPEYE = {
  colors: {
    primary: '#1A1A1A',
    background: '#F7F4EE',
    cream: '#E8E0D0',
    muted: '#B5A89A',
    accent: '#D4563A',
  },
  typography: {
    headline: { fontFamily: "'DM Sans', sans-serif", fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' as const },
    body: { fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 400 },
  },
  overlay: {
    cover: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.45) 100%)',
    content: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.75) 100%)',
  },
};

const FADE_IN = 9;
const TITLE_IN = 15;
const BODY_IN = 24;
const FADE_OUT = 15;

interface CardProps {
  durationInFrames: number;
}

export const Card01: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const tagOpacity = interpolate(frame, [TITLE_IN - 6, TITLE_IN + 6], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [24, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <Img
        src={staticFile("card-01.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* POPEYE warm overlay — heavier at bottom for text legibility */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.82) 100%)",
        }}
      />

      {/* Top label */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 72,
          opacity: tagOpacity,
        }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 28,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: POPEYE.colors.accent,
          }}
        >
          NEW ARRIVAL
        </span>
      </div>

      {/* Brand mark */}
      <div
        style={{
          position: "absolute",
          top: 72,
          right: 72,
          opacity: tagOpacity,
        }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 26,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.55)",
          }}
        >
          GAIA
        </span>
      </div>

      {/* Main text block — lower 35% of canvas */}
      <div
        style={{
          position: "absolute",
          bottom: 90,
          left: 72,
          right: 72,
        }}
      >
        {/* Accent line */}
        <div
          style={{
            width: 48,
            height: 3,
            background: POPEYE.colors.accent,
            marginBottom: 28,
            opacity: titleOpacity,
          }}
        />

        {/* Main headline */}
        <h2
          style={{
            fontFamily: "'Noto Serif KR', serif",
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.2,
            color: "#FAFAFA",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            margin: 0,
            marginBottom: 20,
          }}
        >
          피칸파이
        </h2>

        {/* Sub copy */}
        <p
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 36,
            fontWeight: 300,
            color: "rgba(247,244,238,0.88)",
            lineHeight: 1.6,
            opacity: bodyOpacity,
            margin: 0,
          }}
        >
          호두파이 다음은 피칸파이.<br />
          더 달콤하고, 더 고소하게.
        </p>
      </div>

      {/* Page number */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 4,
          color: "rgba(255,255,255,0.35)",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        1 / 2
      </div>
    </AbsoluteFill>
  );
};
