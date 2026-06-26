const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const devIdx = content.indexOf('Devender Jain');
if (devIdx !== -1) {
    console.log(content.substring(Math.max(0, devIdx - 2000), devIdx + 3000));
} else {
    console.log("Devender not found");
}
