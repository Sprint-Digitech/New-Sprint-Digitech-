const fs = require('fs');
const content = fs.readFileSync('src/app/services/page.tsx', 'utf8');

const id = '6f7ce20';
const idx = content.indexOf(id);
if (idx !== -1) {
  const start = Math.max(0, idx - 100);
  const end = Math.min(content.length, idx + 8000);
  console.log("=== Column 1 Context in services/page.tsx ===");
  console.log(content.substring(start, end));
} else {
  console.log("Column 6f7ce20 not found");
}
