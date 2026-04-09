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

interface CompareRowProps {
  label: string;
  left: string;
  right: string;
  opacity: number;
  delay: number;
  frame: number;
}

const CompareRow: React.FC<CompareRowProps> = ({ label, left, right, opacity, delay, frame }) => {
  const rowOpacity = interpolate(frame, [delay, delay + 10], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        marginBottom: 28,
        opacity: rowOpacity * opacity,
      }}
    >
      <span
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "rgba(181,168,154,0.9)",
          marginBottom: 10,
        }}
      >
        {label}
      </span>
      <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
        <div
          style={{
            flex: 1,
            background: "rgba(255,255,255,0.1)",
            borderRadius: 8,
            padding: "14px 20px",
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'Noto Sans KR', sans-serif",
              fontSize: 32,
              fontWeight: 400,
              color: "#F7F4EE",
              lineHeight: 1.4,
            }}
          >
            {left}
          </span>
        </div>
        <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 28 }}>vs</span>
        <div
          style={{
            flex: 1,
            background: "rgba(212,86,58,0.18)",
            borderRadius: 8,
            padding: "14px 20px",
            textAlign: "center",
            border: "1px solid rgba(212,86,58,0.4)",
          }}
        >
          <span
            style={{
              fontFamily: "'Noto Sans KR', sans-serif",
              fontSize: 32,
              fontWeight: 500,
              color: "#F7F4EE",
              lineHeight: 1.4,
            }}
          >
            {right}
          </span>
        </div>
      </div>
    </div>
  );
};

export const Card02: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [24, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <Img
        src={staticFile("card-02.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* Warm dark overlay — heavier at bottom */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(10,8,5,0.35) 0%, rgba(10,8,5,0.55) 35%, rgba(10,8,5,0.90) 65%, rgba(10,8,5,0.97) 100%)",
        }}
      />

      {/* Top label */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 72,
          opacity: titleOpacity,
        }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 26,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.45)",
          }}
        >
          GAIA
        </span>
      </div>

      {/* Content block */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 72,
          right: 72,
        }}
      >
        {/* Section tag */}
        <div
          style={{
            opacity: titleOpacity,
            marginBottom: 20,
          }}
        >
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: POPEYE.colors.accent,
            }}
          >
            WALNUT vs PECAN
          </span>
        </div>

        {/* Headline */}
        <h2
          style={{
            fontFamily: "'Noto Serif KR', serif",
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1.25,
            color: "#FAFAFA",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            margin: 0,
            marginBottom: 36,
          }}
        >
          두 파이의 결정적 차이
        </h2>

        {/* Comparison rows */}
        <CompareRow label="식감" left="바삭·고소" right="촉촉·쫀득" opacity={bodyOpacity} delay={BODY_IN} frame={frame} />
        <CompareRow label="단맛" left="은은한 단맛" right="진한 달콤함" opacity={bodyOpacity} delay={BODY_IN + 8} frame={frame} />
        <CompareRow label="가격" left="합리적" right="프리미엄" opacity={bodyOpacity} delay={BODY_IN + 16} frame={frame} />

        {/* CTA */}
        <div
          style={{
            marginTop: 32,
            opacity: interpolate(frame, [BODY_IN + 24, BODY_IN + 36], [0, 1], { extrapolateRight: "clamp" }) * bodyOpacity,
          }}
        >
          <p
            style={{
              fontFamily: "'Noto Sans KR', sans-serif",
              fontSize: 32,
              fontWeight: 300,
              color: "rgba(247,244,238,0.75)",
              lineHeight: 1.55,
              margin: 0,
            }}
          >
            당신의 선택은 어느 쪽인가요?
          </p>
        </div>
      </div>

      {/* Page number */}
      <div
        style={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 4,
          color: "rgba(255,255,255,0.3)",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        2 / 2
      </div>
    </AbsoluteFill>
  );
};
