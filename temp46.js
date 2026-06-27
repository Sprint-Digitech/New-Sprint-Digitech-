const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Search for images with "logo" in the name or similar in the page
const matches = content.match(/<img[^>]*src="[^"]*logo[^"]*"[^>]*>/gi);
if (matches) {
    console.log(`Found ${matches.length} logo images.`);
    console.log(matches.slice(0, 10));
} else {
    console.log('No logo images found.');
}
