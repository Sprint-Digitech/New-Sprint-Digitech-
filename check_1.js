const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

let idx = a.indexOf('data-value="1"');
console.log(a.substring(idx - 50, idx + 800));

let idx2 = a.indexOf('data-value="1"', idx + 1);
if (idx2 !== -1) console.log(a.substring(idx2 - 50, idx2 + 800));
