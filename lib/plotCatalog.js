/* ============================================================
   Ridhi Sidhi Enclave-2 "PLATINUM" — Plot Catalog
   Source: "Ridhi-sidhi 2nd platinum-4.pdf" (CorelDRAW layout map,
   single page 2400 × 3600). Every plot number below was read
   column-by-column from that map. Coordinates (x1,x2,y1,y2) are
   percentages of the map image, measured on a 5% grid overlay —
   used only to fly/zoom the viewer to a searched plot and to
   pre-fill the admin click-position. Admin-placed construction
   plots always use their own saved (x, y, w, h).

   Numbering logic read from the map:
   - L-1..31, M-1..33 (+A), X-1..318 (+A) are single-series columns.
   - Letter blocks (N,O,P,Q,R upper · S,T middle · U,V,W lower)
     are numbered 1..N across their two columns; the oval letter
     markers printed on the map appear on both columns of a block.
   ============================================================ */

const asc = (prefix, from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => `${prefix}-${from + i}`).map((s) => s.replace(`${prefix}-`, ''));

const desc = (from, to) =>
  Array.from({ length: from - to + 1 }, (_, i) => String(from - i));

const range = (from, to) => asc('', from, to);

/* Column definition:
   block  — letter/series prefix printed for the plots ("L","M","X","N"...)
   plots  — raw plot numbers in TOP → BOTTOM order as printed
   x1..y2 — column bounds as % of map image (2400×3600)
*/
export const PLOT_COLUMNS = [
  /* ---------- L series (west edge, park road side) ---------- */
  { id: 'L-a', block: 'L', label: 'L Series', zone: 'West · 60′ road, park side', size: '50′ × 70′', road: '60′ wide road', x1: 4.3, x2: 11.7, y1: 17.8, y2: 32.4, plots: range(1, 9) },
  { id: 'L-b', block: 'L', label: 'L Series', zone: 'West · 60′ road, park side', size: '50′ × 70′', road: '60′ / 45′ wide road', x1: 4.3, x2: 11.7, y1: 33.0, y2: 48.4, plots: range(10, 18) },
  { id: 'L-c', block: 'L', label: 'L Series', zone: 'West · 60′ road, park side', size: '45′ × 70′', road: '60′ / 30′ wide road', x1: 4.3, x2: 11.7, y1: 49.2, y2: 58.9, plots: range(19, 24) },
  { id: 'L-d', block: 'L', label: 'L Series', zone: 'West · Club House side', size: '40′ × 70′', road: '60′ / 30′ wide road', x1: 4.3, x2: 11.7, y1: 59.7, y2: 68.8, plots: range(25, 31) },

  /* ---------- M series (east of park) ---------- */
  {
    id: 'M-up', block: 'M', label: 'M Series', zone: 'Park east · 50′ road', size: '40′ × 70′', road: '50′ wide road',
    x1: 30.8, x2: 36.1, y1: 17.8, y2: 44.3,
    plots: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '13A', '14', '14A', '15', '15A', '16', '16A'],
  },
  { id: 'M-low-a', block: 'M', label: 'M Series', zone: 'Park east · 50′ road', size: '50′ × 70′', road: '50′ / 60′ wide road', x1: 30.8, x2: 36.1, y1: 45.6, y2: 49.3, plots: ['17', '18'] },
  { id: 'M-low-b', block: 'M', label: 'M Series', zone: 'Park east · Reserve Land side', size: '40′ × 52′6″', road: '50′ wide road', x1: 30.8, x2: 36.1, y1: 49.4, y2: 55.2, plots: ['19', '20', '21', '22'] },
  { id: 'M-low-c', block: 'M', label: 'M Series', zone: 'Park east · 50′ road', size: '40′ × 70′', road: '50′ / 80′ wide road', x1: 30.8, x2: 36.1, y1: 55.3, y2: 68.8, plots: range(23, 33) },

  /* ---------- N block starts beside M (30′ × 60′) ---------- */
  { id: 'N-1-26', block: 'N', label: 'Block N', zone: 'Upper belt · 40′ road', size: '30′ × 60′', road: '40′ wide road', x1: 36.1, x2: 41.3, y1: 17.8, y2: 44.3, plots: range(1, 26) },
  { id: 'N-27-52', block: 'N', label: 'Block N', zone: 'Upper belt · 40′ road', size: '30′ × 60′', road: '40′ wide road', x1: 42.9, x2: 48.1, y1: 17.8, y2: 43.7, plots: desc(52, 27) },

  /* ---------- S & T middle blocks (around Reserve Land) ---------- */
  { id: 'S-1-3', block: 'S', label: 'Block S', zone: 'Middle · Reserve Land side', size: '35′ × 60′', road: '40′ wide road', x1: 36.1, x2: 41.3, y1: 45.6, y2: 49.3, plots: range(1, 3) },
  { id: 'S-4-18', block: 'S', label: 'Block S', zone: 'Middle · Reserve Land side', size: '30′ × 60′', road: '40′ / 80′ wide road', x1: 36.1, x2: 41.3, y1: 55.3, y2: 68.8, plots: range(4, 18) },
  { id: 'S-34-36', block: 'S', label: 'Block S', zone: 'Middle · Reserve Land side', size: '30′ × 60′', road: '40′ wide road', x1: 42.7, x2: 47.9, y1: 45.6, y2: 49.3, plots: ['36', '35', '34'] },
  { id: 'S-19-33', block: 'S', label: 'Block S', zone: 'Middle · Reserve Land side', size: '30′ × 60′', road: '40′ / 80′ wide road', x1: 42.7, x2: 47.9, y1: 55.3, y2: 68.8, plots: desc(33, 19) },
  { id: 'T-1-2', block: 'T', label: 'Block T', zone: 'Middle · 40′ road corner', size: '27′ × 35′', road: '40′ wide road', x1: 53.0, x2: 54.7, y1: 45.6, y2: 49.3, plots: ['1', '2'] },
  { id: 'T-3-17', block: 'T', label: 'Block T', zone: 'Middle · Reserve Land side', size: '30′ × 60′', road: '40′ / 80′ wide road', x1: 47.9, x2: 53.0, y1: 55.3, y2: 68.8, plots: range(3, 17) },

  /* ---------- Upper yellow belt : O, P, Q, R ---------- */
  { id: 'O-1-25', block: 'O', label: 'Block O', zone: 'Upper belt · 60′ road side', size: '30′ × 55′', road: '60′ / 40′ wide road', x1: 48.1, x2: 53.4, y1: 17.8, y2: 43.7, plots: range(1, 25) },
  { id: 'O-26-50', block: 'O', label: 'Block O', zone: 'Upper belt · 40′ road', size: '30′ × 50′', road: '40′ wide road', x1: 55.0, x2: 60.2, y1: 17.8, y2: 43.7, plots: desc(50, 26) },
  { id: 'P-1-25', block: 'P', label: 'Block P', zone: 'Upper belt · 60′ road side', size: '30′ × 50′', road: '60′ / 40′ wide road', x1: 60.2, x2: 65.4, y1: 17.8, y2: 43.7, plots: range(1, 25) },
  { id: 'P-26-50', block: 'P', label: 'Block P', zone: 'Upper belt · 40′ road', size: '30′ × 50′', road: '40′ wide road', x1: 66.9, x2: 72.0, y1: 17.8, y2: 43.7, plots: desc(50, 26) },
  { id: 'Q-1-25', block: 'Q', label: 'Block Q', zone: 'Upper belt · 60′ road side', size: '30′ × 50′', road: '60′ / 40′ wide road', x1: 72.0, x2: 77.1, y1: 17.8, y2: 43.7, plots: range(1, 25) },
  { id: 'Q-26-50', block: 'Q', label: 'Block Q', zone: 'Upper belt · 40′ road', size: '30′ × 50′', road: '40′ wide road', x1: 78.6, x2: 83.7, y1: 17.8, y2: 43.7, plots: desc(50, 26) },
  { id: 'R-1-25', block: 'R', label: 'Block R', zone: 'Upper belt · 60′ road side', size: '30′ × 50′', road: '60′ / 40′ wide road', x1: 83.7, x2: 88.8, y1: 17.8, y2: 43.7, plots: range(1, 25) },
  { id: 'R-26-50', block: 'R', label: 'Block R', zone: 'Upper belt · east edge', size: '30′ × 50′', road: '40′ wide road', x1: 90.3, x2: 95.4, y1: 17.8, y2: 43.7, plots: desc(50, 26) },

  /* ---------- Lower premium belt : T (18-41), U, V, W ---------- */
  { id: 'T-18-41', block: 'T', label: 'Block T', zone: 'Lower belt · 80′ road front', size: '30′ × 45′', road: '40′ / 80′ wide road', x1: 56.3, x2: 61.3, y1: 45.6, y2: 68.8, plots: desc(41, 18) },
  { id: 'U-1-24', block: 'U', label: 'Block U', zone: 'Lower belt · 80′ road front', size: '30′ × 50′', road: '40′ / 80′ wide road', x1: 61.3, x2: 66.3, y1: 45.6, y2: 68.8, plots: range(1, 24) },
  { id: 'U-25-48', block: 'U', label: 'Block U', zone: 'Lower belt · 80′ road front', size: '30′ × 50′', road: '40′ / 80′ wide road', x1: 67.8, x2: 72.8, y1: 45.6, y2: 68.8, plots: desc(48, 25) },
  { id: 'V-1-24', block: 'V', label: 'Block V', zone: 'Lower belt · 80′ road front', size: '30′ × 50′', road: '40′ / 80′ wide road', x1: 72.8, x2: 77.8, y1: 45.6, y2: 68.8, plots: range(1, 24) },
  { id: 'V-25-47', block: 'V', label: 'Block V', zone: 'Lower belt · 80′ road front', size: '30′ × 50′', road: '40′ / 80′ wide road', x1: 79.3, x2: 84.3, y1: 45.6, y2: 68.8, plots: desc(47, 25) },
  { id: 'W-1-29', block: 'W', label: 'Block W', zone: 'Lower belt · 80′ road front', size: '25′ × 50′', road: '40′ / 80′ wide road', x1: 84.3, x2: 89.3, y1: 45.6, y2: 68.8, plots: range(1, 29) },
  { id: 'W-30-58', block: 'W', label: 'Block W', zone: 'Lower belt · east edge', size: '25′ × 50′', road: '40′ / 80′ wide road', x1: 90.6, x2: 95.7, y1: 45.6, y2: 68.8, plots: desc(58, 30) },

  /* ---------- X series · Tier 1 (below 80′ road) ---------- */
  { id: 'XW1', block: 'X', label: 'X Series', zone: 'South-west · 60′ road', size: '40′ × 70′', road: '60′ wide road', x1: 4.3, x2: 11.7, y1: 71.4, y2: 85.9, plots: desc(318, 308) },
  {
    id: 'XA-L', block: 'X', label: 'X Series', zone: 'South · Informal Sector 48′6″×60′ below', size: '40′ × 80′', road: '60′ / 50′ wide road',
    x1: 14.6, x2: 20.1, y1: 73.3, y2: 85.9, plots: range(286, 295),
  },
  {
    id: 'XA-R', block: 'X', label: 'X Series', zone: 'South · 50′ road', size: '30′ × 70′', road: '50′ wide road',
    x1: 20.1, x2: 25.6, y1: 71.4, y2: 85.9,
    plots: ['285', '284', '283', '282', '281A', '281', '280A', '280', '279A', '279', '278A', '278', '277', '276', '275'],
  },
  {
    id: 'XB-L', block: 'X', label: 'X Series', zone: 'South · 50′ road', size: '30′ × 70′', road: '50′ wide road',
    x1: 29.2, x2: 34.4, y1: 71.4, y2: 85.9,
    plots: ['252', '253', '254', '255', '255A', '256', '256A', '257', '257A', '258', '258A', '259', '260', '261', '262'],
  },
  {
    id: 'XB-R', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 60′', road: '40′ wide road',
    x1: 34.4, x2: 39.9, y1: 71.4, y2: 85.9,
    plots: ['251', '250', '249', '248', '247A', '247', '246A', '246', '245A', '245', '244A', '244', '243A', '243', '242A', '242', '241A', '241'],
  },
  {
    id: 'XC-L', block: 'X', label: 'X Series', zone: 'South · Informal Sector 35′6″×115′ below', size: '25′ × 60′', road: '40′ wide road',
    x1: 42.9, x2: 48.0, y1: 72.8, y2: 85.9,
    plots: ['218', '218A', '219', '219A', '220', '220A', '221', '221A', '222', '222A', '223', '223A', '224', '225', '226', '227', '228'],
  },
  {
    id: 'XC-R', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 55′', road: '40′ wide road',
    x1: 48.0, x2: 53.3, y1: 72.8, y2: 85.9,
    plots: ['217', '216', '215', '214', '213', '212', '211', '210', '209', '208', '207', '206', '205', '204', '203', '202', '201'],
  },
  { id: 'XD-L', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 50′', road: '40′ wide road', x1: 56.3, x2: 61.3, y1: 71.4, y2: 85.9, plots: range(165, 182) },
  { id: 'XD-R', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 50′', road: '40′ wide road', x1: 61.3, x2: 66.4, y1: 71.4, y2: 85.9, plots: desc(164, 147) },
  {
    id: 'XE-L', block: 'X', label: 'X Series', zone: 'South · Informal Sector 41′6″×100′ below', size: '25′ × 50′', road: '40′ wide road',
    x1: 68.6, x2: 73.6, y1: 72.7, y2: 85.9, plots: range(113, 128),
  },
  { id: 'XE-R', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 50′', road: '40′ wide road', x1: 73.6, x2: 78.7, y1: 72.7, y2: 85.9, plots: desc(112, 97) },
  { id: 'XF-L', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 50′', road: '40′ wide road', x1: 79.8, x2: 84.8, y1: 71.4, y2: 85.9, plots: range(59, 76) },
  { id: 'XF-R', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 50′', road: '40′ wide road', x1: 84.8, x2: 89.9, y1: 71.4, y2: 85.9, plots: desc(58, 41) },
  { id: 'XG1', block: 'X', label: 'X Series', zone: 'South-east · 40′ road', size: '25′ × 49′', road: '40′ wide road', x1: 91.0, x2: 95.7, y1: 71.4, y2: 85.9, plots: range(1, 18) },

  /* ---------- X series · Tier 2 (below 50′ road) ---------- */
  { id: 'XW2', block: 'X', label: 'X Series', zone: 'South-west · 60′ road', size: '40′ × 70′', road: '60′ / 30′ wide road', x1: 4.3, x2: 11.7, y1: 87.3, y2: 96.2, plots: desc(307, 302) },
  { id: 'XA2-L', block: 'X', label: 'X Series', zone: 'South · 50′ road', size: '40′ × 80′', road: '50′ / 30′ wide road', x1: 14.6, x2: 20.1, y1: 87.3, y2: 96.2, plots: range(296, 301) },
  {
    id: 'XA2-R', block: 'X', label: 'X Series', zone: 'South · 50′ road', size: '30′ × 70′', road: '50′ wide road',
    x1: 20.1, x2: 25.6, y1: 87.3, y2: 96.2, plots: ['274', '273', '272', '271A', '271', '270A', '270', '269'],
  },
  {
    id: 'XB2-L', block: 'X', label: 'X Series', zone: 'South · 50′ road', size: '30′ × 70′', road: '50′ wide road',
    x1: 29.2, x2: 34.4, y1: 87.3, y2: 96.2, plots: ['263', '264', '265', '265A', '266', '266A', '267', '268'],
  },
  {
    id: 'XB2-R', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 60′', road: '40′ / 30′ wide road',
    x1: 34.4, x2: 39.9, y1: 87.3, y2: 96.2, plots: ['240', '239', '238', '237', '236A', '236', '235A', '235', '234A', '234'],
  },
  {
    id: 'XC2-L', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 60′', road: '40′ wide road',
    x1: 42.9, x2: 48.0, y1: 87.3, y2: 96.2, plots: ['229', '229A', '230', '230A', '231', '231A', '232', '232A', '233', '233A'],
  },
  { id: 'XC2-R', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 55′', road: '40′ / 30′ wide road', x1: 48.0, x2: 53.3, y1: 87.3, y2: 96.2, plots: desc(200, 191) },
  {
    id: 'XD2-L', block: 'X', label: 'X Series', zone: 'South · Informal Sector 55′×100′ below', size: '25′ × 50′', road: '40′ wide road',
    x1: 56.3, x2: 61.3, y1: 88.8, y2: 96.2, plots: range(183, 190),
  },
  { id: 'XD2-R', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 50′', road: '40′ / 30′ wide road', x1: 61.3, x2: 66.4, y1: 88.8, y2: 96.2, plots: desc(146, 139) },
  { id: 'XE2-L', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 50′', road: '40′ wide road', x1: 68.6, x2: 73.6, y1: 87.3, y2: 96.2, plots: range(129, 138) },
  { id: 'XE2-R', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 50′', road: '40′ / 30′ wide road', x1: 73.6, x2: 78.7, y1: 87.3, y2: 96.2, plots: desc(96, 87) },
  { id: 'XF2-L', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 50′', road: '40′ wide road', x1: 79.8, x2: 84.8, y1: 87.3, y2: 96.2, plots: range(77, 86) },
  { id: 'XF2-R', block: 'X', label: 'X Series', zone: 'South · 40′ road', size: '25′ × 50′', road: '40′ / 30′ wide road', x1: 84.8, x2: 89.9, y1: 87.3, y2: 96.2, plots: desc(40, 31) },
  { id: 'XG2', block: 'X', label: 'X Series', zone: 'South-east · 40′ road', size: '25′ × 49′', road: '40′ / 30′ wide road', x1: 91.0, x2: 95.7, y1: 87.3, y2: 96.2, plots: range(21, 30) },
];

/* Landmarks printed on the map (searchable too) */
export const LANDMARKS = [
  { id: 'park', name: 'Central Park / Garden', keywords: ['park', 'garden', 'green'], note: 'Long central park with roundabout — L & M series ke beech me', x: 15.0, y: 21.0, w: 13.1, h: 42.4 },
  { id: 'club', name: 'Club House', keywords: ['club', 'club house', 'clubhouse'], note: 'Park ke south end me', x: 15.0, y: 63.6, w: 13.1, h: 5.0 },
  { id: 'roundabout', name: 'Roundabout', keywords: ['roundabout', 'circle', 'chowk', 'gol'], note: 'Park ke beech me 60′ road junction', x: 14.5, y: 44.3, w: 14.0, h: 3.2 },
  { id: 'reserve', name: 'Reserve Land', keywords: ['reserve', 'reserve land'], note: 'S & T blocks ke beech me do hisso me', x: 36.1, y: 49.4, w: 16.8, h: 5.8 },
  { id: 'shops', name: 'Shops 12′ × 40′ / 12′ × 35′', keywords: ['shop', 'shops', 'dukan', 'commercial'], note: 'Park ke north me 40′ road par (laal block)', x: 15.0, y: 17.6, w: 13.1, h: 2.3 },
  { id: 'informal-1', name: 'Informal Sector — 48′6″ × 60′', keywords: ['informal', 'informal sector'], note: 'X-286 wale block ke upar (laal block)', x: 14.6, y: 71.4, w: 5.5, h: 1.9 },
  { id: 'informal-2', name: 'Informal Sector — 35′6″ × 115′', keywords: ['informal', 'informal sector'], note: 'X-201…228 wale blocks ke upar (laal block)', x: 42.9, y: 71.4, w: 10.4, h: 1.4 },
  { id: 'informal-3', name: 'Informal Sector — 41′6″ × 100′', keywords: ['informal', 'informal sector'], note: 'X-97…128 wale block ke upar (laal block)', x: 68.6, y: 71.4, w: 10.1, h: 1.3 },
  { id: 'informal-4', name: 'Informal Sector — 55′ × 100′', keywords: ['informal', 'informal sector'], note: 'X-139…190 wale block ke upar (laal block)', x: 56.3, y: 87.3, w: 10.1, h: 1.5 },
];

export const MAP_ZONES = [
  {
    id: 'L', title: 'L Series', sub: 'West · Park-facing large plots',
    rangeLabel: 'L-1 se L-31', count: 31, sizes: '40′×70′ se 50′×70′',
    detail: '60′ wide road ke west side me park ke saamne bade plots. L-19…24 = 45′×70′, L-25…31 = 40′×70′.',
  },
  {
    id: 'M', title: 'M Series', sub: 'Park east · 50′ road',
    rangeLabel: 'M-1 se M-33 (+ 13A, 14A, 15A, 16A)', count: 37, sizes: '40′×70′ (M-19…22 = 40′×52′6″)',
    detail: 'Park ke east me 50′ road par. Neeche wala hissa 60′ road ke baad, Club House side tak.',
  },
  {
    id: 'ST', title: 'S & T Blocks', sub: 'Middle · Reserve Land ke paas',
    rangeLabel: 'S-1…36 · T-1…17', count: 53, sizes: '30′×60′ / 35′×60′',
    detail: 'Do Reserve Land plots ke dono taraf. Row ke hisaab se seedha 80′ road tak access.',
  },
  {
    id: 'NR', title: 'N–R Upper Belt', sub: 'Upar wala peela belt · 60′ road',
    rangeLabel: 'N-1…52 · O/P/Q/R-1…50', count: 252, sizes: '30′×50′ se 30′×60′',
    detail: 'Top 60′ road aur beech wali 60′ road ke beech, har block ke beech 40′ roads. Neeche laal strips = main-road shops frontage.',
  },
  {
    id: 'TW', title: 'T–W Lower Belt', sub: '80′ road front · premium belt',
    rangeLabel: 'T-18…41 · U-1…48 · V-1…47 · W-1…58', count: 177, sizes: '25′×50′ se 30′×50′',
    detail: '80′ wide main road par seedha front. W-30…58 east edge par 25′×50′ plots.',
  },
  {
    id: 'X', title: 'X Series', sub: 'South · sabse bada hissa',
    rangeLabel: 'X-1 se X-318 (+ A variants)', count: 349, sizes: '25′×49′ se 40′×80′',
    detail: '80′ road ke neeche do tiers (beech me 50′ road, neeche 30′ road). 4 laal Informal Sector blocks isi hisse me hain.',
  },
];

export const PLATINUM_STATS = {
  totalPlots: 899,
  roads: ['80′ wide main road', '60′ wide roads', '50′ wide roads', '45′ road (L cut)', '40′ wide roads', '30′ wide roads'],
  disclaimer:
    'Map ke neeche chhapa hai: "This map is a presentation and not a legal document. All drawings, amenities and facilities shown in this map are subject to change. The final discretion remains with the developer."',
};

/* Quick-jump rectangles (fly-to buttons on the map) */
export const QUICK_JUMPS = [
  { id: 'all', label: 'Poora Map', x: 3, y: 16, w: 94, h: 81 },
  { id: 'upper', label: 'N–R Belt (Upar)', x: 35, y: 17, w: 61, h: 28 },
  { id: 'lower', label: 'T–W Belt (80′ Road)', x: 55, y: 45, w: 41, h: 24 },
  { id: 'lm', label: 'L & M · Park Side', x: 3, y: 17, w: 39, h: 52 },
  { id: 'x', label: 'X Series (Neeche)', x: 3, y: 71, w: 93, h: 26 },
];

function sqYdFromSize(size) {
  const m = String(size).match(/([\d.]+)′\s*×\s*([\d.]+)′/);
  if (!m) return '';
  const sqft = parseFloat(m[1]) * parseFloat(m[2]);
  return `${Math.round(sqft).toLocaleString('en-IN')} sq.ft · ${Math.round(sqft / 9)} sq.yd`;
}

/* Build the flat, searchable plot index (computed once) */
function buildPlotIndex() {
  const list = [];
  for (const col of PLOT_COLUMNS) {
    const n = col.plots.length;
    const rowH = (col.y2 - col.y1) / n;
    const w = col.x2 - col.x1;
    col.plots.forEach((raw, i) => {
      const display = `${col.block}-${raw}`;
      list.push({
        type: 'plot',
        key: display,
        display,
        block: col.block,
        raw,
        columnId: col.id,
        label: col.label,
        zone: col.zone,
        size: col.size,
        sizeDetail: sqYdFromSize(col.size),
        road: col.road,
        x: col.x1,
        y: col.y1 + i * rowH,
        w,
        h: rowH,
        cx: col.x1 + w / 2,
        cy: col.y1 + (i + 0.5) * rowH,
      });
    });
  }
  return list;
}

export const PLOT_INDEX = buildPlotIndex();

/* Native drawn map ka canvas original PDF jaisa hi hai: 1000 × 1500.
   Catalog rect (PDF %) = native map % rect — koi extension nahi. */
export const NATIVE_WIDTH_UNITS = 100;
export function toNativeRect(rect) {
  if (!rect) return null;
  return { x: rect.x, y: rect.y, w: rect.w, h: rect.h };
}
const BY_KEY = new Map(PLOT_INDEX.map((p) => [p.key, p]));

export function normalizePlotKey(value) {
  return String(value || '')
    .toUpperCase()
    .replace(/\s+/g, '')
    .replace(/_+/g, '-')
    .trim();
}

export function findPlot(value) {
  const key = normalizePlotKey(value);
  if (!key) return null;
  if (BY_KEY.has(key)) return BY_KEY.get(key);
  // tolerate "X101", "101X", "Plot 101" (X-series), "M12"
  const m = key.match(/^([A-Z])(\d+[A-Z]?)$/);
  if (m) return BY_KEY.get(`${m[1]}-${m[2]}`) || null;
  const num = key.match(/(\d+[A-Z]?)$/);
  if (num && BY_KEY.has(`X-${num[1]}`)) return BY_KEY.get(`X-${num[1]}`);
  if (num) return PLOT_INDEX.find((p) => p.raw === num[1]) || null;
  return null;
}

/* Search: returns suggestions (plots + landmarks), best matches first. */
export function searchPlots(rawQuery, limit = 9) {
  const q = normalizePlotKey(rawQuery);
  const text = String(rawQuery || '').toLowerCase();
  if (!q || q.length < 1) return [];

  const scored = [];
  for (const p of PLOT_INDEX) {
    const key = p.key; // e.g. X-101
    const rawOnly = p.raw;
    const compact = key.replace('-', '');
    let score = -1;
    if (key === q || compact === q) score = 0;
    else if (key.startsWith(q) || compact.startsWith(q)) score = 1;
    else if (q === rawOnly && p.block) score = p.block === 'X' && /^\d+[A-Z]?$/.test(q) ? 1.5 : 2;
    else if (key.includes(q)) score = 3;
    else if (rawOnly.startsWith(q.replace(/^[A-Z-]/, '')) && /^[A-Z]?-?\d/.test(q)) score = 4;
    if (score >= 0) scored.push({ score, entry: p });
  }
  scored.sort((a, b) => a.score - b.score || a.entry.display.localeCompare(b.entry.display, undefined, { numeric: true }));
  const plots = scored.slice(0, limit).map((s) => s.entry);

  const landmarks = LANDMARKS.filter(
    (l) => l.keywords.some((k) => k.includes(text) || text.includes(k)) || l.name.toLowerCase().includes(text)
  ).map((l) => ({ type: 'landmark', key: l.id, display: l.name, label: 'Landmark', zone: l.note, x: l.x, y: l.y, w: l.w, h: l.h, cx: l.x + l.w / 2, cy: l.y + l.h / 2 }));

  return [...plots, ...landmarks].slice(0, limit + 2);
}
