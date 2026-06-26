const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

content = content.replace(/\/clients\/unacademy\.svg/g, '/clients/unacademy.png');
content = content.replace(/\/clients\/chauhan\.svg/g, '/clients/chauhan.png');
content = content.replace(/\/clients\/limitless\.svg/g, '/clients/limitless.png');
content = content.replace(/\/clients\/javitri\.svg/g, '/clients/javitri.png');
content = content.replace(/\/clients\/kalaakriti\.svg/g, '/clients/kalaakriti.png');

fs.writeFileSync('src/app/page.tsx', content);
console.log('Replaced SVG logos with PNG cropped images successfully');
