const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Replace any occurrence of the client pngs back to the original svgs
content = content.replace(/\/clients\/unacademy\.(png|svg)/g, '/wp-content/uploads/2025/08/company-logo-1.svg');
content = content.replace(/\/clients\/chauhan\.(png|svg)/g, '/wp-content/uploads/2025/08/company-logo-2.svg');
content = content.replace(/\/clients\/limitless\.(png|svg)/g, '/wp-content/uploads/2025/08/company-logo-3.svg');
content = content.replace(/\/clients\/javitri\.(png|svg)/g, '/wp-content/uploads/2025/08/company-logo-4.svg');
content = content.replace(/\/clients\/kalaakriti\.(png|svg)/g, '/wp-content/uploads/2025/08/company-logo-5.svg');

fs.writeFileSync('src/app/page.tsx', content);
console.log('Restored carousel to original company-logo files.');
