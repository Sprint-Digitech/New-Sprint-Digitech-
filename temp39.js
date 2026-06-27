const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const linkMatches = content.match(/<link[^>]*href="[^"]*"[^>]*>/g) || [];
console.log(`Found ${linkMatches.length} link tags in page.tsx.`);
if (linkMatches.length > 0) {
    console.log(linkMatches.slice(0, 5));
}
