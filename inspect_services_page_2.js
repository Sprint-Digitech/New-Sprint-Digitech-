const fs = require('fs');
const content = fs.readFileSync('src/app/services/page.tsx', 'utf8');

// Find what-we-do-image-2.png in services/page.tsx
const idx = content.indexOf('what-we-do-image-2.png');
if (idx !== -1) {
  console.log("Found what-we-do-image-2.png in services/page.tsx context:");
  console.log(content.substring(idx - 1500, idx + 1000));
} else {
  console.log("what-we-do-image-2.png not found in services/page.tsx");
}

// Find any CSS rules or classes in services/page.tsx stylesheet imports
const cssMatches = [];
let cssIdx = 0;
while ((cssIdx = content.indexOf('.css', cssIdx)) !== -1) {
  cssMatches.push(content.substring(cssIdx - 50, cssIdx + 50));
  cssIdx += 4;
}
console.log("CSS file references in services/page.tsx:", cssMatches.slice(0, 5));
