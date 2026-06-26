const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const match = content.match(/<div class=\\"awaiken-testimonial-slider[\\s\\S]*?<div class=\\"swiper-pagination/);
if (match) {
    console.log(match[0].substring(0, 1000));
    console.log("...");
} else {
    console.log("Not found");
}
