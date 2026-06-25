const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

a = a.replace('<h1 class="elementor-heading-title elementor-size-default">Digital Marketing Agency <span>in Noida</span></h1>', '<h1 class=\\"elementor-heading-title elementor-size-default\\">Digital Marketing Agency <span>in Noida</span></h1>');

fs.writeFileSync('src/app/page.tsx', a);
console.log("Fixed H1 quotes!");
