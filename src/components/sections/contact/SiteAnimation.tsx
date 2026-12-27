/* A building site that draws itself on a loop. Desktop only (see contact.css).
   "d" is the line, "at" is when it starts, in seconds, so it builds in order. */
const lines = [
  // ground
  { d: "M0 478 H1440", at: 0 },
  // house: walls, roof, chimney, door, windows
  { d: "M90 478 V330 H390 V478", at: 0.6 },
  { d: "M65 345 L240 215 L415 345", at: 1.6 },
  { d: "M130 297 V238 H165 V271", at: 2.4 },
  { d: "M215 478 V390 H265 V478", at: 2.8 },
  { d: "M125 365 H185 V420 H125 Z M155 365 V420", at: 3.1 },
  { d: "M295 365 H355 V420 H295 Z M325 365 V420", at: 3.4 },
  // apartment block
  { d: "M520 478 V250 H720 V478", at: 1.2 },
  { d: "M520 326 H720 M520 402 H720", at: 2.2 },
  { d: "M550 268 h40 v36 h-40 z M650 268 h40 v36 h-40 z", at: 3.0 },
  { d: "M550 344 h40 v36 h-40 z M650 344 h40 v36 h-40 z", at: 3.3 },
  { d: "M550 420 h40 v36 h-40 z M650 420 h40 v36 h-40 z", at: 3.6 },
];

/* The crane is drawn separately so it can be positioned as one piece */
const crane = [
  // crane mast and lattice
  { d: "M1240 478 V90 M1275 478 V90", at: 0.4 },
  {
    d: "M1240 478 L1275 428 L1240 378 L1275 328 L1240 278 L1275 228 L1240 178 L1275 128 L1240 90",
    at: 1.4,
  },
  // crane jib, counterweight and cables
  { d: "M940 90 H1370 M940 115 H1370 M940 90 V115", at: 2.0 },
  { d: "M1330 115 h40 v34 h-40 z", at: 2.8 },
  { d: "M1257 40 L975 90 M1257 40 L1350 90 M1257 40 V90", at: 3.0 },
];

const draw = (line: { d: string; at: number }) => (
  <path
    key={line.d}
    className="site-line"
    d={line.d}
    pathLength={1}
    style={{ animationDelay: `${line.at}s` }}
  />
);

export default function SiteAnimation() {
  return (
    <svg
      className="contact-site"
      viewBox="0 0 1440 480"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden
    >
      {lines.map(draw)}

      <g transform="translate(-480 0)">
        {crane.map(draw)}

        {/* Trolley travels along the jib while the load swings */}
        <g className="site-trolley">
          <g className="site-hook">
            <path d="M1010 115 V170 M985 197 L1010 170 L1035 197" />
            <rect
              x="975"
              y="197"
              width="70"
              height="36"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
