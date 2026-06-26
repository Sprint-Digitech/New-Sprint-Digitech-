const fs = require('fs');
const execSync = require('child_process').execSync;
const content = execSync('git show HEAD:src/app/page.tsx', {encoding: 'utf8'});
const nancyIdx = content.indexOf('Nancy Jain');
const pagIdx = content.indexOf('swiper-pagination', nancyIdx);
console.log(content.substring(pagIdx - 100, pagIdx + 500));
