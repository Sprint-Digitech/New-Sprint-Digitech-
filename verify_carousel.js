const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const images = content.match(/<img[^>]*class=\\"swiper-slide-image[^>]*>/g);
if (images) {
    console.log("Carousel Images:");
    console.log(images);
}
