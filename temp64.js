const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const match = content.match(/1100.*?\+/);
if (match) {
    console.log("Match found:");
    console.log(match[0]);
}
