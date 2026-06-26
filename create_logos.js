const fs = require('fs');
const path = require('path');

const dir = 'd:/Downloads/3DDigitech123 (2)/3DDigitech123/public/clients';
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

// 1. Unacademy Logo
const unacademySVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100" width="100%" height="100%">
  <!-- Blue bowl -->
  <path d="M 30,30 Q 55,65 80,30 Z" fill="#0875c7"/>
  <!-- Green base -->
  <path d="M 45,75 L 65,75 C 65,85 55,85 45,85 Z" fill="#58b849"/>
  <!-- Text -->
  <text x="100" y="65" font-family="Arial, sans-serif" font-size="40" font-weight="600" fill="#0875c7">unacademy</text>
</svg>`;
fs.writeFileSync(path.join(dir, 'unacademy.svg'), unacademySVG);

// 2. Chauhan Auto Logo
const chauhanSVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100" width="100%" height="100%">
  <!-- Green rounded square -->
  <rect x="20" y="10" width="80" height="80" rx="15" fill="#88c540"/>
  <!-- Simple Rickshaw icon -->
  <rect x="35" y="40" width="50" height="25" fill="#fff"/>
  <circle cx="45" cy="70" r="8" fill="#fff"/>
  <circle cx="75" cy="70" r="8" fill="#fff"/>
  
  <!-- Text -->
  <text x="110" y="45" font-family="Arial, sans-serif" font-size="30" font-weight="bold" fill="#000">CHAUHAN</text>
  <text x="110" y="75" font-family="Arial, sans-serif" font-size="30" font-weight="bold" fill="#88c540">AUTO</text>
  <text x="110" y="90" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#000">QUIET, CLEAN, AND CONVENIENT</text>
</svg>`;
fs.writeFileSync(path.join(dir, 'chauhan.svg'), chauhanSVG);

// 3. The Limitless Coach Logo
const limitlessSVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100" width="100%" height="100%">
  <!-- Infinity Loop (simplified with circles) -->
  <circle cx="200" cy="50" r="30" fill="none" stroke="#68c9f0" stroke-width="2"/>
  <circle cx="145" cy="50" r="30" fill="none" stroke="#68c9f0" stroke-width="2"/>
  <circle cx="255" cy="50" r="30" fill="none" stroke="#68c9f0" stroke-width="2"/>
  
  <!-- Text Overlaid -->
  <text x="200" y="55" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#2098d1" text-anchor="middle" letter-spacing="2">THE LIMITLESS COACH</text>
  <text x="200" y="75" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#2098d1" text-anchor="middle" letter-spacing="2">.COM</text>
</svg>`;
fs.writeFileSync(path.join(dir, 'limitless.svg'), limitlessSVG);

// 4. Javitri Farm Logo
const javitriSVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100" width="100%" height="100%">
  <!-- Outer circle -->
  <circle cx="200" cy="50" r="40" fill="none" stroke="#4a4a4a" stroke-width="2" stroke-dasharray="4 2"/>
  
  <!-- Inner shapes -->
  <path d="M 185,40 L 200,30 L 215,40 L 215,50 L 185,50 Z" fill="#4a4a4a"/>
  
  <!-- Banner -->
  <rect x="150" y="55" width="100" height="20" fill="#4a4a4a"/>
  <polygon points="150,55 140,65 150,75" fill="#4a4a4a"/>
  <polygon points="250,55 260,65 250,75" fill="#4a4a4a"/>
  
  <!-- Text -->
  <text x="200" y="25" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#4a4a4a" text-anchor="middle">PERFECT MATCH</text>
  <text x="200" y="70" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#fff" text-anchor="middle">JAVITRIFARM</text>
  <text x="200" y="85" font-family="Arial, sans-serif" font-size="8" font-weight="bold" fill="#4a4a4a" text-anchor="middle">EVENT PLACE</text>
</svg>`;
fs.writeFileSync(path.join(dir, 'javitri.svg'), javitriSVG);

// 5. Kalaakriti Logo
const kalaakritiSVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100" width="100%" height="100%">
  <!-- Mandala abstract representation -->
  <g transform="translate(200, 30) scale(0.5)">
    <circle cx="0" cy="0" r="25" fill="none" stroke="#e08f30" stroke-width="6"/>
    <path d="M 0,-40 Q 20,0 0,40 Q -20,0 0,-40" fill="none" stroke="#1d648b" stroke-width="4"/>
    <path d="M -40,0 Q 0,20 40,0 Q 0,-20 -40,0" fill="none" stroke="#1d648b" stroke-width="4"/>
    <path d="M -30,-30 Q 0,0 30,30" fill="none" stroke="#e08f30" stroke-width="4"/>
    <path d="M -30,30 Q 0,0 30,-30" fill="none" stroke="#e08f30" stroke-width="4"/>
  </g>
  <!-- Text -->
  <text x="200" y="70" font-family="Georgia, serif" font-size="14" font-style="italic" fill="#1d648b" text-anchor="middle">The house of</text>
  <text x="200" y="90" font-family="Georgia, serif" font-size="20" fill="#e08f30" text-anchor="middle">Kalaakriti</text>
</svg>`;
fs.writeFileSync(path.join(dir, 'kalaakriti.svg'), kalaakritiSVG);

console.log("Created 5 SVGs in public/clients");
