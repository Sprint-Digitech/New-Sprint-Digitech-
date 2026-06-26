const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');
const devenderIdx = content.indexOf('Devender Jain');
const testSlider = content.lastIndexOf('elementskit-testimonial-slider', devenderIdx);
console.log(content.substring(Math.max(0, testSlider - 500), devenderIdx + 500));
