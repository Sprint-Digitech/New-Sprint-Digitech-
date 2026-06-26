const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const matches = [...content.matchAll(/<strong class="elementskit-author-name">([^<]+)<\/strong>/g)];
console.log("Author names found in page.tsx:");
matches.forEach((m, idx) => {
  console.log(`${idx + 1}: ${m[1]}`);
});
