const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

const devIdx = content.indexOf('Devender Jain');
console.log("Devender index:", devIdx);

const wrapperStart = content.lastIndexOf('<div class="swiper-wrapper"', devIdx);
console.log("Wrapper start:", wrapperStart);

const afterWrapperStart = content.indexOf('>', wrapperStart) + 1;
console.log("After wrapper start:", afterWrapperStart);

const paginationIndex = content.indexOf('<div class="swiper-pagination', devIdx);
console.log("Pagination index:", paginationIndex);

if (paginationIndex !== -1) {
    const swiperWrapperEnd = content.lastIndexOf('</div>', paginationIndex);
    console.log("Swiper wrapper end:", swiperWrapperEnd);
}
