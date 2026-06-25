const fs = require('fs');

const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const startIdx = content.indexOf('<li id="menu-item-94"');
if (startIdx !== -1) {
    const endIdx = content.indexOf('<li id="menu-item-6049"', startIdx);
    console.log(content.substring(startIdx, endIdx));
}
