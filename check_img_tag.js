const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const imageTerm = 'what-we-do-image';
let i = content.indexOf(imageTerm);
if (i !== -1) {
    console.log(content.substring(Math.max(0, i - 100), Math.min(content.length, i + 800)));
}
