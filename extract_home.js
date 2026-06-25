const fs = require('fs');
let a = fs.readFileSync('src/app/page.tsx', 'utf8');

const parts = a.split('number-percentage');
parts.slice(1).forEach((p, i) => console.log('Counter', i, p.substring(0, 100).replace(/\n|\t/g, ' ')));

console.log("-------------------");

const tParts = a.split('elementskit-commentor-header');
tParts.slice(1).forEach((p, i) => console.log('Testimonial', i, p.substring(0, 500).replace(/\n|\t/g, ' ')));

