const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Remove srcset and sizes from all portfolio images
content = content.replace(/srcset=\\"[^"]+\\"/g, '');
content = content.replace(/sizes=\\"[^"]+\\"/g, '');

fs.writeFileSync('src/app/page.tsx', content);
console.log('Removed srcset and sizes to fix broken images');
