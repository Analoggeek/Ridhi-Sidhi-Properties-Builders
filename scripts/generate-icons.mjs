/* Generates: public/brands/*, public/icons/*, public/og-image.png */
import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';

const root = process.cwd();
const out = (p) => path.join(root, 'public', p);

async function ensureDir(p) {
  await fs.mkdir(p, { recursive: true });
}

/* ---------- 1. Brand logos: trim, normalize to white bg, resize ---------- */
const brandMap = [
  ['image-search/ultratech-cement-official-logo-png-2.png', 'ultratech.png'],
  ['image-search/tata-steel-official-logo-png-1.jpg', 'tatasteel.png'],
  ['image-search/astral-pipes-official-logo-png-1.webp', 'astral.png'],
  ['image-search/jaquar-bathroom-logo-png-2.png', 'jaquar.png'],
  ['image-search/finolex-pipes-official-logo-png-1.jpg', 'finolex.png'],
];

async function processBrands() {
  await ensureDir(out('brands'));
  for (const [src, dest] of brandMap) {
    try {
      const input = path.join(root, src);
      const img = sharp(input);
      const meta = await img.metadata();
      // Flatten onto white, trim borders, fit into 420x180
      const buf = await img
        .flatten({ background: '#ffffff' })
        .trim({ background: '#ffffff', threshold: 24 })
        .resize(420, 180, { fit: 'inside', withoutEnlargement: true })
        .png()
        .toBuffer();
      await sharp(buf).extend({ top: 12, bottom: 12, left: 12, right: 12, background: '#ffffff' }).png().toFile(out(`brands/${dest}`));
      console.log(`brand ok: ${dest} (${meta.width}x${meta.height} -> normalized)`);
    } catch (e) {
      console.error(`brand FAIL: ${dest}: ${e.message}`);
    }
  }
}

/* ---------- 2. App icon (geometric house mark) ----------
   NOTE: gradients must use gradientUnits="userSpaceOnUse" —
   degenerate-bbox paths (pure vertical/horizontal lines) don't
   paint with objectBoundingBox gradients. */
const iconSvg = ({ maskable = false } = {}) => `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="512" y2="512">
      <stop offset="0%" stop-color="#24402F"/>
      <stop offset="100%" stop-color="#14110D"/>
    </linearGradient>
    <linearGradient id="br" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="512" y2="512">
      <stop offset="0%" stop-color="#E7C98F"/>
      <stop offset="55%" stop-color="#B98B4B"/>
      <stop offset="100%" stop-color="#D9B477"/>
    </linearGradient>
    <g id="mark">
      <g stroke="url(#br)" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M112 240 L256 104 L400 240"/>
        <path d="M168 240 V392"/>
        <path d="M344 240 V392"/>
        <path d="M112 412 H400"/>
      </g>
      <rect x="224" y="272" width="64" height="80" rx="12" fill="url(#br)"/>
    </g>
  </defs>
  <rect x="0" y="0" width="512" height="512" rx="${maskable ? 0 : 112}" fill="url(#bg)"/>
  ${maskable ? '<use href="#mark" transform="translate(51 51) scale(0.8)"/>' : '<use href="#mark"/>'}
</svg>`;

async function processIcons() {
  await ensureDir(out('icons'));
  const plain = iconSvg();
  const maskable = iconSvg({ maskable: true });

  await sharp(Buffer.from(plain)).resize(192, 192).png().toFile(out('icons/icon-192.png'));
  await sharp(Buffer.from(plain)).resize(512, 512).png().toFile(out('icons/icon-512.png'));
  await sharp(Buffer.from(maskable)).resize(512, 512).png().toFile(out('icons/icon-maskable-512.png'));
  await fs.writeFile(out('icons/icon.svg'), plain, 'utf-8');
  console.log('icons ok');
}

/* ---------- 3. OG image 1200x630 ---------- */
async function processOg() {
  const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630">
      <stop offset="0%" stop-color="#1B2E22"/>
      <stop offset="55%" stop-color="#14110D"/>
      <stop offset="100%" stop-color="#241D12"/>
    </linearGradient>
    <linearGradient id="br" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="630">
      <stop offset="0%" stop-color="#E7C98F"/>
      <stop offset="100%" stop-color="#B98B4B"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1050" cy="80" r="230" fill="#B98B4B" opacity="0.14"/>
  <circle cx="120" cy="580" r="260" fill="#24402F" opacity="0.55"/>
  <!-- skyline -->
  <g stroke="url(#br)" stroke-width="7" fill="none" opacity="0.85" stroke-linecap="round">
    <path d="M70 470 L250 310 L430 470"/>
    <path d="M150 470 V560"/><path d="M350 470 V560"/><path d="M70 580 H430"/>
    <rect x="500" y="330" width="170" height="250" rx="8"/>
    <path d="M530 390 h40 M600 390 h40 M530 450 h40 M600 450 h40 M530 510 h40 M600 510 h40"/>
    <rect x="720" y="270" width="150" height="310" rx="8"/>
    <path d="M750 330 h90 M750 400 h90 M750 470 h90"/>
  </g>
  <text x="90" y="140" fill="#D9B477" font-family="Georgia, serif" font-size="34" font-weight="bold" letter-spacing="10">RIDHI SIDHI</text>
  <text x="90" y="205" fill="#F7F2E8" font-family="Georgia, serif" font-size="62" font-weight="bold">Properties &amp; Builders</text>
  <text x="92" y="258" fill="#F7F2E8" opacity="0.65" font-family="Helvetica, Arial, sans-serif" font-size="24" letter-spacing="6">PLOTS · LOANS · CONSTRUCTION · SRI GANGANAGAR</text>
  <rect x="90" y="290" width="120" height="5" rx="3" fill="url(#br)"/>
</svg>`;
  await sharp(Buffer.from(og)).png().toFile(out('og-image.png'));
  console.log('og ok');
}

await processBrands();
await processIcons();
await processOg();
console.log('DONE');
