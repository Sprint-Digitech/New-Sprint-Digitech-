const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const matches = [];
let index = 0;
while ((index = content.indexOf('what-we-do-image', index)) !== -1) {
  matches.push(content.substring(index, index + 30));
  index += 'what-we-do-image'.length;
}

console.log("Matches for what-we-do-image in page.tsx:", matches);
