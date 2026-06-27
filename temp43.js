const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const networks = ['facebook', 'twitter', 'linkedin', 'instagram', 'youtube', 'pinterest'];
for (const net of networks) {
    const idx = content.indexOf(net);
    if (idx !== -1) {
        console.log(`Found ${net} at index ${idx}`);
        console.log(content.substring(Math.max(0, idx - 200), idx + 200));
    }
}
