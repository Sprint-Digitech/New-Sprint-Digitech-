const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const id = 'd0811e4';
const idx = content.indexOf(id);
if (idx !== -1) {
  // Let's get the container and print it
  const start = Math.max(0, idx - 100);
  const end = Math.min(content.length, idx + 8000);
  console.log("=== Column d0811e4 ===");
  console.log(content.substring(start, end));
} else {
  console.log("Column d0811e4 not found");
}
