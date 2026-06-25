const fs = require('fs');

const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const menuStart = content.indexOf('<ul id="menu-header-menu"');
if (menuStart !== -1) {
    const menuEnd = content.indexOf('</ul>', menuStart);
    console.log("Header Menu:");
    console.log(content.substring(menuStart, menuEnd + 5));
} else {
    console.log("Menu not found in page.tsx");
}
