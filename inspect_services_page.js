const fs = require('fs');
const content = fs.readFileSync('src/app/services/page.tsx', 'utf8');

const term = 'Our proven SEO approach';
const idx = content.indexOf(term);
if (idx !== -1) {
  console.log("Found in services/page.tsx:");
  console.log(content.substring(idx - 1000, idx + 4000));
} else {
  console.log("Not found");
}
