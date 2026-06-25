const fs = require('fs');

const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const idx = content.indexOf('ekit-menu-dropdown-toggle">Home');
if (idx !== -1) {
    const startIdx = content.lastIndexOf('<li', idx);
    const endIdx = content.indexOf('</li>', content.indexOf('</ul>', idx)) + 5;
    
    console.log(content.substring(startIdx, endIdx));
}
