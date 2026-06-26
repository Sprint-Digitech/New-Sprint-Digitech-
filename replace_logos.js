const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

content = content.replace(/\/wp-content\/uploads\/2025\/08\/company-logo-1\.svg/g, '/clients/unacademy.svg');
content = content.replace(/\/wp-content\/uploads\/2025\/08\/company-logo-2\.svg/g, '/clients/chauhan.svg');
content = content.replace(/\/wp-content\/uploads\/2025\/08\/company-logo-3\.svg/g, '/clients/limitless.svg');
content = content.replace(/\/wp-content\/uploads\/2025\/08\/company-logo-4\.svg/g, '/clients/javitri.svg');
content = content.replace(/\/wp-content\/uploads\/2025\/08\/company-logo-5\.svg/g, '/clients/kalaakriti.svg');

fs.writeFileSync('src/app/page.tsx', content);
console.log('Replaced logo images successfully');
