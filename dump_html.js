const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');
const simranIdx = content.indexOf('Simran Kaur');
console.log(content.substring(Math.max(0, simranIdx - 1000), simranIdx + 2000));
