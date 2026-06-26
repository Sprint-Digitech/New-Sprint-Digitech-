const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

const simranIdx = content.indexOf('Simran Kaur');
const pagIdx = content.indexOf('<div class=\\"swiper-pagination\\"></div>', simranIdx);

if (pagIdx !== -1 && content.indexOf('swiper-button-prev', pagIdx) === -1) {
    const arrowsHtml = `\\n\\t\\t\\t\\t\\t<div class=\\"swiper-button-prev\\" style=\\"color: #fff;\\"></div>\\n\\t\\t\\t\\t\\t<div class=\\"swiper-button-next\\" style=\\"color: #fff;\\"></div>`;
    content = content.substring(0, pagIdx + '<div class=\\"swiper-pagination\\"></div>'.length) + arrowsHtml + content.substring(pagIdx + '<div class=\\"swiper-pagination\\"></div>'.length);
    fs.writeFileSync('src/app/page.tsx', content);
    console.log("Successfully injected arrows!");
} else {
    console.log("Pagination not found or arrows already exist.");
}
