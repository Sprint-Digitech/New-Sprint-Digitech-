const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');
const idx = content.indexOf('Simran Kaur');
if (idx !== -1) {
  console.log(content.substring(idx - 1500, idx + 1500));
} else {
  console.log('Simran Kaur not found');
}
