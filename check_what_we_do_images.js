const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Find the what we do image
const startTerm = 'What We Do';
const imageTerm = 'what-we-do';

const matches = [];
let i = 0;
while ((i = content.indexOf(imageTerm, i)) !== -1) {
    matches.push(i);
    i += imageTerm.length;
}

console.log("Matches for what-we-do:", matches.length);

if (matches.length > 0) {
    const idx = matches[0];
    console.log("Surrounding code for first match:");
    console.log(content.substring(Math.max(0, idx - 300), Math.min(content.length, idx + 300)));
}
