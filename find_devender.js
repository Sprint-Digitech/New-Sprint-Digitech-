const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const match = content.match(/<div[^>]*>([\s\S]*?Devender Jain[\s\S]*?Nancy Jain[\s\S]*?)<\/div>/);
const idx = content.indexOf('Devender Jain');
if (idx !== -1) {
    console.log(content.substring(Math.max(0, idx - 1000), idx + 2000));
} else {
    console.log("Not found");
}
