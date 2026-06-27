const fs = require('fs');
const html = fs.readFileSync('src/app/page.tsx', 'utf8');
const searchStr = 'Our partners rating and customer experiences';
const idx = html.indexOf(searchStr);
console.log(html.substring(idx - 1000, idx + 1000));
