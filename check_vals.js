const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

let p87 = a.indexOf('data-value=\\"87\\"');
if (p87 !== -1) console.log(a.substring(p87 - 100, p87 + 200));

let p93 = a.indexOf('data-value=\\"93\\"');
if (p93 !== -1) console.log(a.substring(p93 - 100, p93 + 200));

let p25 = a.indexOf('data-value=\\"25\\"');
if (p25 !== -1) console.log(a.substring(p25 - 100, p25 + 200));
