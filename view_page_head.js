const fs = require('fs');
const file = 'd:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/page.tsx';
let content = fs.readFileSync(file, 'utf8');
console.log(content.substring(0, 500));
