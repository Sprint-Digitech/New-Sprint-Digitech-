const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// The original string in page.tsx was "Click to Conversion SEO Plan"
content = content.replace(/>Click to Conversion SEO Plan</g, '>The Limitless Coach<');

fs.writeFileSync('src/app/page.tsx', content);
console.log('Fixed the title for the 3rd card');
