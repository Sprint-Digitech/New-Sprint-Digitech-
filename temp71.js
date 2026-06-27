const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Find lines or chunks with background-image
const idx = content.indexOf('background-image:');
if (idx !== -1) {
    console.log(content.substring(idx - 50, idx + 200));
}

const match = content.match(/background-image:[^;"]+/g);
if (match) {
    console.log(`Found ${match.length} background-images`);
    console.log(match.slice(0, 10));
}
