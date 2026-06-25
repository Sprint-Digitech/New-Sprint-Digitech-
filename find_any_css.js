const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

let index = 0;
let count = 0;
while ((index = content.indexOf('.css', index)) !== -1 && count < 20) {
  const start = Math.max(0, index - 80);
  const end = Math.min(content.length, index + 80);
  console.log(`Match ${count}: "${content.substring(start, end).replace(/\n/g, ' ')}"`);
  index += 4;
  count++;
}
