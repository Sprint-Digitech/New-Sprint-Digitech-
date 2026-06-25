const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

a = a.replace(/Crawl Errors/g, 'Projects');
a = a.replace(/Indexing Status/g, 'Ad Spent');

fs.writeFileSync('src/app/page.tsx', a);
console.log("Updated skill titles!");
