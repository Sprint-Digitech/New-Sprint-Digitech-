const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');
const simranIdx = content.indexOf('Simran Kaur');
const pagIdx = content.indexOf('swiper-pagination', simranIdx);
console.log(content.substring(pagIdx - 200, pagIdx + 200));
