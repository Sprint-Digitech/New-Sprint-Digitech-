const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const targetStr = 'ekit-main-swiper swiper';
const pos = content.indexOf(targetStr);

if (pos !== -1) {
  // Let's look up to 1000 characters before the swiper div
  const beforeContent = content.substring(pos - 1200, pos);
  console.log("PARENT CONTAINER HTML:");
  console.log(beforeContent);
} else {
  console.log("Could not find swiper container");
}
