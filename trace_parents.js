const fs = require('fs');

const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const term = 'what-we-do-image-2.png';
const idx = content.indexOf(term);
if (idx !== -1) {
  // Let's get the context around the image
  const start = Math.max(0, idx - 4000);
  const end = Math.min(content.length, idx + 2000);
  const snippet = content.substring(start, end);
  
  console.log("Snippet around what-we-do-image-2.png:");
  console.log(snippet);
} else {
  console.log("what-we-do-image-2.png not found");
}
