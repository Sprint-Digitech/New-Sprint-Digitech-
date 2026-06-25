const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const idx = content.indexOf('Home Video</a>');
if (idx !== -1) {
    console.log(content.substring(Math.max(0, idx - 150), Math.min(content.length, idx + 50)));
}
