const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Remove data-swiper-slide-index
content = content.replace(/ data-swiper-slide-index=\\"\\d+\\"/g, '');

// Remove injected arrows
content = content.replace(/\\n\\t\\t\\t\\t\\t<div class=\\"swiper-button-prev\\" style=\\"color: #fff;\\"><\\/div>/g, '');
content = content.replace(/\\n\\t\\t\\t\\t\\t<div class=\\"swiper-button-next\\" style=\\"color: #fff;\\"><\\/div>/g, '');

// Save back
fs.writeFileSync('src/app/page.tsx', content);
console.log("Successfully cleaned up slider HTML.");
