import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.5" fill="#a78bfa" opacity="0.16" />
    </pattern>
    <linearGradient id="glow" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#a78bfa" stop-opacity="0.18" />
      <stop offset="1" stop-color="#0a0a0a" stop-opacity="0" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0a0a0a" />
  <rect width="1200" height="630" fill="url(#dots)" />
  <circle cx="1050" cy="40" r="420" fill="url(#glow)" />
  <rect x="88" y="114" width="58" height="5" rx="2.5" fill="#a78bfa" />
  <text x="88" y="264" fill="#fafafa" font-family="system-ui, sans-serif" font-size="88" font-weight="700" letter-spacing="-3">Ignacio Silva</text>
  <text x="91" y="335" fill="#a78bfa" font-family="system-ui, sans-serif" font-size="36" font-weight="500">Senior Frontend Developer</text>
  <line x1="88" y1="485" x2="1112" y2="485" stroke="#404040" />
  <text x="90" y="540" fill="#d4d4d4" font-family="system-ui, sans-serif" font-size="24">kjulo.github.io</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
