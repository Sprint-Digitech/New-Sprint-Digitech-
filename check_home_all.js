const fs = require('fs');

const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const matches = [];
let idx = 0;
while (true) {
    idx = content.indexOf('>Home<', idx);
    if (idx === -1) break;
    console.log("Found >Home< at", idx);
    console.log(content.substring(Math.max(0, idx - 100), Math.min(content.length, idx + 200)));
    idx += 5;
}
