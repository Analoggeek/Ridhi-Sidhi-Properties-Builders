import { PLOT_INDEX, PLOT_COLUMNS, LANDMARKS, findPlot } from '@/lib/plotCatalog';

/* ============================================================
   Native Platinum Plot Map — PDF ki tasveer NAHI hai.
   Poora layout Projects section ke andar SVG se direct banta hai,
   bilkul ORIGINAL map ki tarah: title, roads, park, club house,
   reserve land, informal sectors, har plot number — aur har
   column par uska plot SIZE bada likha hua (jaise original me
   50′ × 70′, 30′ × 50′ chhapa hota hai).
   Canvas: 1000 × 1500 (original map ke proportions).
   Catalog coords PDF-% me hain: x% × 10 = px, y% × 15 = px.
   ============================================================ */

const X = (p) => p * 10;
const Y = (p) => p * 15;

const TEAL_M = new Set(['3', '12', '13', '13A', '14', '14A', '15', '15A']);
const PALE_COLS = new Set(['N-1-26', 'S-1-3', 'S-4-18', 'S-34-36', 'S-19-33', 'T-1-2', 'T-3-17']);

function cellFill(p, isConstruction) {
  if (isConstruction) return '#fde68a';
  if (p.block === 'M' && TEAL_M.has(p.raw)) return '#7dd3d8';
  if (PALE_COLS.has(p.columnId)) return '#eef6e6';
  if (p.block === 'X') return '#eef7ee';
  if (p.block === 'L' || p.block === 'M') return '#fdf3c4';
  return '#f5b921'; /* upper/lower yellow belts (N–W) */
}

/* deterministic park trees */
const TREES = Array.from({ length: 64 }, (_, i) => {
  const parkLower = i >= 32;
  const j = i % 32;
  return {
    cx: 168 + ((j * 47) % 96),
    cy: parkLower ? 712 + ((j * 61) % 225) : 332 + ((j * 61) % 315),
    r: 6 + (j % 4) * 2,
  };
});

function RoadLabel({ x, y, children, rotate = 0, size = 25 }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontSize={size}
      fontWeight={800}
      fill="#1c1c1c"
      letterSpacing="3"
      style={{ pointerEvents: 'none', ...(rotate ? { transform: `rotate(${rotate}deg)`, transformOrigin: `${x}px ${y}px` } : {}) }}
    >
      {children}
    </text>
  );
}

export default function NativePlotMap({
  selectedKey = null,
  constructionPlots = [],
  selectedRectObj = null,
  onPlotClick,
  showText = true,
}) {
  const constructionSet = new Set((constructionPlots || []).map((p) => String(p.plotNumber || '').toUpperCase()));

  const landmark = (id) => LANDMARKS.find((l) => l.id === id);

  const park = landmark('park');
  const parkLower = { x: 15.0, y: 46.2, w: 13.1, h: 17.2 };
  const club = landmark('club');
  const shops = landmark('shops');
  const informal = LANDMARKS.filter((l) => l.id.startsWith('informal'));

  return (
    <svg
      viewBox="0 0 1000 1500"
      className="block h-auto w-full"
      role="img"
      aria-label="Ridhi Sidhi Enclave-2 Platinum layout map — plot size aur numbers ke saath"
      style={{ userSelect: 'none' }}
    >
      {/* outer frame */}
      <rect x="0" y="0" width="1000" height="1500" fill="#2196c9" />
      <rect x="13" y="13" width="974" height="1474" fill="#f3e5bb" />

      {/* ---------- title banner ---------- */}
      <rect x="20" y="20" width="960" height="112" rx="16" fill="#ffffff" />
      <text x="500" y="78" textAnchor="middle" fontSize="62" fontWeight={900} fontFamily="'Arial Black', Arial, sans-serif" style={{ pointerEvents: 'none' }}>
        <tspan fill="#c8102e">RIDHI </tspan>
        <tspan fill="#d9a400">SIDHI</tspan>
        <tspan fill="#2e7d32" letterSpacing="6"> ENCLAVE</tspan>
        <tspan fill="#c8102e">-2</tspan>
      </text>
      <text x="500" y="112" textAnchor="middle" fontSize="27" fontStyle="italic" fontWeight={700} fill="#222" style={{ pointerEvents: 'none' }}>
        An Ultra Modern Residential Township
      </text>
      <rect x="20" y="140" width="960" height="76" fill="#8e0e2e" />
      <text x="508" y="196" textAnchor="middle" fontSize="62" fontWeight={900} letterSpacing="22" fill="#ffd23f" fontFamily="'Arial Black', Arial, sans-serif" style={{ pointerEvents: 'none' }}>
        PLATINUM
      </text>

      {/* township grey base (roads ka negative space) */}
      <rect x={X(3.2)} y={Y(16.2)} width={X(96.8) - X(3.2)} height={Y(97.2) - Y(16.2)} fill="#a3a3a3" />

      {/* ---------- horizontal road bands (labels on grey) ---------- */}
      <RoadLabel x={500} y={Y(17.15)}>ROAD 60′ WIDE</RoadLabel>
      <RoadLabel x={500} y={Y(44.85)}>60′ WIDE</RoadLabel>
      <RoadLabel x={500} y={Y(69.7)}>ROAD 80′ WIDE</RoadLabel>
      <RoadLabel x={500} y={Y(86.55)}>ROAD 50′ WIDE</RoadLabel>
      <RoadLabel x={500} y={Y(96.85)} size={21}>ROAD 30′ WIDE</RoadLabel>

      {/* ---------- vertical road labels ---------- */}
      <RoadLabel x={X(13.1)} y={Y(41)} rotate={-90} size={24}>ROAD 60′ WIDE</RoadLabel>
      <RoadLabel x={X(29.3)} y={Y(34)} rotate={-90} size={21}>50′ WIDE</RoadLabel>
      <RoadLabel x={X(54.2)} y={Y(29)} rotate={-90} size={19}>ROAD 40′ WIDE</RoadLabel>
      <RoadLabel x={X(77)} y={Y(29)} rotate={-90} size={19}>ROAD 40′ WIDE</RoadLabel>
      <RoadLabel x={X(89.6)} y={Y(58)} rotate={-90} size={19}>ROAD 40′ WIDE</RoadLabel>

      {/* L series chhote road cuts (original map ki tarah) */}
      <RoadLabel x={X(8)} y={Y(32.9)} size={11}>ROAD 45′ WIDE</RoadLabel>
      <RoadLabel x={X(8)} y={Y(49.1)} size={11}>ROAD 30′ WIDE</RoadLabel>
      <RoadLabel x={X(8)} y={Y(59.4)} size={11}>ROAD 30′ WIDE</RoadLabel>

      {/* ---------- park (upper + lower) ---------- */}
      {[park, parkLower].map((r, i) => (
        <rect key={i} x={X(r.x)} y={Y(r.y)} width={X(r.w)} height={Y(r.h)} fill="#5da244" stroke="#3d7a2e" strokeWidth="1.5" style={{ pointerEvents: 'none' }} />
      ))}
      {TREES.map((t, i) => (
        <circle key={i} cx={t.cx} cy={t.cy} r={t.r} fill={i % 3 === 0 ? '#2e7d32' : '#79b657'} opacity="0.9" style={{ pointerEvents: 'none' }} />
      ))}
      <path d={`M ${X(16)} ${Y(24)} C ${X(24)} ${Y(29)}, ${X(18)} ${Y(34)}, ${X(25)} ${Y(40)}`} fill="none" stroke="#f3e5bb" strokeWidth="7" opacity="0.85" style={{ pointerEvents: 'none' }} />
      <path d={`M ${X(25)} ${Y(48)} C ${X(18)} ${Y(53)}, ${X(24)} ${Y(58)}, ${X(19)} ${Y(62)}`} fill="none" stroke="#f3e5bb" strokeWidth="7" opacity="0.85" style={{ pointerEvents: 'none' }} />
      <RoadLabel x={X(21.5)} y={Y(32.5)} rotate={-90} size={26}>PARK</RoadLabel>

      {/* roundabout */}
      <g style={{ pointerEvents: 'none' }}>
        <ellipse cx={X(21.5)} cy={Y(45.6)} rx={X(7)} ry={Y(1.7)} fill="#a3a3a3" />
        <circle cx={X(21.5)} cy={Y(45.6)} r="17" fill="#2e7d32" />
      </g>

      {/* ---------- club house ---------- */}
      <g style={{ pointerEvents: 'none' }}>
        <rect x={X(club.x)} y={Y(club.y)} width={X(club.w)} height={Y(club.h)} fill="#cfc4e8" stroke="#8f84b8" strokeWidth="1.5" />
        <rect x={X(club.x)} y={Y(club.y + club.h - 0.5)} width={X(club.w)} height={Y(0.5)} fill="#d92323" />
        <text x={X(club.x + club.w / 2)} y={Y(club.y + 2.2)} textAnchor="middle" fontSize="30" fontWeight={800} fill="#241f31" letterSpacing="4">CLUB</text>
        <text x={X(club.x + club.w / 2)} y={Y(club.y + 4.1)} textAnchor="middle" fontSize="30" fontWeight={800} fill="#241f31" letterSpacing="4">HOUSE</text>
      </g>

      {/* ---------- reserve land ×2 ---------- */}
      {[
        { x: 36.1, y: 49.4, w: 5.2, h: 5.8 },
        { x: 42.7, y: 49.4, w: 10.2, h: 5.8 },
      ].map((r, i) => (
        <g key={i} style={{ pointerEvents: 'none' }}>
          <rect x={X(r.x)} y={Y(r.y)} width={X(r.w)} height={Y(r.h)} fill="#f7f0d0" stroke="#cbbf8f" strokeWidth="1.2" />
          <text x={X(r.x + r.w / 2)} y={Y(r.y + 2.4)} textAnchor="middle" fontSize="21" fontWeight={800} fill="#3a3423">RESERVE</text>
          <text x={X(r.x + r.w / 2)} y={Y(r.y + 3.9)} textAnchor="middle" fontSize="21" fontWeight={800} fill="#3a3423">LAND</text>
        </g>
      ))}

      {/* ---------- red shop strip (park north) ---------- */}
      <g style={{ pointerEvents: 'none' }}>
        <rect x={X(shops.x)} y={Y(shops.y)} width={X(shops.w)} height={Y(shops.h)} fill="#d92323" />
        <text x={X(shops.x + shops.w / 2)} y={Y(shops.y + 0.85)} textAnchor="middle" fontSize="19" fontWeight={800} fill="#fff">12′ × 40′</text>
        <text x={X(shops.x + shops.w / 2)} y={Y(shops.y + 1.7)} textAnchor="middle" fontSize="19" fontWeight={800} fill="#fff">12′ × 35′</text>
      </g>

      {/* ---------- informal sectors (laal blocks) ---------- */}
      {informal.map((l) => (
        <g key={l.id} style={{ pointerEvents: 'none' }}>
          <rect x={X(l.x)} y={Y(l.y)} width={X(l.w)} height={Y(l.h)} fill="#d92323" />
          <text x={X(l.x + l.w / 2)} y={Y(l.y + Math.min(0.75, l.h * 0.48))} textAnchor="middle" fontSize={l.w > 8 ? 17 : 13} fontWeight={800} fill="#fff">
            INFORMAL SECTOR
          </text>
          <text x={X(l.x + l.w / 2)} y={Y(l.y + Math.min(1.45, l.h * 0.85))} textAnchor="middle" fontSize={l.w > 8 ? 15 : 12} fontWeight={700} fill="#ffe1e1">
            {l.name.split('—')[1]?.trim()}
          </text>
        </g>
      ))}

      {/* ---------- red frontage strips (upper belt bottom) ---------- */}
      {[
        [42.9, 48.1], [55.0, 60.2], [66.9, 72.0], [78.6, 83.7], [90.3, 95.4], [36.1, 41.3],
      ].map(([x1, x2], i) => (
        <rect key={i} x={X(x1)} y={Y(43.55)} width={X(x2 - x1)} height={Y(1.05)} fill="#d92323" style={{ pointerEvents: 'none' }} />
      ))}

      {/* ---------- plot cells (number right side ki taraf, original jaisa) ---------- */}
      {PLOT_INDEX.map((p) => {
        const x = X(p.x);
        const y = Y(p.y);
        const w = Math.max(2, X(p.w));
        const h = Math.max(2, Y(p.h));
        const isConstruction = constructionSet.has(p.key);
        const isSelected = selectedKey === p.key;
        const fontSize = Math.min(24, Math.max(6, h * 0.6));
        return (
          <g
            key={p.key}
            onClick={onPlotClick ? () => onPlotClick(p) : undefined}
            style={onPlotClick ? { cursor: 'pointer' } : undefined}
          >
            <rect
              className="native-plot"
              x={x}
              y={y}
              width={w}
              height={h}
              fill={cellFill(p, isConstruction)}
              stroke={isSelected ? '#e11d48' : isConstruction ? '#b45309' : '#7a7a7a'}
              strokeWidth={isSelected ? 3 : isConstruction ? 2.2 : 0.7}
            />
            {showText && (
              <text
                x={x + w * 0.68}
                y={y + h / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={fontSize}
                fontWeight={700}
                fill="#262626"
                textLength={Math.min(w * 0.6, p.display.length * fontSize * 0.66)}
                lengthAdjust="spacingAndGlyphs"
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {p.display}
              </text>
            )}
          </g>
        );
      })}

      {/* ---------- plot SIZE har column par (original map ki tarah bada rotated) ---------- */}
      {showText && PLOT_COLUMNS.map((c) => {
        const colWpx = X(c.x2 - c.x1);
        const colHpx = Y(c.y2 - c.y1);
        if (colHpx < 130 || !c.size) return null;
        const cx = X((c.x1 + c.x2) / 2);
        const cy = Y((c.y1 + c.y2) / 2);
        const fontSize = Math.min(26, Math.max(13, colWpx * 0.42));
        const estLen = c.size.length * fontSize * 0.72;
        if (colHpx < estLen + 24) return null;
        return (
          <text
            key={`size-${c.id}`}
            x={cx}
            y={cy}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={fontSize}
            fontWeight={900}
            fill="#141414"
            letterSpacing="2"
            transform={`rotate(-90 ${cx} ${cy})`}
            style={{
              pointerEvents: 'none',
              userSelect: 'none',
              paintOrder: 'stroke',
              stroke: 'rgba(255,255,255,0.75)',
              strokeWidth: Math.max(2, fontSize * 0.22),
              strokeLinejoin: 'round',
            }}
          >
            {c.size}
          </text>
        );
      })}

      {/* ---------- 🔨 construction hammer (SVG ke andar — vector zoom par crisp) ---------- */}
      <defs>
        <pattern id="scaffoldHatch" width="11" height="11" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <rect width="11" height="11" fill="rgba(217,119,6,0.20)" />
          <line x1="0" y1="0" x2="0" y2="11" stroke="#d97706" strokeWidth="3" opacity="0.55" />
        </pattern>
      </defs>
      {(constructionPlots || []).map((cp) => {
        const cat = findPlot(cp.plotNumber);
        const r = cat || cp;
        const x = X(r.x);
        const y = Y(r.y);
        const w = Math.max(16, X(r.w));
        const h = Math.max(12, Y(r.h));
        const cx = x + w / 2;
        const labelFs = Math.max(13, w * 0.34);
        const hammerFs = Math.max(30, w * 1.05);
        const label = `🔨 ${cp.plotNumber}`;
        const pillW = label.length * labelFs * 0.72 + 18;
        const pillH = labelFs * 1.55;
        const pillY = y - hammerFs - pillH - 8;
        return (
          <g key={cp.id} style={{ pointerEvents: 'none' }}>
            <rect x={x} y={y} width={w} height={h} rx="3" fill="url(#scaffoldHatch)" stroke="#b45309" strokeWidth="2.6" />
            <rect x={cx - pillW / 2} y={pillY} width={pillW} height={pillH} rx={pillH / 2} fill="#b45309" stroke="#ffffff" strokeWidth="2" />
            <text x={cx} y={pillY + pillH / 2} textAnchor="middle" dominantBaseline="central" fontSize={labelFs} fontWeight={800} fill="#ffffff">
              {label}
            </text>
            <text
              className="hammer-swing-svg"
              x={cx + w * 0.22}
              y={y - 4}
              textAnchor="middle"
              fontSize={hammerFs}
              style={{ filter: 'drop-shadow(0 3px 4px rgba(0,0,0,0.4))' }}
            >
              🔨
            </text>
          </g>
        );
      })}

      {/* ---------- search kiya hua plot: marching border ---------- */}
      {selectedRectObj && (
        <g style={{ pointerEvents: 'none' }}>
          <rect
            className="plot-march"
            x={X(selectedRectObj.x)}
            y={Y(selectedRectObj.y)}
            width={Math.max(14, X(selectedRectObj.w))}
            height={Math.max(10, Y(selectedRectObj.h))}
            rx="3"
            fill="rgba(225,29,72,0.13)"
            stroke="#e11d48"
            strokeWidth="3"
            strokeDasharray="12 7"
          />
          <text
            x={X(selectedRectObj.x + selectedRectObj.w / 2)}
            y={Y(selectedRectObj.y) - 14}
            textAnchor="middle"
            fontSize="17"
            fontWeight={800}
            fill="#e11d48"
            style={{ paintOrder: 'stroke', stroke: 'rgba(255,255,255,0.9)', strokeWidth: 4, strokeLinejoin: 'round' }}
          >
            📍 {selectedRectObj.display}
          </text>
        </g>
      )}

      {/* ---------- disclaimer ---------- */}
      <g style={{ pointerEvents: 'none' }}>
        <rect x="20" y="1452" width="960" height="32" fill="#f3e5bb" />
        <text x="500" y="1473" textAnchor="middle" fontSize="14.5" fontWeight={700} fill="#333">
          THIS MAP IS A PRESENTATION AND NOT A LEGAL DOCUMENT. ALL DRAWINGS, AMENITIES AND FACILITIES SHOWN IN THIS MAP ARE SUBJECT TO CHANGE.
        </text>
      </g>
    </svg>
  );
}
