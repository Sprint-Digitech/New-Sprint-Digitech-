const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

let index = 0;
while ((index = content.indexOf('elementor-14', index)) !== -1) {
  const start = Math.max(0, index - 50);
  const end = Math.min(content.length, index + 250);
  console.log(`Match: "${content.substring(start, end).replace(/\n/g, ' ')}"`);
  index += 12;
}
