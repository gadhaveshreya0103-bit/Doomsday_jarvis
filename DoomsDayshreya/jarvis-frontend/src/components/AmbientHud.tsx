import type { CSSProperties } from "react";

type AmbientHudProps = { active: boolean; level: number };

const signalBars = Array.from({ length: 28 }, (_, index) => {
  const norm = index / 27;
  const curve = Math.sin(norm * Math.PI);
  const height = Math.round(18 + curve * 54 + ((index * 31) % 22));
  return {
    x: 24 + index * 19,
    height,
    delay: `${(index % 8) * -0.14}s`,
  };
});

export function AmbientHud({ active, level }: AmbientHudProps) {
  return (
    <div
      className={`ambient-hud ${active ? "is-active" : ""}`}
      style={{ "--audio-level": level } as CSSProperties}
      aria-hidden="true"
    >
      {/* Corner HUD Brackets */}
      <svg className="hud-decorations" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path className="hud-bracket" d="M 4,16 L 4,4 L 16,4" />
        <path className="hud-bracket" d="M 84,4 L 96,4 L 96,16" />
        <path className="hud-bracket" d="M 96,84 L 96,96 L 84,96" />
        <path className="hud-bracket" d="M 16,96 L 4,96 L 4,84" />
      </svg>

      {/* Audio Visualiser Spectrum & Baseline */}
      <svg className="signal-field" viewBox="0 0 580 180" preserveAspectRatio="none">
        <defs>
          <linearGradient id="spectrumGradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ffaa33" stopOpacity="0.4" />
            <stop offset="65%" stopColor="#ffc46a" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#60cff5" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Telemetry baseline */}
        <line className="hud-baseline" x1="16" y1="148" x2="564" y2="148" />

        {/* Calibration ticks */}
        {Array.from({ length: 15 }).map((_, i) => (
          <line
            key={`tick-${i}`}
            className="hud-tick"
            x1={24 + i * 36}
            y1="148"
            x2={24 + i * 36}
            y2="153"
          />
        ))}

        {/* Spectrum bars */}
        {signalBars.map((bar) => (
          <line
            className="signal-line"
            key={bar.x}
            style={{ "--line-delay": bar.delay } as CSSProperties}
            x1={bar.x}
            x2={bar.x}
            y1="146"
            y2={146 - bar.height}
          />
        ))}

        {/* Telemetry nodes */}
        <circle className="hud-node" cx="24" cy="148" r="2.5" />
        <circle className="hud-node active-node" cx="540" cy="148" r="2.5" />
      </svg>

      {/* Telemetry Status Caption */}
      <div className="hud-caption">
        <span className="hud-tag-beacon" />
        <span className="hud-tag-title">AUDIO LINK</span>
        <span className="hud-tag-status">{active ? "ACTIVE SPECTRUM" : "STANDBY"}</span>
      </div>
    </div>
  );
}
