const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const idx = content.indexOf('jquery-core-js');
if (idx !== -1) {
  console.log(content.substring(idx - 300, idx + 500));
} else {
  console.log("jquery-core-js not found in page.tsx");
}
