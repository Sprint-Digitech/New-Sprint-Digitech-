const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');
const rahulIdx = content.indexOf('Rahul');
const pagIdx = content.indexOf('swiper-pagination', rahulIdx);
console.log(content.substring(rahulIdx, pagIdx + 200));
