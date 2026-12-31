/**
 * ZagrosContours — a quiet topographic line field for the hero.
 * Pure inline SVG + CSS; decorative only. Lines drift slowly and stop entirely
 * under prefers-reduced-motion (see v23.css).
 */
const RIDGES = [
  'M-60 520 C 180 430, 300 470, 470 380 S 760 300, 980 360 S 1280 300, 1500 210',
  'M-60 560 C 200 470, 320 505, 490 420 S 780 340, 1000 398 S 1300 340, 1520 250',
  'M-60 600 C 220 510, 340 545, 510 462 S 800 382, 1020 436 S 1320 380, 1540 292',
  'M-60 640 C 240 552, 360 585, 530 504 S 820 424, 1040 476 S 1340 420, 1560 334',
  'M-60 690 C 260 600, 380 632, 550 552 S 840 470, 1060 520 S 1360 464, 1580 380',
  'M-60 740 C 280 650, 400 680, 570 600 S 860 516, 1080 566 S 1380 510, 1600 428',
];

export default function ZagrosContours() {
  return (
    <div className="zagros" aria-hidden="true">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false">
        <g className="zagros__lines">
          {RIDGES.map((d, i) => (
            <path key={i} d={d} style={{ animationDelay: `${i * -3.2}s` }} />
          ))}
        </g>
      </svg>
    </div>
  );
}
