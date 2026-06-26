const fs = require('fs');
const path = require('path');
const file = 'd:/Downloads/3DDigitech123 (2)/3DDigitech123/src/app/page.tsx';

let content = fs.readFileSync(file, 'utf8');

// Find the index of "Why Choose Us"
let index = content.indexOf('Why Choose Us');
if (index !== -1) {
    // Print 1000 characters before and 3000 characters after
    let start = Math.max(0, index - 1000);
    let snippet = content.substring(start, index + 3000);
    console.log(snippet);
} else {
    console.log('Not found');
}
