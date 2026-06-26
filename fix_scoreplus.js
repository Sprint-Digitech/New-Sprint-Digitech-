const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Replace the title for the 3rd card
content = content.replace(/>Click To Conversion SEO Plan</g, '>Scoreplus<');

fs.writeFileSync('src/app/page.tsx', content);
console.log('Fixed Scoreplus title in page.tsx');
