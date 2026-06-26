const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');
const idx = content.indexOf('Simran Kaur');
if (idx !== -1) {
  console.log('FOUND SIMRAN KAUR');
  console.log(content.substring(idx - 1000, idx + 2000));
} else {
  console.log('Simran Kaur NOT found');
  const swiperIdx = content.indexOf('ekit-main-swiper');
  if (swiperIdx !== -1) {
    console.log('FOUND ekit-main-swiper');
    console.log(content.substring(swiperIdx - 500, swiperIdx + 1500));
  } else {
    console.log('ekit-main-swiper NOT found either');
  }
}
