const fs = require('fs');

const content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Find the index of fddd4fa
const idx = content.indexOf('fddd4fa');
if (idx !== -1) {
  // Let's get the text BEFORE fddd4fa (up to 4000 characters)
  const prevText = content.substring(Math.max(0, idx - 4000), idx);
  console.log("=== Text before fddd4fa ===");
  console.log(prevText);
} else {
  console.log("fddd4fa not found");
}
