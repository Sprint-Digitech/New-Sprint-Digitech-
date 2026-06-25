const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');

const id = 'Earnings';
const idx = content.indexOf(id);
if (idx !== -1) {
  const start = Math.max(0, idx - 1000);
  const end = Math.min(content.length, idx + 4000);
  console.log("=== Earnings Context ===");
  console.log(content.substring(start, end));
} else {
  console.log("Earnings not found");
}
