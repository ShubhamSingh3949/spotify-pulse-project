import React from "react";
import { SneakerId } from "../data/pulseData";

interface SneakerStudioArtProps {
  id: SneakerId;
  className?: string;
  showHotspots?: boolean;
  activeHotspot?: string | null;
  onSelectHotspot?: (hotspotId: string) => void;
}

export const SneakerStudioArt: React.FC<SneakerStudioArtProps> = ({
  id,
  className = "",
  showHotspots = false,
  activeHotspot = null,
  onSelectHotspot,
}) => {
  const palette =
    id === "pulse-flow"
      ? {
          bgGlow: "#B6FF3B",
          upperTop: "#F8FAF7",
          upperMid: "#E5ECE4",
          upperLow: "#CBD6CC",
          collar: "#1B221F",
          overlay: "#DFE7DF",
          soleTop: "#EFF3EE",
          soleBottom: "#C6D1C6",
          accent: "#B6FF3B",
          wave: "#141A17",
          lace: "#B6FF3B",
          markBg: "#B6FF3B",
          markText: "#090C0B",
        }
      : id === "pulse-afterhours"
        ? {
            bgGlow: "#1DB954",
            upperTop: "#262C2A",
            upperMid: "#151918",
            upperLow: "#0B0E0D",
            collar: "#090B0A",
            overlay: "#1F2623",
            soleTop: "#2D3532",
            soleBottom: "#141917",
            accent: "#1DB954",
            wave: "#39E576",
            lace: "#1DB954",
            markBg: "#1DB954",
            markText: "#090C0B",
          }
        : {
            bgGlow: "#1DB954",
            upperTop: "#292E2B",
            upperMid: "#171B19",
            upperLow: "#0E1210",
            collar: "#111513",
            overlay: "#212724",
            soleTop: "#DFE5E0",
            soleBottom: "#A5B2A9",
            accent: "#1DB954",
            wave: "#1DB954",
            lace: "#1DB954",
            markBg: "#1DB954",
            markText: "#090C0B",
          };

  const hotspots = [
    { id: "tongue", label: "01", cx: 295, cy: 130 },
    { id: "heel", label: "02", cx: 142, cy: 185 },
    { id: "insole", label: "03", cx: 235, cy: 168 },
    { id: "midsole", label: "04", cx: 368, cy: 256 },
  ];

  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox="0 0 640 360"
        className="h-full w-full drop-shadow-[0_28px_38px_rgba(0,0,0,0.65)]"
        role="img"
        aria-label={`${id} sculpted studio sneaker illustration`}
      >
        <defs>
          <radialGradient id={`glow-${id}`} cx="52%" cy="55%" r="48%">
            <stop offset="0%" stopColor={palette.bgGlow} stopOpacity="0.28" />
            <stop offset="55%" stopColor={palette.bgGlow} stopOpacity="0.06" />
            <stop offset="100%" stopColor="#090C0B" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`upper-${id}`} x1="15%" y1="10%" x2="85%" y2="85%">
            <stop offset="0%" stopColor={palette.upperTop} />
            <stop offset="52%" stopColor={palette.upperMid} />
            <stop offset="100%" stopColor={palette.upperLow} />
          </linearGradient>

          <linearGradient id={`sole-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.soleTop} />
            <stop offset="100%" stopColor={palette.soleBottom} />
          </linearGradient>

          <linearGradient id={`accent-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.accent} />
            <stop offset="100%" stopColor={id === "pulse-flow" ? "#D6FF80" : "#25E066"} />
          </linearGradient>

          <filter id={`soft-shadow-${id}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>

        {/* Studio backdrop glow + ground reflection */}
        <ellipse cx="325" cy="185" rx="260" ry="130" fill={`url(#glow-${id})`} />
        <ellipse
          cx="325"
          cy="304"
          rx="225"
          ry="18"
          fill="#000000"
          opacity="0.72"
          filter={`url(#soft-shadow-${id})`}
        />

        {/* Knit grid texture accents */}
        <g opacity="0.22" stroke={palette.accent} strokeWidth="0.8">
          <line x1="90" y1="295" x2="560" y2="295" />
          <line x1="130" y1="305" x2="520" y2="305" strokeOpacity="0.4" />
        </g>

        {/* Sculpted outsole + propulsion pods */}
        <path
          d="M106 248 C96 268, 108 288, 146 289 L496 289 C535 289, 558 273, 552 252 C547 238, 520 232, 488 232 L138 236 Z"
          fill={`url(#sole-${id})`}
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.2"
        />

        {/* Midsole equalizer air pods */}
        <g>
          <rect x="160" y="254" width="68" height="16" rx="8" fill={id === "pulse-afterhours" ? "#0C1411" : "#111614"} opacity="0.88" />
          <rect x="166" y="258" width="56" height="8" rx="4" fill={`url(#accent-${id})`} opacity={id === "pulse-flow" ? "0.95" : "0.85"} />
          <rect x="332" y="256" width="84" height="12" rx="6" fill={palette.accent} opacity="0.24" />
          {/* Harmonic sole ribs */}
          {[250, 266, 282, 298, 314, 434, 450, 466].map((x, idx) => (
            <rect
              key={x}
              x={x}
              y={idx % 2 === 0 ? 250 : 254}
              width="4"
              height={idx % 2 === 0 ? 22 : 15}
              rx="2"
              fill={palette.accent}
              opacity={id === "pulse-one" ? 0.85 : 0.72}
            />
          ))}
        </g>

        {/* Heel pull loop */}
        <path
          d="M142 140 C124 128, 114 146, 126 164"
          fill="none"
          stroke={`url(#accent-${id})`}
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Main sneaker upper */}
        <path
          d="M138 144 C156 132, 186 116, 232 104 C252 99, 272 110, 292 126 C326 153, 378 175, 442 184 C495 192, 540 206, 546 232 C548 242, 535 247, 502 247 L134 247 C110 247, 107 232, 115 206 Z"
          fill={`url(#upper-${id})`}
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.3"
        />

        {/* Sculpted collar & tongue */}
        <path
          d="M150 137 C176 149, 214 151, 246 130 C266 116, 286 108, 306 115 C312 123, 315 139, 304 151 C272 162, 224 167, 180 160 Z"
          fill={palette.collar}
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />

        {/* Midfoot quarter cage with angled acoustic waveform bars */}
        <path
          d="M225 166 L342 178 L398 228 L208 232 Z"
          fill={palette.overlay}
          opacity="0.9"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />

        {/* Signature Spotify PULSE 3-arc wave motif on quarter panel */}
        <g transform="translate(268, 195) rotate(-8)">
          <path d="M0 -8 Q28 -15, 58 -4" fill="none" stroke={palette.wave} strokeWidth="5.2" strokeLinecap="round" />
          <path d="M3 4 Q27 -2, 52 7" fill="none" stroke={palette.wave} strokeWidth="4.4" strokeLinecap="round" opacity="0.9" />
          <path d="M7 15 Q26 10, 46 17" fill="none" stroke={palette.wave} strokeWidth="3.6" strokeLinecap="round" opacity="0.78" />
        </g>

        {/* Kinetic lacing loops */}
        {[318, 344, 370, 396].map((x, idx) => (
          <g key={x} transform={`translate(${x}, ${142 + idx * 11}) rotate(24)`}>
            <rect x="0" y="0" width="18" height="5.5" rx="2.75" fill={palette.lace} />
            <circle cx="3" cy="2.75" r="1.5" fill="#090C0B" opacity="0.6" />
          </g>
        ))}

        {/* Tongue Audio Badge */}
        <g transform="translate(274, 113) rotate(12)">
          <rect width="38" height="24" rx="6" fill={palette.markBg} />
          <path d="M9 9 Q19 6, 29 10" fill="none" stroke={palette.markText} strokeWidth="2.3" strokeLinecap="round" />
          <path d="M11 13.5 Q19 11, 27 14.5" fill="none" stroke={palette.markText} strokeWidth="2" strokeLinecap="round" />
          <path d="M13 18 Q19 16, 25 18.5" fill="none" stroke={palette.markText} strokeWidth="1.7" strokeLinecap="round" />
        </g>

        {/* Heel TPU Stabilizer + 'P' Wordmark */}
        <g>
          <rect x="122" y="176" width="54" height="52" rx="12" fill={palette.markBg} opacity="0.94" />
          <text
            x="149"
            y="211"
            textAnchor="middle"
            fill={palette.markText}
            fontSize="26"
            fontWeight="800"
            fontFamily="Space Grotesk, Inter, sans-serif"
          >
            P
          </text>
        </g>

        {/* Toe box ventilation micro-dots */}
        <g fill={palette.accent} opacity="0.48">
          {[448, 464, 480, 496].map((cx) =>
            [205, 217].map((cy) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" />)
          )}
        </g>

        {/* Interactive craftsmanship hotspot pins */}
        {showHotspots &&
          hotspots.map((spot) => {
            const selected = activeHotspot === spot.id;
            return (
              <g
                key={spot.id}
                className="cursor-pointer"
                onClick={() => onSelectHotspot?.(spot.id)}
                role="button"
                tabIndex={0}
                aria-label={`Inspect detail ${spot.label}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectHotspot?.(spot.id);
                  }
                }}
              >
                <circle
                  cx={spot.cx}
                  cy={spot.cy}
                  r={selected ? 21 : 17}
                  fill={palette.accent}
                  opacity={selected ? 0.35 : 0.18}
                />
                <circle
                  cx={spot.cx}
                  cy={spot.cy}
                  r="12"
                  fill={selected ? palette.accent : "#090C0B"}
                  stroke={palette.accent}
                  strokeWidth="2"
                />
                <text
                  x={spot.cx}
                  y={spot.cy + 4}
                  textAnchor="middle"
                  fill={selected ? "#090C0B" : "#F5F7F3"}
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {spot.label}
                </text>
              </g>
            );
          })}
      </svg>
    </div>
  );
};

export const ListeningRoomScene: React.FC<{ activeBpm: number }> = ({ activeBpm }) => {
  const barHeights = [34, 62, 48, 86, 70, 96, 54, 88, 66, 92, 44, 74, 58, 84, 42, 68];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#070908] p-5 sm:p-7">
      <svg
        viewBox="0 0 800 420"
        className="w-full h-auto rounded-xl"
        role="img"
        aria-label="Spotify PULSE Listening Room retail concept illustration"
      >
        <defs>
          <linearGradient id="roomFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C110E" />
            <stop offset="100%" stopColor="#050706" />
          </linearGradient>
          <radialGradient id="roomGlow" cx="50%" cy="35%" r="55%">
            <stop offset="0%" stopColor="#1DB954" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#090C0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Architectural matte black backdrop */}
        <rect width="800" height="420" fill="#080B0A" />
        <rect width="800" height="420" fill="url(#roomGlow)" />

        {/* Acoustic slat ribs */}
        {Array.from({ length: 28 }).map((_, i) => (
          <line
            key={i}
            x1={24 + i * 28}
            y1="20"
            x2={24 + i * 28}
            y2="295"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="2"
          />
        ))}

        {/* Soundwave LED Wall Installation */}
        <g transform="translate(150, 62)">
          <rect x="-12" y="-12" width="524" height="148" rx="14" fill="rgba(9,12,11,0.8)" stroke="rgba(29,185,84,0.28)" />
          {barHeights.map((h, i) => {
            const scaled = Math.max(16, Math.min(108, h * (activeBpm / 120)));
            return (
              <rect
                key={i}
                x={14 + i * 31}
                y={62 - scaled / 2}
                width="14"
                height={scaled}
                rx="7"
                fill={i % 3 === 0 ? "#B6FF3B" : "#1DB954"}
                opacity={0.78 + (i % 2) * 0.2}
              />
            );
          })}
        </g>

        {/* Gallery perspective floor */}
        <polygon points="0,295 800,295 800,420 0,420" fill="url(#roomFloor)" />

        {/* Green illuminated floor wayfinding strips */}
        <line x1="95" y1="395" x2="290" y2="298" stroke="#1DB954" strokeWidth="3" strokeOpacity="0.6" />
        <line x1="705" y1="395" x2="510" y2="298" stroke="#1DB954" strokeWidth="3" strokeOpacity="0.6" />

        {/* Floating illuminated pedestals (3 silhouettes) */}
        {[
          { x: 185, label: "PULSE ONE", color: "#1DB954" },
          { x: 400, label: "PULSE FLOW", color: "#B6FF3B" },
          { x: 615, label: "AFTERHOURS", color: "#1DB954" },
        ].map((ped) => (
          <g key={ped.label}>
            <ellipse cx={ped.x} cy="342" rx="68" ry="12" fill={ped.color} opacity="0.2" />
            <rect x={ped.x - 52} y="268" width="104" height="72" rx="8" fill="#111614" stroke="rgba(255,255,255,0.14)" />
            <rect x={ped.x - 52} y="268" width="104" height="4" rx="2" fill={ped.color} />
            {/* Silhouette icon on pedestal */}
            <path
              d={`M${ped.x - 32} 258 C${ped.x - 20} 236, ${ped.x - 4} 238, ${ped.x + 8} 248 L${ped.x + 34} 252 C${ped.x + 40} 258, ${ped.x + 34} 264, ${ped.x + 22} 264 L${ped.x - 28} 264 Z`}
              fill="#F5F7F3"
              opacity="0.92"
            />
            <text
              x={ped.x}
              y="306"
              textAnchor="middle"
              fill="#F5F7F3"
              fontSize="10"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              {ped.label}
            </text>
            <text
              x={ped.x}
              y="322"
              textAnchor="middle"
              fill="#9DA79F"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              QR + HEADPHONES
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#9DA79F]">
        <span className="font-mono-label text-[#1DB954]">SPOTIFY PULSE // POP-UP LISTENING ROOM</span>
        <span>Acoustic wall tuned live to {activeBpm} BPM</span>
      </div>
    </div>
  );
};
