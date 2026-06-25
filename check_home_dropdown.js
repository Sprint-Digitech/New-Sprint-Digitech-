const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const matches = [];
let idx = content.indexOf('>Home<');
if (idx !== -1) {
    console.log("Found >Home< at", idx);
    console.log(content.substring(Math.max(0, idx - 200), Math.min(content.length, idx + 500)));
}

let idx2 = content.indexOf('ekit-menu-nav-link ekit-menu-dropdown-toggle">Home');
if (idx2 !== -1) {
    console.log("\nFound Home dropdown at", idx2);
    console.log(content.substring(Math.max(0, idx2 - 300), Math.min(content.length, idx2 + 800)));
}

