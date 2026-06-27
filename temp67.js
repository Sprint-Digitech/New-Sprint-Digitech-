const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const match = content.match(/<style[^>]*>[\s\S]*?<\/style>/gi);
if (match) {
    console.log(`Found ${match.length} inline style tags in page.tsx`);
    for (let i = 0; i < Math.min(2, match.length); i++) {
        console.log(`Style ${i+1} first 100 chars:`, match[i].substring(0, 100));
    }
} else {
    console.log("No inline style tags.");
}

const matchLink = content.match(/<link[^>]*rel="stylesheet"[^>]*>/gi);
if (matchLink) {
    console.log(`Found ${matchLink.length} link tags in page.tsx`);
    for (let i = 0; i < Math.min(3, matchLink.length); i++) {
        console.log(`Link ${i+1}:`, matchLink[i]);
    }
}
