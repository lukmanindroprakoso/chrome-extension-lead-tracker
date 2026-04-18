const sharp = require('sharp');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f0c080"/>
      <stop offset="100%" stop-color="#c07040"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="128" height="128" rx="23" fill="url(#bg)"/>
  <rect x="13" y="51" width="102" height="67" rx="6" fill="rgba(255,255,255,0.95)"/>
  <rect x="6" y="34" width="116" height="22" rx="5" fill="rgba(255,255,255,0.85)"/>
  <rect x="54" y="34" width="20" height="22" rx="3" fill="rgba(232,160,80,0.9)"/>
  <line x1="13" y1="73" x2="115" y2="73" stroke="#f0c080" stroke-width="2"/>
</svg>`;

async function run() {
  const buf = Buffer.from(svg);
  for (const size of [16, 32, 48, 128]) {
    await sharp(buf).resize(size, size).png().toFile(`icon${size}.png`);
    console.log(`Generated icon${size}.png`);
  }
}

run().catch(err => { console.error(err); process.exit(1); });
