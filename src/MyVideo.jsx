import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  Series,
  interpolate,
  interpolateColors,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const DATE = 'March 12, 2026';

const headlines = [
  {
    label: '01',
    text: 'UK troops at Iraq base shot down Iranian drones',
    sub: '— Defence Secretary John Healey',
    accent: '#e63946',
  },
  {
    label: '02',
    text: 'What on earth is going on with the oil price?',
    sub: '',
    accent: '#f4a261',
  },
  {
    label: '03',
    text: 'Suspect dead after ramming vehicle into Jewish temple in Michigan',
    sub: '',
    accent: '#e76f51',
  },
  {
    label: '04',
    text: 'Winners, Sinners & record breakers',
    sub: '17 fun facts about this year\'s Oscars',
    accent: '#2a9d8f',
  },
  {
    label: '05',
    text: 'Boy charged over stabbing of teenage girl at Norfolk school',
    sub: '',
    accent: '#457b9d',
  },
];

const SLIDE_DURATION = 150; // 5 s @ 30 fps
const TITLE_DURATION = 150;

/* ─── helpers ─────────────────────────────────────────────────── */

function useFadeSpring(delay = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ fps, frame: frame - delay, config: { damping: 14, mass: 0.6 } });
}

/* ─── animated ticker bar at bottom ────────────────────────────── */

function TickerBar({ accent }) {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const progress = interpolate(frame, [0, 120], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        height: 6,
        width: progress * width,
        background: accent,
        borderRadius: '0 4px 4px 0',
      }}
    />
  );
}

/* ─── top‑left "LIVE" badge ────────────────────────────────────── */

function LiveBadge({ accent }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = spring({ fps, frame, config: { damping: 12, mass: 0.5 } });
  // pulse every 30 frames
  const pulse = interpolate(frame % 30, [0, 15, 30], [1, 0.3, 1]);
  return (
    <div
      style={{
        position: 'absolute',
        top: 48,
        left: 72,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        opacity,
      }}
    >
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: '50%',
          background: accent,
          opacity: pulse,
          boxShadow: `0 0 12px ${accent}`,
        }}
      />
      <span style={{ color: accent, fontFamily: 'sans-serif', fontSize: 22, fontWeight: 700, letterSpacing: 4 }}>
        LIVE
      </span>
    </div>
  );
}

/* ─── date stamp top‑right ──────────────────────────────────────── */

function DateStamp() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = spring({ fps, frame, config: { damping: 14 } });
  return (
    <div
      style={{
        position: 'absolute',
        top: 48,
        right: 72,
        opacity,
        fontFamily: 'sans-serif',
        fontSize: 22,
        color: 'rgba(255,255,255,0.6)',
        letterSpacing: 2,
      }}
    >
      {DATE}
    </div>
  );
}

/* ─── title slide ───────────────────────────────────────────────── */

function TitleSlide() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ fps, frame, config: { damping: 10, stiffness: 80, mass: 0.8 } });
  const subOpacity = spring({ fps, frame: frame - 18, config: { damping: 14 } });
  const lineWidth = interpolate(frame, [20, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const bg = interpolateColors(frame, [0, TITLE_DURATION], ['#0a0a0a', '#111827']);

  return (
    <AbsoluteFill style={{ background: bg, justifyContent: 'center', alignItems: 'center' }}>
      {/* subtle grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div style={{ textAlign: 'center', zIndex: 1 }}>
        {/* channel name */}
        <div
          style={{
            fontFamily: 'sans-serif',
            fontSize: 22,
            letterSpacing: 10,
            color: 'rgba(255,255,255,0.45)',
            textTransform: 'uppercase',
            marginBottom: 24,
            opacity: subOpacity,
          }}
        >
          Daily Briefing
        </div>

        {/* headline */}
        <div
          style={{
            fontFamily: 'sans-serif',
            fontSize: 112,
            fontWeight: 900,
            color: 'white',
            lineHeight: 1,
            transform: `scale(${logoScale})`,
            transformOrigin: 'center',
          }}
        >
          Today's
          <br />
          <span style={{ color: '#e63946' }}>News</span>
        </div>

        {/* animated divider */}
        <div
          style={{
            margin: '32px auto',
            height: 3,
            width: `${lineWidth * 320}px`,
            background: 'linear-gradient(90deg, #e63946, #f4a261)',
            borderRadius: 2,
          }}
        />

        {/* date */}
        <div
          style={{
            fontFamily: 'sans-serif',
            fontSize: 36,
            color: 'rgba(255,255,255,0.7)',
            letterSpacing: 4,
            opacity: subOpacity,
          }}
        >
          {DATE}
        </div>
      </div>

      {/* bottom ticker strip */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 56,
          background: '#e63946',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 40,
          gap: 24,
        }}
      >
        <span style={{ fontFamily: 'sans-serif', fontSize: 20, fontWeight: 700, color: 'white', letterSpacing: 3 }}>
          BREAKING NEWS
        </span>
        <span style={{ fontFamily: 'sans-serif', fontSize: 18, color: 'rgba(255,255,255,0.85)' }}>
          Top stories for {DATE}
        </span>
      </div>
    </AbsoluteFill>
  );
}

/* ─── headline slide ────────────────────────────────────────────── */

function HeadlineSlide({ label, text, sub, accent }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // slide‑in from left
  const slideX = interpolate(
    spring({ fps, frame, config: { damping: 14, stiffness: 100, mass: 0.7 } }),
    [0, 1],
    [-80, 0]
  );

  const opacity = spring({ fps, frame, config: { damping: 14 } });

  // number counter counts up from 0
  const subOpacity = spring({ fps, frame: frame - 12, config: { damping: 14 } });

  // scale accent bar
  const barScale = interpolate(frame, [6, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });

  // exit: slide out upward in last 20 frames
  const exitY = interpolate(frame, [SLIDE_DURATION - 25, SLIDE_DURATION - 5], [0, -60], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  const exitOpacity = interpolate(frame, [SLIDE_DURATION - 25, SLIDE_DURATION - 5], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bg = interpolateColors(frame, [0, 30], ['#0a0a0a', '#0f172a']);

  return (
    <AbsoluteFill
      style={{
        background: bg,
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingLeft: 120,
        paddingRight: 120,
      }}
    >
      {/* faint background number */}
      <div
        style={{
          position: 'absolute',
          right: 80,
          bottom: 80,
          fontSize: 320,
          fontFamily: 'sans-serif',
          fontWeight: 900,
          color: 'rgba(255,255,255,0.03)',
          lineHeight: 1,
          userSelect: 'none',
        }}
      >
        {label}
      </div>

      <LiveBadge accent={accent} />
      <DateStamp />

      <div
        style={{
          transform: `translateX(${slideX}px) translateY(${exitY}px)`,
          opacity: opacity * exitOpacity,
          maxWidth: 1400,
        }}
      >
        {/* accent bar + story number */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 32 }}>
          <div
            style={{
              width: `${barScale * 6}px`,
              height: 64,
              background: accent,
              borderRadius: 4,
              boxShadow: `0 0 24px ${accent}88`,
            }}
          />
          <span
            style={{
              fontFamily: 'sans-serif',
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 6,
              color: accent,
              textTransform: 'uppercase',
              opacity: subOpacity,
            }}
          >
            Story {label}
          </span>
        </div>

        {/* headline text */}
        <div
          style={{
            fontFamily: 'sans-serif',
            fontSize: 72,
            fontWeight: 800,
            color: 'white',
            lineHeight: 1.15,
            marginBottom: sub ? 28 : 0,
          }}
        >
          {text}
        </div>

        {/* sub text */}
        {sub && (
          <div
            style={{
              fontFamily: 'sans-serif',
              fontSize: 40,
              color: 'rgba(255,255,255,0.55)',
              fontStyle: 'italic',
              opacity: subOpacity,
            }}
          >
            {sub}
          </div>
        )}
      </div>

      <TickerBar accent={accent} />
    </AbsoluteFill>
  );
}

/* ─── root component ────────────────────────────────────────────── */

export const MyVideo = () => {
  return (
    <AbsoluteFill style={{ background: '#0a0a0a' }}>
      {/* Background music throughout */}
      <Audio src={staticFile('audio.mp3')} volume={1} />

      <Series>
        <Series.Sequence durationInFrames={TITLE_DURATION}>
          <TitleSlide />
        </Series.Sequence>

        {headlines.map((h, i) => (
          <Series.Sequence key={i} durationInFrames={SLIDE_DURATION}>
            <HeadlineSlide {...h} />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};
